'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'
import { safeSearchTerm } from '@/lib/search'
import { pick, periodStart, ACT_STATUS, ACT_SEEN, ACT_SORT, PERIOD_OPTIONS } from '@/lib/filters'

const PAGE_SIZE = 25

export async function getActivationsPaged(page: number, q?: string, params: Record<string, string | undefined> = {}) {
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

  const status = pick(params.status, ACT_STATUS)
  const seen = pick(params.seen, ACT_SEEN)
  const sort = pick(params.sort, ACT_SORT)
  const since = periodStart(pick(params.period, PERIOD_OPTIONS))
  query = sort === 'seen' ? query.order('last_validated', { ascending: false }) : query.order('activated_at', { ascending: sort === 'oldest' })
  if (status === 'on') query = query.eq('is_active', true)
  if (status === 'freed') query = query.eq('is_active', false)
  if (seen === 'week') query = query.gte('last_validated', periodStart('7')!)
  if (seen === 'month') query = query.gte('last_validated', periodStart('30')!)
  if (seen === 'gone') query = query.lt('last_validated', periodStart('30')!)
  if (since) query = query.gte('activated_at', since)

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
