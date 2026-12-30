import { createHash } from 'node:crypto'
import type { SupabaseClient } from '@supabase/supabase-js'

// App 1.1.2 and older sent the Mac's raw hardware UUID as its machine ID.
// From 1.2.0 the app sends sha256("mdc.machine.v1|" + UUID) instead (see
// LicenseManager.swift). Activations made by an old version were stored under
// the raw UUID, so after updating the same Mac looked like a new one: Pro was
// dropped, and entering the key again failed because the old row held the seat.
const HARDWARE_UUID = /^[0-9A-F]{8}(-[0-9A-F]{4}){3}-[0-9A-F]{12}$/i

/** The ID current app versions use for the Mac that `machineId` stands for. */
export function canonicalMachineId(machineId: string): string {
  if (!HARDWARE_UUID.test(machineId)) return machineId
  return createHash('sha256').update(`mdc.machine.v1|${machineId}`).digest('hex')
}

/**
 * Moves this Mac's old-format activation of `key`, if there is one, to the
 * current ID. The row keeps its seat, its dates and its active state, so a
 * freed or deactivated Mac stays that way. Only a row whose UUID hashes to
 * exactly this Mac's ID is touched.
 *
 * Returns an error message when the database failed; callers must answer 500
 * then, never `valid: false`, which would make the app drop a paid license.
 */
export async function adoptLegacyActivation(
  db: SupabaseClient,
  key: string,
  machineId: string
): Promise<string | null> {
  const { data, error } = await db.from('activations').select('id, machine_id').eq('license_key', key)
  if (error) return error.message

  const rows = (data ?? []) as { id: string; machine_id: string }[]
  const legacy = rows.find((row) => row.machine_id !== machineId && canonicalMachineId(row.machine_id) === machineId)
  if (!legacy) return null

  if (!rows.some((row) => row.machine_id === machineId)) {
    const { error: moveError } = await db.from('activations').update({ machine_id: machineId }).eq('id', legacy.id)
    if (!moveError) return null
    // 23505: another request from this Mac created the current row meanwhile.
    if (moveError.code !== '23505') return moveError.message
  }

  // The same Mac is listed twice (a Family key entered again after updating):
  // the current row counts, and the old one gives its seat back.
  const { error: freeError } = await db.from('activations').update({ is_active: false }).eq('id', legacy.id)
  return freeError?.message ?? null
}
