import { createPrivateKey, createPublicKey } from 'node:crypto'
import { supabaseAdmin } from './supabase'
import { PLANS, type PlanId } from './plans'

// Connection checks for the admin panel's "Connection Test" page. Everything
// here only reads: no email, payment, license or log entry is created, no
// customer data is fetched, and no secret value is ever part of an answer.

export type Check = {
  id: string
  group: string
  label: string
  /** skip: could not be tested because something else is missing. */
  status: 'ok' | 'warn' | 'fail' | 'skip'
  detail: string
  fix?: string
}

/** Public half of LICENSE_SIGNING_KEY, as built into the app (LicenseToken.swift). */
const APP_PUBLIC_KEY = 'hKLqUr97zwlAWcqy0kwabPLqLRBWNpC7W0DcGuapfro='
const SITE = 'https://www.macdiskcleaner.com'
export const WEBHOOK_URL = `${SITE}/api/webhook/dodo-payments`
const WEBHOOK_EVENTS = ['payment.succeeded', 'refund.succeeded', 'dispute.opened']
const TABLES = ['license_keys', 'activations', 'contact_submissions', 'free_usage', 'app_releases', 'download_logs', 'webhook_events']
const TIMEOUT = 8000
const REDEPLOY = 'then redeploy the website project in Vercel'

const get = (url: string, key: string) =>
  fetch(url, { headers: { Authorization: `Bearer ${key}` }, cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT) })

async function database(): Promise<Check[]> {
  const base = { id: 'database', group: 'Website', label: 'Website → database' }
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return [{ ...base, status: 'fail', detail: 'The Supabase settings are missing on the website.', fix: `Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, ${REDEPLOY}.` }]
  }
  // limit(0): proves the table can be read without fetching a single row.
  const results = await Promise.all(
    TABLES.map(async (table) => {
      const { error } = await supabaseAdmin.from(table).select('*').limit(0).abortSignal(AbortSignal.timeout(TIMEOUT))
      return error ? { table, message: error.message } : null
    }),
  )
  const failed = results.filter((r) => r !== null)
  if (failed.length === TABLES.length) return [{ ...base, status: 'fail', detail: `The database can't be reached: ${failed[0].message}`, fix: 'Check that the Supabase project is running and that the URL and service key belong to it.' }]
  if (failed.length) return [{ ...base, status: 'fail', detail: `Can't read: ${failed.map((f) => f.table).join(', ')}.`, fix: 'Run supabase/schema.sql in the Supabase SQL editor.' }]
  return [{ ...base, status: 'ok', detail: `Connected. All ${TABLES.length} tables can be read.` }]
}

function signingKey(): Check {
  const base = { id: 'signing-key', group: 'Licenses', label: 'License signing key' }
  const material = process.env.LICENSE_SIGNING_KEY
  const fix = `Set LICENSE_SIGNING_KEY to the original key (never a new one), ${REDEPLOY}.`
  if (!material) return { ...base, status: 'fail', detail: 'LICENSE_SIGNING_KEY is missing. Nobody can activate Pro.', fix }
  try {
    const key = createPrivateKey({ key: Buffer.from(material, 'base64'), format: 'der', type: 'pkcs8' })
    const pub = createPublicKey(key).export({ format: 'der', type: 'spki' }).subarray(-32).toString('base64')
    if (pub !== APP_PUBLIC_KEY) return { ...base, status: 'fail', detail: 'This key does not match the app. Every Mac would refuse its license.', fix }
    return { ...base, status: 'ok', detail: 'Matches the key built into the app.' }
  } catch {
    return { ...base, status: 'fail', detail: 'LICENSE_SIGNING_KEY is damaged or incomplete.', fix }
  }
}

async function product(plan: PlanId, base: string, apiKey: string): Promise<Check> {
  const name = plan === 'family' ? 'DODO_PRODUCT_ID_FAMILY' : 'DODO_PRODUCT_ID_PRO'
  const head = { id: `product-${plan}`, group: 'Payments', label: `${plan === 'family' ? 'Family' : 'Pro'} product` }
  const id = process.env[name]
  const fix = `Copy the product ID from Dodo in Live mode into ${name}, ${REDEPLOY}.`
  if (!id) return { ...head, status: plan === 'family' ? 'warn' : 'fail', detail: `${name} is missing, so this plan can't be bought.`, fix }
  const res = await get(`${base}/products/${encodeURIComponent(id)}`, apiKey)
  if (res.status === 401 || res.status === 403) return { ...head, status: 'skip', detail: 'Not tested: Dodo refused the API key.' }
  if (res.status === 404) return { ...head, status: 'fail', detail: 'Dodo has no product with this ID in this mode.', fix }
  if (!res.ok) return { ...head, status: 'fail', detail: `Dodo answered with error ${res.status}.`, fix: 'Try again in a minute.' }
  const data = (await res.json()) as { price?: { price?: number; currency?: string } }
  const price = `${data.price?.currency === 'USD' ? '$' : `${data.price?.currency ?? '?'} `}${((data.price?.price ?? 0) / 100).toFixed(2)}`
  if (price !== PLANS[plan].price) return { ...head, status: 'warn', detail: `Dodo charges ${price}, but the website says ${PLANS[plan].price}.`, fix: 'Make the two prices the same.' }
  return { ...head, status: 'ok', detail: `Found in Dodo. Price ${price} matches the website.` }
}

