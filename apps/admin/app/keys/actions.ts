'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'
import { randomInt } from 'node:crypto'
import { safeSearchTerm } from '@/lib/search'
import { sendLicenseEmail } from '@/lib/licenseEmail'
import { applyKeyFilters, keyOrder, type KeyFilters } from '@/lib/filters'

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/

const PAGE_SIZE = 25

export async function getKeysPaged(page: number, q?: string, filters?: KeyFilters) {
  await verifySession()
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const order = filters ? keyOrder(filters) : { column: 'created_at', ascending: false }
  let query = supabaseAdmin
    .from('license_keys')
    .select('*', { count: 'exact' })
    .order(order.column, { ascending: order.ascending, nullsFirst: false })
  if (filters) query = applyKeyFilters(query, filters)

  const safe = safeSearchTerm(q)
  if (safe) query = query.or(`key.ilike.%${safe}%,customer_email.ilike.%${safe}%`)

  const { data, error, count } = await query.range(from, to)
  if (error) throw new Error(error.message)
  const rows = data ?? []
  // How many Macs use each key right now, and when one last checked in.
  const usage: Record<string, { active: number; lastSeen: string | null }> = {}
  if (rows.length > 0) {
    const { data: acts } = await supabaseAdmin
      .from('activations')
      .select('license_key, last_validated')
      .in('license_key', rows.map((r) => r.key))
      .eq('is_active', true)
    for (const a of acts ?? []) {
      const u = (usage[a.license_key] ??= { active: 0, lastSeen: null })
      u.active += 1
      if (a.last_validated && (!u.lastSeen || a.last_validated > u.lastSeen)) u.lastSeen = a.last_validated
    }
  }
  return {
    data: rows.map((r) => ({ ...r, active_macs: usage[r.key]?.active ?? 0, last_seen: usage[r.key]?.lastSeen ?? null })),
    count: count ?? 0,
  }
}

export async function revokeKey(id: string) {
  await verifySession()
  const { error } = await supabaseAdmin
    .from('license_keys')
    .update({ is_revoked: true })
    .eq('id', id)

  if (error) throw new Error(error.message)
  await audit('key.revoke', id)
  revalidatePath('/keys')
  revalidatePath('/')
}

// Frees every seat on a key (e.g. the customer replaced their Mac). The old Mac
// loses Pro at its next license check; the customer can activate on the new one.
export async function resetActivations(licenseKey: string) {
  await verifySession()
  const { error } = await supabaseAdmin
    .from('activations')
    .update({ is_active: false })
    .eq('license_key', licenseKey)

  if (error) throw new Error(error.message)
  await audit('key.reset_devices', licenseKey)
  revalidatePath('/keys')
  revalidatePath('/activations')
}

// Creates a key by hand (gift, support case, or a test customer). The app
// only understands tier "pro"; Family is a pro key with 5 Mac slots. With an
// email, the key is saved against that customer and emailed through Resend —
// the same email a real purchase sends — so this also tests delivery.
export async function generateKey(maxActivations: number, email?: string, name?: string) {
  await verifySession()
  const macs = Math.min(Math.max(Math.trunc(maxActivations) || 1, 1), 50)
  const to = email?.trim().toLowerCase() || ''
  if (to && !EMAIL.test(to)) throw new Error('That email address doesn’t look right.')
  // MSO-XXXX-XXXX-XXXX from a cryptographic RNG, same alphabet as the website.
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  const segment = () => Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join('')
  const keyString = `MSO-${segment()}-${segment()}-${segment()}`

  const { data, error } = await supabaseAdmin
    .from('license_keys')
    .insert([
      {
        key: keyString,
        tier: 'pro',
        max_activations: macs,
        is_revoked: false,
        payment_provider: 'manual_admin',
        ...(to ? { customer_email: to } : {}),
        ...(name?.trim() ? { customer_name: name.trim().slice(0, 120) } : {}),
      },
    ])
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  await audit('key.generate', data.key, { maxActivations: macs, emailed: Boolean(to) })

  let emailError: string | null = null
  if (to) {
    try {
      await sendLicenseEmail({ to, licenseKey: data.key, macs })
      await audit('key.email', data.key, { to })
    } catch (e) {
      emailError = (e as Error).message
    }
  }
  revalidatePath('/keys')
  revalidatePath('/')
  return { key: data, emailError }
}

// Sends a key's license email again (customer lost it, typo at checkout, or
// to check that Resend delivers). Uses the saved customer email unless another
// address is given.
export async function emailKey(id: string, toOverride?: string): Promise<{ ok: true; to: string } | { ok: false; error: string }> {
  await verifySession()
  const { data, error } = await supabaseAdmin.from('license_keys').select('key, customer_email, max_activations, is_revoked').eq('id', id).single()
  if (error || !data) return { ok: false, error: error?.message ?? 'Key not found' }
  if (data.is_revoked) return { ok: false, error: 'This key is revoked.' }
  const to = (toOverride?.trim() || data.customer_email || '').toLowerCase()
  if (!EMAIL.test(to)) return { ok: false, error: 'No valid email address for this key.' }
  try {
    await sendLicenseEmail({ to, licenseKey: data.key, macs: data.max_activations ?? 1 })
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
  await audit('key.email', data.key, { to })
  return { ok: true, to }
}

// Checks Resend end to end without creating a key: a clearly marked test
// email with a sample key that activates nothing.
export async function sendTestEmail(to: string): Promise<{ ok: true } | { ok: false; error: string }> {
  await verifySession()
  const address = to.trim().toLowerCase()
  if (!EMAIL.test(address)) return { ok: false, error: 'That email address doesn’t look right.' }
  try {
    await sendLicenseEmail({ to: address, licenseKey: 'MSO-TEST-TEST-TEST', macs: 1, test: true })
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
  await audit('email.test', address)
  return { ok: true }
}
