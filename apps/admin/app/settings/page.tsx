import { Settings, Shield, Key, ShieldAlert, ShieldCheck, MonitorSmartphone, ScrollText, AlertTriangle } from 'lucide-react'
import { supabaseAdmin } from '@/lib/supabase'
import { formatDateTime } from '@/lib/formatDate'
import { verifySession, isMissingRelation } from '@/lib/dal'
import { totpSecret } from '@/lib/totp'
import { SESSION_TTL_SECONDS } from '@/lib/session'
import { revokeSession, revokeOtherSessions } from './actions'

export const dynamic = 'force-dynamic'

const REASON_LABEL: Record<string, string> = {
  wrong_password: 'wrong password',
  wrong_code: 'wrong 2FA code',
  locked_out: 'locked out',
}

async function getRecentLoginAttempts() {
  // '*' so this works whether or not the `reason` column exists yet.
  const { data } = await supabaseAdmin.from('login_attempts').select('*').order('created_at', { ascending: false }).limit(15)
  return (data ?? []) as { created_at: string; ip: string | null; success: boolean; reason?: string | null }[]
}

async function getActiveSessions() {
  const { data, error } = await supabaseAdmin
    .from('admin_sessions')
    .select('id, created_at, last_seen_at, expires_at, ip, user_agent')
    .is('revoked_at', null)
    .gt('expires_at', new Date().toISOString())
    .order('last_seen_at', { ascending: false })
    .limit(20)
  return { sessions: data ?? [], missing: isMissingRelation(error) }
}

async function getAuditLog() {
  const { data, error } = await supabaseAdmin
    .from('admin_audit_log')
    .select('created_at, action, target, ip')
    .order('created_at', { ascending: false })
    .limit(50)
  return { entries: data ?? [], missing: isMissingRelation(error) }
}

function shortAgent(ua: string | null) {
  if (!ua) return 'Unknown device'
  const browser = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser'
  const os = /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /Linux/.test(ua) ? 'Linux' : ''
  return os ? `${browser} on ${os}` : browser
}

const card = 'p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm'