async function webhook(base: string, apiKey: string | undefined, secret: string | undefined): Promise<Check> {
  const head = { id: 'webhook-dodo', group: 'Payments', label: 'Webhook in Dodo' }
  if (!apiKey) return { ...head, status: 'skip', detail: 'Not tested: the Dodo API key is missing.' }
  const add = `In Dodo (Live mode) → Developer → Webhooks, add ${WEBHOOK_URL}.`
  const res = await get(`${base}/webhooks?limit=100`, apiKey)
  if (!res.ok) return { ...head, status: 'skip', detail: res.status === 401 || res.status === 403 ? 'Not tested: this API key may not read webhooks.' : `Not tested: Dodo answered with error ${res.status}.` }
  const list = ((await res.json()) as { data?: { id: string; url: string; disabled?: boolean | null; filter_types?: string[] | null }[] }).data ?? []
  const hook = list.find((w) => w.url === WEBHOOK_URL && !w.disabled) ?? list.find((w) => w.url === WEBHOOK_URL)
  if (!hook) return { ...head, status: 'fail', detail: 'Dodo has no webhook for this website, so buyers would not get a key.', fix: add }
  if (hook.disabled) return { ...head, status: 'fail', detail: 'The webhook is switched off in Dodo.', fix: 'Turn it on in Dodo → Developer → Webhooks.' }
  const missing = hook.filter_types?.length ? WEBHOOK_EVENTS.filter((e) => !hook.filter_types!.includes(e)) : []
  if (missing.length) return { ...head, status: missing.includes('payment.succeeded') ? 'fail' : 'warn', detail: `The webhook does not send: ${missing.join(', ')}.`, fix: 'Turn these events on for the webhook in Dodo.' }
  if (secret) {
    const own = await get(`${base}/webhooks/${encodeURIComponent(hook.id)}/secret`, apiKey)
    if (own.ok && ((await own.json()) as { secret?: string }).secret !== secret) {
      return { ...head, status: 'fail', detail: 'The signing secret on the website is not the one from this webhook.', fix: `Copy its signing secret into DODO_PAYMENTS_WEBHOOK_KEY, ${REDEPLOY}.` }
    }
    if (!own.ok) return { ...head, status: 'ok', detail: 'Added and switched on. The signing secret could not be compared.' }
    return { ...head, status: 'ok', detail: 'Added, switched on, and the signing secret matches.' }
  }
  return { ...head, status: 'ok', detail: 'Added and switched on.' }
}

async function payments(): Promise<Check[]> {
  const group = 'Payments'
  const live = process.env.DODO_PAYMENTS_ENVIRONMENT === 'live_mode'
  const base = live ? 'https://live.dodopayments.com' : 'https://test.dodopayments.com'
  const apiKey = process.env.DODO_PAYMENTS_API_KEY
  const secret = process.env.DODO_PAYMENTS_WEBHOOK_KEY
  const checks: Check[] = []

  checks.push(
    live
      ? { id: 'dodo-mode', group, label: 'Live mode', status: 'ok', detail: 'Real payments are on.' }
      : { id: 'dodo-mode', group, label: 'Live mode', status: 'fail', detail: 'The website is in test mode. Test cards would unlock Pro for free.', fix: `Set DODO_PAYMENTS_ENVIRONMENT to live_mode, ${REDEPLOY}.` },
  )

  const keyHead = { id: 'dodo-key', group, label: 'Dodo API key' }
  const keyFix = `Create an API key in Dodo (Live mode) and set DODO_PAYMENTS_API_KEY, ${REDEPLOY}.`
  if (!apiKey) {
    checks.push({ ...keyHead, status: 'fail', detail: 'DODO_PAYMENTS_API_KEY is missing. Nobody can buy.', fix: keyFix })
    for (const plan of ['PRO', 'FAMILY']) {
      const set = Boolean(process.env[`DODO_PRODUCT_ID_${plan}`])
      const label = plan === 'PRO' ? 'Pro product' : 'Family product'
      checks.push(
        set
          ? { id: `product-${plan.toLowerCase()}`, group, label, status: 'skip', detail: 'The ID is set, but it needs the API key to be tested.' }
          : { id: `product-${plan.toLowerCase()}`, group, label, status: 'fail', detail: `DODO_PRODUCT_ID_${plan} is missing.`, fix: `Copy the product ID from Dodo in Live mode, ${REDEPLOY}.` },
      )
    }
  } else {
    const probe = await get(`${base}/products?page_size=1`, apiKey)
    checks.push(
      probe.status === 401 || probe.status === 403
        ? { ...keyHead, status: 'fail', detail: `Dodo refused this key in ${live ? 'live' : 'test'} mode. It may be a key from the other mode.`, fix: keyFix }
        : probe.ok
          ? { ...keyHead, status: 'ok', detail: 'Dodo accepts the key.' }
          : { ...keyHead, status: 'warn', detail: `Dodo answered with error ${probe.status}.`, fix: 'Try again in a minute.' },
    )
    checks.push(...(await Promise.all([product('pro', base, apiKey), product('family', base, apiKey)])))
  }

  const secretFix = `Copy the webhook's signing secret from Dodo (Live mode) into DODO_PAYMENTS_WEBHOOK_KEY, ${REDEPLOY}.`
  const secretHead = { id: 'webhook-secret', group, label: 'Webhook secret' }
  checks.push(
    !secret
      ? { ...secretHead, status: 'fail', detail: 'DODO_PAYMENTS_WEBHOOK_KEY is missing. Buyers would pay but get no license key.', fix: secretFix }
      : !secret.startsWith('whsec_')
        ? { ...secretHead, status: 'warn', detail: 'The value does not look like a Dodo signing secret (whsec_…).', fix: secretFix }
        : { ...secretHead, status: 'ok', detail: 'Set on the website.' },
  )
  checks.push(await webhook(base, apiKey, secret))

  const back = process.env.DODO_PAYMENTS_RETURN_URL
  const backHead = { id: 'return-url', group, label: 'Page after payment' }
  checks.push(
    !back || back === `${SITE}/success`
      ? { ...backHead, status: 'ok', detail: 'Buyers come back to the success page.' }
      : { ...backHead, status: 'fail', detail: 'Buyers are sent to a wrong address after paying.', fix: `Set DODO_PAYMENTS_RETURN_URL to ${SITE}/success, ${REDEPLOY}.` },
  )
  return checks
}

