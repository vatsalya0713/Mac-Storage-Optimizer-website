'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'
import { safeSearchTerm } from '@/lib/search'

const PAGE_SIZE = 20

export async function getSubmissionsPaged(
  page: number,
  q?: string
): Promise<{ submissions: any[]; count: number; unreadCount: number; tableMissing: boolean }> {
  await verifySession()
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let query = supabaseAdmin
    .from('contact_submissions')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })

  const safe = safeSearchTerm(q)
  if (safe) {
    query = query.or(`name.ilike.%${safe}%,email.ilike.%${safe}%,message.ilike.%${safe}%`)
  }

  const [{ data, error, count }, unreadResult] = await Promise.all([
    query.range(from, to),
    supabaseAdmin.from('contact_submissions').select('*', { count: 'exact', head: true }).eq('is_read', false),
  ])

  if (error) {
    // PGRST205 = table not found in schema cache — i.e. supabase/schema.sql
    // hasn't been run against this project yet. Don't crash the page for
    // this expected pre-setup state; show a helpful message instead.
    if (error.code === 'PGRST205') {
      return { submissions: [], count: 0, unreadCount: 0, tableMissing: true }
    }
    throw new Error(error.message)
  }

  // Match each sender to their purchases by email, so a message shows at a
  // glance whether it comes from a paying customer and which key they hold.
  const emails = [...new Set((data ?? []).map((s: any) => String(s.email ?? '').toLowerCase()).filter(Boolean))]
  const customers: Record<string, { key: string; tier: string; macs: number; revoked: boolean; created_at: string }[]> = {}
  if (emails.length > 0) {
    const { data: keys } = await supabaseAdmin
      .from('license_keys')
      .select('key, tier, max_activations, is_revoked, customer_email, created_at')
      .in('customer_email', emails)
    for (const k of keys ?? []) {
      const email = String(k.customer_email ?? '').toLowerCase()
      ;(customers[email] ??= []).push({
        key: k.key,
        tier: k.tier,
        macs: k.max_activations ?? 1,
        revoked: !!k.is_revoked,
        created_at: k.created_at,
      })
    }
  }

  return {
    submissions: (data ?? []).map((s: any) => ({ ...s, licenses: customers[String(s.email ?? '').toLowerCase()] ?? [] })),
    count: count ?? 0,
    unreadCount: unreadResult.count ?? 0,
    tableMissing: false,
  }
}

export async function markRead(id: string, isRead: boolean) {
  await verifySession()
  const { error } = await supabaseAdmin
    .from('contact_submissions')
    .update({ is_read: isRead })
    .eq('id', id)

  if (error) throw new Error(error.message)
  await audit(isRead ? 'support.mark_read' : 'support.mark_unread', id)
  revalidatePath('/support')
}