export default async function SettingsPage() {
  const current = await verifySession()
  const [attempts, { sessions, missing: sessionsMissing }, { entries, missing: auditMissing }] = await Promise.all([
    getRecentLoginAttempts(),
    getActiveSessions(),
    getAuditLog(),
  ])
  const twoFactorOn = totpSecret() !== null
  const migrationMissing = sessionsMissing || auditMissing || !current.dbBacked

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Settings</h2>
      </div>

      {migrationMissing && (
        <div className="flex gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5 text-sm text-yellow-200">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <p>
            Session tracking and the audit log aren&apos;t active yet — run{' '}
            <code>supabase/migrations/2026-12-admin-hardening.sql</code> in the Supabase SQL editor. Until then
            sessions still expire after {SESSION_TTL_SECONDS / 3600} hours but can&apos;t be revoked one by one, and
            admin actions aren&apos;t recorded.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Security */}
        <div className={card}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">Security</h3>
          </div>

          <div className="space-y-5">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400 font-medium">Admin Password</label>
              <div className="px-4 py-3 rounded-xl bg-black/20 border border-white/5 text-gray-300 font-mono text-sm">••••••••</div>
              <p className="text-xs text-gray-500 mt-1">
                Set via <code className="text-gray-400">ADMIN_PASSWORD</code> in this project&apos;s Vercel settings.
                Changing it (and redeploying) signs out every session.
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400 font-medium">Two-factor login</label>
              <div
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm ${
                  twoFactorOn ? 'bg-green-500/10 border-green-500/20 text-green-300' : 'bg-red-500/10 border-red-500/20 text-red-300'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                {twoFactorOn ? 'On — a 6-digit authenticator code is required' : 'Off — the password alone unlocks this panel'}
              </div>
              {!twoFactorOn && (
                <p className="text-xs text-gray-500 mt-1">
                  Run <code className="text-gray-400">node apps/admin/scripts/generate-totp-secret.mjs</code>, add the
                  printed link to an authenticator app, then set <code className="text-gray-400">ADMIN_TOTP_SECRET</code>{' '}
                  in Vercel and redeploy.
                </p>
              )}
            </div>

            <p className="text-xs text-gray-500">
              Sessions expire after {SESSION_TTL_SECONDS / 3600} hours. 8 failed sign-ins from one IP lock it out for 15
              minutes.
            </p>
          </div>
        </div>

        {/* System */}
        <div className={card}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <Settings className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">System Configuration</h3>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400 font-medium">Supabase Database URL</label>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-black/20 border border-white/5 text-gray-300 font-mono text-sm">
                <Key className="w-4 h-4 text-gray-500" />
                <span>{process.env.NEXT_PUBLIC_SUPABASE_URL || 'Not configured'}</span>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-sm text-gray-400 font-medium">Environment</label>
              <div className="px-4 py-3 rounded-xl bg-black/20 border border-white/5 text-gray-300 font-mono text-sm capitalize">
                {process.env.NODE_ENV || 'production'}
              </div>
            </div>
          </div>
        </div>

        {/* Active sessions */}
        <div className={`${card} lg:col-span-2`}>
          <div className="flex items-center justify-between gap-3 mb-6 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-500/10 rounded-lg text-green-400">
                <MonitorSmartphone className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-semibold">Active Sessions</h3>
            </div>
            {sessions.length > 1 && (
              <form action={revokeOtherSessions}>
                <button type="submit" className="text-sm font-medium px-3 py-1.5 rounded-lg bg-red-500/10 text-red-300 hover:bg-red-500/20 transition-colors">
                  Sign out all other sessions
                </button>
              </form>
            )}
          </div>

          {sessions.length === 0 ? (
            <p className="text-sm text-gray-500">{sessionsMissing ? 'Available once the migration above has been run.' : 'No active sessions recorded.'}</p>
          ) : (
            <div className="space-y-2">
              {sessions.map((s) => (
                <div key={s.id} className="flex items-center justify-between gap-4 flex-wrap px-4 py-3 rounded-xl bg-black/20 border border-white/5">
                  <div>
                    <p className="text-sm text-gray-200">
                      {shortAgent(s.user_agent)}
                      {s.id === current.sessionId && (
                        <span className="ml-2 text-xs font-medium text-green-400 bg-green-500/10 rounded-full px-2 py-0.5">This session</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      {s.ip || 'unknown IP'} · signed in {formatDateTime(s.created_at)} · last seen {formatDateTime(s.last_seen_at)}
                    </p>
                  </div>
                  {s.id !== current.sessionId && (
                    <form action={revokeSession.bind(null, s.id)}>
                      <button type="submit" className="text-xs font-medium px-3 py-1.5 rounded-lg bg-white/5 hover:bg-red-500/10 hover:text-red-300 text-gray-300 transition-colors">
                        Revoke
                      </button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Audit log */}
        <div className={`${card} lg:col-span-2`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
              <ScrollText className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">Audit Log</h3>
            <span className="text-xs text-gray-500">last 50 admin actions</span>
          </div>

          {entries.length === 0 ? (
            <p className="text-sm text-gray-500">{auditMissing ? 'Available once the migration above has been run.' : 'No admin actions recorded yet.'}</p>
          ) : (
            <div className="space-y-2">
              {entries.map((e, i) => (
                <div key={i} className="flex items-center justify-between gap-4 flex-wrap px-4 py-2.5 rounded-xl bg-black/20 border border-white/5">
                  <span className="text-sm text-gray-200 font-mono">{e.action}</span>
                  <span className="text-xs text-gray-400 font-mono truncate max-w-[40%]">{e.target ?? '—'}</span>
                  <span className="text-xs text-gray-500">
                    {e.ip ?? 'unknown'} · {formatDateTime(e.created_at)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Login attempts */}
        <div className={`${card} lg:col-span-2`}>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold">Recent Login Attempts</h3>
          </div>

          {attempts.length === 0 ? (
            <p className="text-sm text-gray-500">
              None logged yet — this starts recording once{' '}
              <code className="text-gray-400">supabase/migrations/2026-09-licensing-hardening.sql</code> has been run.
            </p>
          ) : (
            <div className="space-y-2">
              {attempts.map((a, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-black/20 border border-white/5">
                  <span className="text-sm text-gray-300 font-mono">{a.ip || 'unknown'}</span>
                  <span className="text-xs text-gray-500">{formatDateTime(a.created_at)}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      a.success ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {a.success ? 'Success' : `Failed${a.reason && REASON_LABEL[a.reason] ? ` · ${REASON_LABEL[a.reason]}` : ''}`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
