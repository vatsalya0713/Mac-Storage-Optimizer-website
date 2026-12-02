'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'
import { randomInt } from 'node:crypto'
import { safeSearchTerm } from '@/lib/search'

const PAGE_SIZE = 25

export async function getKeysPaged(page: number, q?: string) {
  await verifySession()
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let query = supabaseAdmin
    .from('license_keys')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })

  const safe = safeSearchTerm(q)
  if (safe) query = query.or(`key.ilike.%${safe}%,customer_email.ilike.%${safe}%`)

  const { data, error, count } = await query.range(from, to)
  if (error) throw new Error(error.message)
  return { data: data ?? [], count: count ?? 0 }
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

export async function generateKey(tier: string, maxActivations: number) {
  await verifySession()
  // MSO-XXXX-XXXX-XXXX from a cryptographic RNG, same alphabet as the website.
  const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  const segment = () => Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join('')
  const keyString = `MSO-${segment()}-${segment()}-${segment()}`

  const { data, error } = await supabaseAdmin
    .from('license_keys')
    .insert([
      {
        key: keyString,
        tier: tier,
        max_activations: maxActivations,
        is_revoked: false,
        payment_provider: 'manual_admin',
      },
    ])
    .select('*')
    .single()

  if (error) throw new Error(error.message)
  await audit('key.generate', data.key, { tier, maxActivations })
  revalidatePath('/keys')
  revalidatePath('/')
  return data
}
