import { cache } from 'react'
import { cookies, headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { supabaseAdmin } from './supabase'
import { SESSION_COOKIE, readSessionCookie } from './session'

// Data Access Layer: the real authorization check. Proxy only does a quick
// signature/expiry check on the cookie; every page, Server Action and API
// route here calls verifySession() itself, because Server Actions are
// public POST endpoints and must not rely on the page that rendered them.

export type AdminSession = { sessionId: string; dbBacked: boolean }

const TOUCH_INTERVAL_MS = 5 * 60_000

/** True when the error means "table/column not created yet" (migration pending). */
export function isMissingRelation(error: { code?: string; message?: string } | null | undefined) {
  if (!error) return false
  return error.code === 'PGRST205' || error.code === '42P01' || error.code === 'PGRST204' || error.code === '42703'
}

export const verifySession = cache(async (): Promise<AdminSession> => {
  const claims = readSessionCookie((await cookies()).get(SESSION_COOKIE)?.value)
  if (!claims) redirect('/login')

  const { data, error } = await supabaseAdmin
    .from('admin_sessions')
    .select('id, expires_at, revoked_at, last_seen_at')
    .eq('id', claims.sid)
    .maybeSingle()

  if (error) {
    // Migration not applied yet: the signed cookie is still verified above,
    // so keep the panel usable (Settings shows a banner asking for it).
    if (isMissingRelation(error)) return { sessionId: claims.sid, dbBacked: false }
    // Anything else (DB down, etc.): fail closed.
    throw new Error(`Session check failed: ${error.message}`)
  }

  if (!data || data.revoked_at || new Date(data.expires_at).getTime() <= Date.now()) redirect('/login')

  if (Date.now() - new Date(data.last_seen_at).getTime() > TOUCH_INTERVAL_MS) {
    await supabaseAdmin.from('admin_sessions').update({ last_seen_at: new Date().toISOString() }).eq('id', data.id)
  }

  return { sessionId: data.id, dbBacked: true }
})

export async function requestIp(): Promise<string> {
  const h = await headers()
  return h.get('x-real-ip') || h.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
}

/**
 * Records an admin action. Best-effort: auditing must never block the action
 * itself (or fail it if the migration hasn't run yet).
 */
export async function audit(action: string, target?: string | null, details?: Record<string, unknown>) {
  try {
    const session = await verifySession()
    const { error } = await supabaseAdmin.from('admin_audit_log').insert([
      {
        action,
        target: target ?? null,
        details: details ?? null,
        session_id: session.dbBacked ? session.sessionId : null,
        ip: await requestIp(),
      },
    ])
    if (error && !isMissingRelation(error)) console.error('admin_audit_log insert failed:', error.message)
  } catch (error) {
    // verifySession() redirecting is a thrown control-flow signal — let it through.
    if (error && typeof error === 'object' && 'digest' in error && String((error as { digest: unknown }).digest).startsWith('NEXT_REDIRECT')) throw error
    console.error('admin audit failed:', error instanceof Error ? error.message : error)
  }
}
