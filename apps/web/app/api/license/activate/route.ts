import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { rateLimit, clientIp } from '@/lib/rateLimit'
import { boundedString, LIMITS } from '@/lib/validate'
import { issueLicenseToken } from '@/lib/licenseToken'
import { adoptLegacyActivation, canonicalMachineId } from '@/lib/machineId'

/** Times a key may move to a different Mac after its seats are used. */
const MAX_MOVES = 2

// Called by the desktop app when the user pastes a license key and clicks
// Activate. Body: { key: string, machine_id: string, machine_name?: string }
//
// The actual check-then-insert logic runs inside the `activate_license`
// Postgres function (see supabase/schema.sql) rather than here, because
// doing it as separate select/count/insert calls from application code has
// a race condition: two concurrent activation requests for the same key
// could both pass the "under max_activations" check before either had
// written its row, activating a key on more machines than it should allow.
// The Postgres function locks the license row for the transaction so
// concurrent activations for the same key are serialized.
//
// Response shape is dictated by the desktop app's LicenseManager.swift: it
// only parses `valid`/`tier`/`expiresAt`/`reason`, and only when the HTTP
// status is exactly 200 — anything else is shown as a generic server
// error. So every business-logic outcome (invalid key, revoked, activation
// limit) returns 200 with `valid: false` and a `reason` string; only actual
// server failures return a non-200 status.
export async function POST(request: NextRequest) {
  // Keyspace is huge enough that brute-forcing a valid key is impractical,
  // but this still blocks naive scripted guessing from a single source.
  if (!rateLimit(`activate:${clientIp(request)}`, 20, 60_000)) {
    return NextResponse.json({ valid: false, reason: 'Too many attempts, try again shortly' })
  }

  const body = await request.json().catch(() => null)
  const key = boundedString(body?.key, LIMITS.key)
  const machineId = boundedString(body?.machine_id, LIMITS.machineId)
  const machineName = boundedString(body?.machine_name, LIMITS.machineName) ?? null

  if (!key || !machineId) {
    return NextResponse.json({ error: 'key and machine_id are required' }, { status: 400 })
  }

  // `machineId` is what the app sent (its token must carry the same value);
  // `storedId` is how this Mac is stored, whichever app version is asking.
  const storedId = canonicalMachineId(machineId)
  const adoptError = await adoptLegacyActivation(supabaseAdmin, key, storedId)
  if (adoptError) {
    console.error('moving an old activation failed:', adoptError)
    return NextResponse.json({ error: 'Activation is temporarily unavailable' }, { status: 500 })
  }

  // A key belongs to the Macs it was first activated on. Moving it to a new
  // Mac (deactivate the old one, activate here) is allowed a couple of times
  // for a replaced or repaired Mac, but not as a way to pass one key around.
  // Every Mac a key has ever been activated on keeps its row, so the count
  // can't be reset from the app. Support can free a key by deleting old rows.
  const { data: history, error: historyError } = await supabaseAdmin
    .from('activations')
    .select('machine_id')
    .eq('license_key', key)
  if (historyError) {
    console.error('activation history lookup failed:', historyError.message)
    return NextResponse.json({ error: 'Activation is temporarily unavailable' }, { status: 500 })
  }
  const machines = new Set((history ?? []).map((row) => canonicalMachineId(row.machine_id)))
  if (!machines.has(storedId) && machines.size > 0) {
    const { data: license } = await supabaseAdmin
      .from('license_keys')
      .select('max_activations')
      .eq('key', key)
      .maybeSingle()
    const seats = license?.max_activations ?? 1
    if (machines.size >= seats + MAX_MOVES) {
      return NextResponse.json({
        valid: false,
        reason: 'This key has already been moved to a new Mac twice. Write to us at macdiskcleaner.com/contact and we will move it for you.',
      })
    }
  }

  const { data, error } = await supabaseAdmin.rpc('activate_license', {
    p_key: key,
    p_machine_id: storedId,
    p_machine_name: machineName,
  })

  if (error) {
    // PGRST202 = function not found — supabase/schema.sql hasn't been run
    // against this project yet.
    if (error.code === 'PGRST202') {
      console.error('activate_license Postgres function is missing — run supabase/schema.sql')
      return NextResponse.json({ error: 'Server not fully configured' }, { status: 500 })
    }
    console.error('activate_license failed:', error.message)
    return NextResponse.json({ error: 'Activation is temporarily unavailable' }, { status: 500 })
  }

  if (data?.valid === true) {
    // Until LICENSE_SIGNING_KEY is configured no token is issued; older app
    // versions don't need one, current versions refuse to unlock without it.
    const token = issueLicenseToken({ key, machineId, tier: data.tier })
    return NextResponse.json(token ? { ...data, token } : data)
  }

  return NextResponse.json(data)
}
