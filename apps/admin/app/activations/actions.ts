'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'
import { safeSearchTerm } from '@/lib/search'

const PAGE_SIZE = 25

export async function getActivationsPaged(page: number, q?: string) {
  await verifySession()
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  // !inner so the cross-table `license_keys.customer_email` filter below
  // can apply as a real WHERE clause (PostgREST only supports embedded-
  // resource filters on inner joins).
  let query = supabaseAdmin
    .from('activations')
    .select(
      `*, license_keys!inner ( customer_email, tier )`,
      { count: 'exact' }
    )
    .order('activated_at', { ascending: false })

  const safe = safeSearchTerm(q)
  if (safe) {
    query = query.or(
      `machine_name.ilike.%${safe}%,license_key.ilike.%${safe}%,license_keys.customer_email.ilike.%${safe}%`
    )
  }

  const { data, error, count } = await query.range(from, to)
  if (error) throw new Error(error.message)
  return { data: data ?? [], count: count ?? 0 }
}

export async function deactivateInstance(id: string) {
  await verifySession()
  const { error } = await supabaseAdmin
    .from('activations')
    .update({ is_active: false })
    .eq('id', id)

  if (error) throw new Error(error.message)
  await audit('activation.deactivate', id)
  revalidatePath('/activations')
  revalidatePath('/')
}