async function email(): Promise<Check[]> {
  const group = 'Email'
  const head = { id: 'resend-key', group, label: 'Email service (Resend)' }
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL
  const fix = `Create a key in Resend and set RESEND_API_KEY, ${REDEPLOY}.`
  const checks: Check[] = []
  if (!apiKey) checks.push({ ...head, status: 'fail', detail: 'RESEND_API_KEY is missing. License emails are not sent.', fix })
  else {
    const res = await get('https://api.resend.com/domains', apiKey)
    const body = (await res.json().catch(() => null)) as { name?: string; data?: { name: string; status: string }[] } | null
    if (res.ok) {
      const domain = body?.data?.find((d) => from?.includes(`@${d.name}`))
      checks.push(
        domain && domain.status !== 'verified'
          ? { ...head, status: 'fail', detail: `The key works, but ${domain.name} is not verified in Resend (${domain.status}).`, fix: 'Finish the DNS records shown in Resend → Domains.' }
          : { ...head, status: 'ok', detail: 'Resend accepts the key.' },
      )
    } else if (body?.name === 'restricted_api_key') {
      // A send-only key can't list domains; this answer means the key is valid.
      checks.push({ ...head, status: 'ok', detail: 'Resend accepts the key (send-only). No email was sent for this test.' })
    } else if (res.status === 429 || res.status >= 500) {
      checks.push({ ...head, status: 'warn', detail: `Resend is busy (${res.status}).`, fix: 'Try again in a minute.' })
    } else checks.push({ ...head, status: 'fail', detail: 'Resend refused the key.', fix })
  }
  checks.push(
    from && /@macdiskcleaner\.com>?$/.test(from.trim())
      ? { id: 'email-from', group, label: 'Sender address', status: 'ok', detail: 'Emails come from macdiskcleaner.com.' }
      : { id: 'email-from', group, label: 'Sender address', status: 'fail', detail: 'RESEND_FROM_EMAIL is missing or is not a macdiskcleaner.com address.', fix: `Set RESEND_FROM_EMAIL, for example MacDiskCleaner <license@macdiskcleaner.com>, ${REDEPLOY}.` },
    process.env.CONTACT_NOTIFICATION_EMAIL
      ? { id: 'email-notify', group, label: 'Alerts to you', status: 'ok', detail: 'An inbox for new messages and sales is set.' }
      : { id: 'email-notify', group, label: 'Alerts to you', status: 'warn', detail: 'You get no email about new messages or sales.', fix: `Set CONTACT_NOTIFICATION_EMAIL, ${REDEPLOY}.` },
  )
  return checks
}

/** One part failing (a timeout, say) must not hide the results of the others. */
async function guard(id: string, group: string, label: string, run: () => Promise<Check[]>): Promise<Check[]> {
  try {
    return await run()
  } catch (error) {
    const slow = error instanceof Error && error.name === 'TimeoutError'
    return [{ id, group, label, status: 'fail', detail: slow ? 'No answer in time.' : 'The connection failed.', fix: 'Run the test again. If it stays like this, the service may be down.' }]
  }
}

export async function runHealthChecks(): Promise<Check[]> {
  const parts = await Promise.all([
    guard('database', 'Website', 'Website → database', database),
    guard('signing-key', 'Licenses', 'License signing key', async () => [signingKey()]),
    guard('payments', 'Payments', 'Dodo Payments', payments),
    guard('email', 'Email', 'Email service (Resend)', email),
  ])
  return parts.flat()
}
