import { supabaseAdmin } from './supabase'
import { totpSecret } from './totp'
import { signedWebsiteRequest } from './licenseEmail'

// The Connection Test page. Checks the website from the outside, the way a
// visitor or the app reaches it, and asks the website to check its own
// settings (apps/web/lib/health.ts). Everything only reads: nothing is sent,
// bought, activated or counted as a download.

// Same shape as Check in apps/web/lib/health.ts.
export type Check = {
  id: string
  group: string
  label: string
  status: 'ok' | 'warn' | 'fail' | 'skip'
  detail: string
  fix?: string
}

const GROUPS = ['Website', 'Payments', 'Licenses', 'Email', 'App download', 'Admin panel']
const TIMEOUT = 10_000
const site = () => process.env.WEBSITE_URL || 'https://www.macdiskcleaner.com'

const open = (url: string, init: RequestInit = {}) =>
  fetch(url, { cache: 'no-store', redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT), ...init })

async function home(): Promise<Check[]> {
  const head = { id: 'home', group: 'Website', label: 'Website opens' }
  const res = await open(site())
  const vercel = res.headers.get('x-vercel-error')
  if (vercel) return [{ ...head, status: 'fail', detail: `The website is down (Vercel: ${vercel}).`, fix: 'In Vercel, check that the website project has a Ready production deployment and that the domain is added to it.' }]
  if (res.status !== 200) return [{ ...head, status: 'fail', detail: `The home page answers with ${res.status}.`, fix: 'Check the website project’s latest deployment in Vercel.' }]
  return [{ ...head, status: 'ok', detail: 'The home page loads.' }]
}

async function shortDomain(): Promise<Check[]> {
  const head = { id: 'apex', group: 'Website', label: 'Address without www' }
  const url = new URL(site())
  if (!url.hostname.startsWith('www.')) return [{ ...head, status: 'skip', detail: 'Only tested on the live domain.' }]
  const res = await open(`https://${url.hostname.slice(4)}/`)
  const ok = res.status >= 300 && res.status < 400 && (res.headers.get('location') ?? '').startsWith(url.origin)
  return [ok
    ? { ...head, status: 'ok', detail: 'Sends visitors to the www address.' }
    : { ...head, status: 'fail', detail: `Does not lead to the www address (${res.status}).`, fix: 'In Vercel → website project → Domains, add it and redirect it to www.' }]
}

async function licenseServer(): Promise<Check[]> {
  const head = { id: 'license-server', group: 'Licenses', label: 'License server' }
  // A made-up key: the right answer is "Invalid license key", straight from the database.
  const res = await open(`${site()}/api/license/activate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key: 'MSO-TEST-FAKE-0000', machine_id: 'connection-test' }),
  })
  const data = (await res.json().catch(() => null)) as { valid?: boolean; reason?: string } | null
  if (res.status === 200 && data?.reason === 'Invalid license key') return [{ ...head, status: 'ok', detail: 'Answers correctly (tested with a made-up key).' }]
  return [{ ...head, status: 'fail', detail: `Wrong answer (${res.status}${data?.reason ? `: ${data.reason}` : ''}). Customers may not be able to activate.`, fix: 'Look at the database result on this page first.' }]
}

async function webhookDoor(): Promise<Check[]> {
  const head = { id: 'webhook-door', group: 'Payments', label: 'Website accepts webhooks' }
  // Unsigned on purpose: a working webhook must refuse it.
  const res = await open(`${site()}/api/webhook/dodo-payments`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{}' })
  if (res.status === 400 || res.status === 401) return [{ ...head, status: 'ok', detail: 'Ready, and it refuses fake requests.' }]
  if (res.status === 503) return [{ ...head, status: 'fail', detail: 'Switched off because its secret is missing.', fix: 'Set DODO_PAYMENTS_WEBHOOK_KEY in the website project, then redeploy.' }]
  return [{ ...head, status: 'fail', detail: `Unexpected answer (${res.status}).`, fix: 'Check the website project’s logs in Vercel.' }]
}

async function download(): Promise<Check[]> {
  const group = 'App download'
  const [live, file] = await Promise.all([
    open(`${site()}/api/releases/latest`).then((r) => r.json()),
    open(`${site()}/downloads/latest.json`).then((r) => r.json()),
  ]) as { version: string; url: string; sizeBytes: number }[]
  const checks: Check[] = [
    live.version === file.version
      ? { id: 'release', group, label: 'Current version', status: 'ok', detail: `Version ${live.version} everywhere.` }
      : { id: 'release', group, label: 'Current version', status: 'warn', detail: `Newer apps are offered ${live.version}, older ones ${file.version}.`, fix: 'Fine after a rollback. Otherwise check App Releases.' },
  ]
  const head = { id: 'dmg', group, label: 'Download file' }
  // HEAD on the file itself, so it is not counted as a download.
  const res = await open(live.url, { method: 'HEAD', redirect: 'follow' })
  const size = Number(res.headers.get('content-length'))
  checks.push(
    !res.ok
      ? { ...head, status: 'fail', detail: `The file can't be downloaded (${res.status}).`, fix: 'Check the release on the App Releases page.' }
      : size && size !== live.sizeBytes
        ? { ...head, status: 'fail', detail: 'The file size is not what the release says. Updates would be refused.', fix: 'Upload the release again.' }
        : { ...head, status: 'ok', detail: `Available (${(live.sizeBytes / 1_000_000).toFixed(1)} MB).` },
  )
  return checks
}

