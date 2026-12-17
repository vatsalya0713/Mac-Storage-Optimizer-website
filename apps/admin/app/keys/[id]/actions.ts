'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit, isMissingRelation } from '@/lib/dal'
import { revalidatePath } from 'next/cache'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/

type Result = { ok: true } | { ok: false; error: string }

// Everything about one key: the customer, every Mac it was ever activated on
// (active or freed), support messages that mention it, and the admin history.
export async function getKeyDetail(id: string) {
  await verifySession()
  if (!UUID.test(id)) return null
  const { data: key, error } = await supabaseAdmin.from('license_keys').select('*').eq('id', id).maybeSingle()
  if (error) throw new Error(error.message)
  if (!key) return null

  const email = String(key.customer_email ?? '').toLowerCase()
  const [devices, byKey, byEmail, history] = await Promise.all([
    supabaseAdmin.from('activations').select('*').eq('license_key', key.key).order('activated_at', { ascending: false }),
    supabaseAdmin.from('contact_submissions').select('id, name, email, category, message, created_at, is_read').ilike('message', `%${key.key}%`).limit(20),
    email
      ? supabaseAdmin.from('contact_submissions').select('id, name, email, category, message, created_at, is_read').eq('email', email).limit(20)
      : Promise.resolve({ data: [] as any[], error: null }),
    supabaseAdmin.from('admin_audit_log').select('id, created_at, action, details').in('target', [key.key, key.id]).order('created_at', { ascending: false }).limit(30),
  ])
  if (devices.error) throw new Error(devices.error.message)

  const messages = [...new Map([...(byKey.data ?? []), ...(byEmail.data ?? [])].map((m: any) => [m.id, m])).values()].sort(
    (a: any, b: any) => String(b.created_at).localeCompare(String(a.created_at))
  )

  return {
    key,
    devices: devices.data ?? [],
    messages,
    history: history.error && isMissingRelation(history.error) ? [] : history.data ?? [],
  }
}

async function keyById(id: string) {
  if (!UUID.test(id)) throw new Error('Bad key id')
  const { data, error } = await supabaseAdmin.from('license_keys').select('id, key').eq('id', id).single()
  if (error || !data) throw new Error(error?.message ?? 'Key not found')
  return data
}

function refresh(id: string) {
  revalidatePath(`/keys/${id}`)
  revalidatePath('/keys')
  revalidatePath('/activations')
}

// Frees one Mac's seat. That Mac loses Pro at its next license check; the
// customer can then activate the key on another Mac.
export async function freeDevice(keyId: string, activationId: string): Promise<Result> {
  await verifySession()
  try {
    const k = await keyById(keyId)
    if (!UUID.test(activationId)) return { ok: false, error: 'Bad device id' }
    const { error } = await supabaseAdmin.from('activations').update({ is_active: false }).eq('id', activationId).eq('license_key', k.key)
    if (error) return { ok: false, error: error.message }
    await audit('key.free_device', k.key, { activationId })
    refresh(keyId)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
}

// Removes a freed Mac from the key's history. The activation server counts
// every Mac a key was ever used on to limit moves; forgetting old Macs gives
// the customer those moves back.
export async function forgetDevice(keyId: string, activationId: string): Promise<Result> {
  await verifySession()
  try {
    const k = await keyById(keyId)
    if (!UUID.test(activationId)) return { ok: false, error: 'Bad device id' }
    const { error } = await supabaseAdmin.from('activations').delete().eq('id', activationId).eq('license_key', k.key).eq('is_active', false)
    if (error) return { ok: false, error: error.message }
    await audit('key.forget_device', k.key, { activationId })
    refresh(keyId)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
}

// Sets how many Macs the key may be active on at once (1 = Pro, 5 = Family).
export async function setMacLimit(keyId: string, macs: number): Promise<Result> {
  await verifySession()
  const n = Math.trunc(macs)
  if (!Number.isFinite(n) || n < 1 || n > 50) return { ok: false, error: 'Choose between 1 and 50 Macs.' }
  try {
    const k = await keyById(keyId)
    const { error } = await supabaseAdmin.from('license_keys').update({ max_activations: n }).eq('id', keyId)
    if (error) return { ok: false, error: error.message }
    await audit('key.set_mac_limit', k.key, { macs: n })
    refresh(keyId)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
}

// Corrects the customer's email or name (typo at checkout, new address).
export async function updateCustomer(keyId: string, email: string, name: string): Promise<Result> {
  await verifySession()
  const to = email.trim().toLowerCase()
  if (to && !EMAIL.test(to)) return { ok: false, error: 'That email address doesn’t look right.' }
  try {
    const k = await keyById(keyId)
    const { error } = await supabaseAdmin
      .from('license_keys')
      .update({ customer_email: to || null, customer_name: name.trim().slice(0, 120) || null })
      .eq('id', keyId)
    if (error) return { ok: false, error: error.message }
    await audit('key.update_customer', k.key, { email: to || null })
    refresh(keyId)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
}

// Turns a revoked key back on (revoked by mistake, refund cancelled).
export async function restoreKey(keyId: string): Promise<Result> {
  await verifySession()
  try {
    const k = await keyById(keyId)
    const { error } = await supabaseAdmin.from('license_keys').update({ is_revoked: false }).eq('id', keyId)
    if (error) return { ok: false, error: error.message }
    await audit('key.restore', k.key)
    refresh(keyId)
    return { ok: true }
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
}
