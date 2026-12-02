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

  return {
    submissions: data ?? [],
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
