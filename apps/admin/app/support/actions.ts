'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession, audit } from '@/lib/dal'
import { revalidatePath } from 'next/cache'
import { safeSearchTerm } from '@/lib/search'
import { sendSupportReply } from '@/lib/licenseEmail'
import { pick, periodStart, MSG_STATUS, MSG_CATEGORY, MSG_SORT, PERIOD_OPTIONS } from '@/lib/filters'

const PAGE_SIZE = 20

export async function getSubmissionsPaged(
  page: number,
  q?: string,
  params: Record<string, string | undefined> = {}
): Promise<{ submissions: any[]; count: number; unreadCount: number; tableMissing: boolean }> {
  await verifySession()
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let query = supabaseAdmin
    .from('contact_submissions')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: pick(params.sort, MSG_SORT) === 'oldest' })

  const status = pick(params.status, MSG_STATUS)
  const category = pick(params.category, MSG_CATEGORY)
  const since = periodStart(pick(params.period, PERIOD_OPTIONS))
  if (status === 'unread') query = query.eq('is_read', false)
  if (status === 'read') query = query.eq('is_read', true)
  if (category) query = query.eq('category', category)
  if (since) query = query.gte('created_at', since)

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

  // Match each message to its purchases: by the sender's email, and by any
  // license key written in the message (customers often buy with one address
  // and write from another). Each key also lists the Macs it is active on.
  const KEY_IN_TEXT = /MSO-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}/gi
  const rows = data ?? []
  const emails = [...new Set(rows.map((s: any) => String(s.email ?? '').toLowerCase()).filter(Boolean))]
  const mentioned = [...new Set(rows.flatMap((s: any) => (String(s.message ?? '').match(KEY_IN_TEXT) ?? []).map((k) => k.toUpperCase())))]
  type License = { id: string; key: string; tier: string; macs: number; revoked: boolean; created_at: string; email: string | null; activeMacs: { name: string | null; since: string | null }[] }
  const keys: License[] = []
  if (emails.length > 0 || mentioned.length > 0) {
    const cols = 'id, key, tier, max_activations, is_revoked, customer_email, created_at'
    const [byEmail, byKey] = await Promise.all([
      emails.length ? supabaseAdmin.from('license_keys').select(cols).in('customer_email', emails) : Promise.resolve({ data: [] as any[] }),
      mentioned.length ? supabaseAdmin.from('license_keys').select(cols).in('key', mentioned) : Promise.resolve({ data: [] as any[] }),
    ])
    const found = [...new Map([...(byEmail.data ?? []), ...(byKey.data ?? [])].map((k: any) => [k.id, k])).values()]
    const list = found ?? []
    const active: Record<string, { name: string | null; since: string | null }[]> = {}
    if (list.length > 0) {
      const { data: acts } = await supabaseAdmin
        .from('activations')
        .select('license_key, machine_name, activated_at')
        .in('license_key', list.map((k) => k.key))
        .eq('is_active', true)
      for (const a of acts ?? []) (active[a.license_key] ??= []).push({ name: a.machine_name ?? null, since: a.activated_at ?? null })
    }
    for (const k of list) {
      keys.push({
        id: k.id,
        key: k.key,
        tier: k.tier,
        macs: k.max_activations ?? 1,
        revoked: !!k.is_revoked,
        created_at: k.created_at,
        email: k.customer_email ?? null,
        activeMacs: active[k.key] ?? [],
      })
    }
  }
  const licensesFor = (s: any) => {
    const email = String(s.email ?? '').toLowerCase()
    const inText = new Set((String(s.message ?? '').match(KEY_IN_TEXT) ?? []).map((k) => k.toUpperCase()))
    return keys.filter((k) => (k.email ?? '').toLowerCase() === email || inText.has(k.key))
  }

  return {
    submissions: rows.map((s: any) => ({ ...s, licenses: licensesFor(s) })),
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

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/

// Answers a support message by email (sent from the site's address, replies
// land in the support inbox) and marks the message read.
export async function replyToSubmission(id: string, subject: string, message: string): Promise<{ ok: true; to: string } | { ok: false; error: string }> {
  await verifySession()
  const subj = subject.replace(/[\r\n]+/g, ' ').trim().slice(0, 150)
  const body = message.trim()
  if (!subj || !body) return { ok: false, error: 'Write a subject and a message first.' }
  if (body.length > 6000) return { ok: false, error: 'The message is too long (6,000 characters at most).' }
  const { data, error } = await supabaseAdmin.from('contact_submissions').select('email').eq('id', id).single()
  if (error || !data) return { ok: false, error: error?.message ?? 'Message not found' }
  const to = String(data.email ?? '').trim().toLowerCase()
  if (!EMAIL.test(to)) return { ok: false, error: 'This message has no valid email address.' }
  try {
    await sendSupportReply({ to, subject: subj, message: body })
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
  await supabaseAdmin.from('contact_submissions').update({ is_read: true }).eq('id', id)
  await audit('support.reply', id, { to })
  revalidatePath('/support')
  return { ok: true, to }
}