async function adminPanel(): Promise<Check[]> {
  const group = 'Admin panel'
  const tables = ['license_keys', 'admin_sessions', 'admin_audit_log', 'login_attempts', 'app_installs']
  const results = await Promise.all(tables.map(async (t) => ((await supabaseAdmin.from(t).select('*').limit(0)).error ? t : null)))
  const failed = results.filter((t) => t !== null)
  return [
    failed.length
      ? { id: 'admin-db', group, label: 'Admin → database', status: 'fail', detail: `Can't read: ${failed.join(', ')}.`, fix: 'Run the files in supabase/migrations in the Supabase SQL editor.' }
      : { id: 'admin-db', group, label: 'Admin → database', status: 'ok', detail: 'Connected.' },
    totpSecret()
      ? { id: 'admin-2fa', group, label: 'Two-factor login', status: 'ok', detail: 'On.' }
      : { id: 'admin-2fa', group, label: 'Two-factor login', status: 'warn', detail: 'Off. The password alone opens this panel.', fix: 'Set ADMIN_TOTP_SECRET in the admin project. The steps are on the Settings page.' },
  ]
}

async function lastWebhook(): Promise<Check[]> {
  const { data, error } = await supabaseAdmin.from('webhook_events').select('created_at').order('created_at', { ascending: false }).limit(1).maybeSingle()
  const head = { id: 'webhook-last', group: 'Payments', label: 'Last message from Dodo' }
  if (error) return [{ ...head, status: 'skip', detail: 'Could not be read.' }]
  if (!data) return [{ ...head, status: 'warn', detail: 'None yet.', fix: 'Send a test event from Dodo → Developer → Webhooks.' }]
  const when = new Date(data.created_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
  return [{ ...head, status: 'ok', detail: `${when} (India time). Payments made while the site was down can be sent again from Dodo.` }]
}

async function websiteReport(): Promise<{ checks: Check[]; commit: string | null }> {
  const head = { id: 'website-settings', group: 'Website', label: 'Website settings' }
  const res = await signedWebsiteRequest('/api/internal/health', {}, 45_000)
  if (res.status === 401) {
    return { commit: null, checks: [{ ...head, status: 'fail', detail: 'The website and the admin panel don’t share the same Supabase service key.', fix: 'Set the same SUPABASE_SERVICE_ROLE_KEY in both Vercel projects, then redeploy both.' }] }
  }
  if (res.status === 404) return { commit: null, checks: [{ ...head, status: 'skip', detail: 'The website doesn’t have this test yet.', fix: 'Deploy the latest version of the website project.' }] }
  const data = (await res.json().catch(() => null)) as { checks?: Check[]; commit?: string | null } | null
  if (!res.ok || !data?.checks) return { commit: null, checks: [{ ...head, status: 'fail', detail: `The website could not test its settings (${res.status}).`, fix: 'Run the test again in a minute.' }] }
  return { checks: data.checks, commit: data.commit ?? null }
}

/** One failing check must not hide the others. */
async function guard(id: string, group: string, label: string, run: () => Promise<Check[]>): Promise<Check[]> {
  try {
    return await run()
  } catch (error) {
    const slow = error instanceof Error && error.name === 'TimeoutError'
    return [{ id, group, label, status: 'fail', detail: slow ? 'No answer in time.' : 'No connection, or an unreadable answer.', fix: id === 'home' ? 'Check the website project and its domain in Vercel.' : 'Run the test again. If “Website opens” also fails, fix that first.' }]
  }
}

export async function runConnectionChecks(): Promise<{ checks: Check[]; commit: string | null }> {
  let commit: string | null = null
  const parts = await Promise.all([
    guard('home', 'Website', 'Website opens', home),
    guard('apex', 'Website', 'Address without www', shortDomain),
    guard('website-settings', 'Website', 'Website settings', async () => {
      const report = await websiteReport()
      commit = report.commit
      return report.checks
    }),
    guard('webhook-door', 'Payments', 'Website accepts webhooks', webhookDoor),
    guard('webhook-last', 'Payments', 'Last message from Dodo', lastWebhook),
    guard('license-server', 'Licenses', 'License server', licenseServer),
    guard('release', 'App download', 'App download', download),
    guard('admin-db', 'Admin panel', 'Admin → database', adminPanel),
  ])
  const checks = parts.flat().sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group))
  return { checks, commit }
}
