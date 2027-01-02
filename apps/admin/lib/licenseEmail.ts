// Same license email the website's payment webhook sends (keep the two in
// step), so the admin panel can re-send a key or test that Resend delivers.
// Uses RESEND_API_KEY here if set; otherwise sends through the website.
import { licenseEmail } from './licenseEmailTemplate'
import { Resend } from 'resend'
import { createHmac } from 'node:crypto'

const SUPPORT_EMAIL = 'support@macdiskcleaner.com'

function viaWebsiteSecret(): string | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return key ? createHmac('sha256', key).update('mdc-admin-mail-v1').digest('hex') : null
}

// Without its own Resend key, the admin panel asks the website to send the
// email (the website already has Resend set up). The request is signed with a
// secret derived from the Supabase service key that both projects hold.
export async function signedWebsiteRequest(path: string, payload: Record<string, unknown>, timeoutMs = 15_000): Promise<Response> {
  const secret = viaWebsiteSecret()
  if (!secret) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set in the admin project')
  const site = process.env.WEBSITE_URL || 'https://www.macdiskcleaner.com'
  const body = JSON.stringify(payload)
  const ts = String(Date.now())
  const sig = createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')
  return fetch(`${site}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-mdc-ts': ts, 'x-mdc-sig': sig },
    body,
    cache: 'no-store',
    signal: AbortSignal.timeout(timeoutMs),
  })
}

export async function postToWebsite(path: string, payload: Record<string, unknown>) {
  const res = await signedWebsiteRequest(path, payload)
  if (!res.ok) {
    const data = (await res.json().catch(() => null)) as { error?: string } | null
    throw new Error(`Website could not send the email (${res.status}): ${data?.error ?? 'unknown error'}`)
  }
}

async function sendViaWebsite(payload: { to: string; licenseKey: string; macs: number; test: boolean }) {
  await postToWebsite('/api/internal/license-email', payload)
}

// A plain support reply to a customer, sent from the site's sender address
// with replies going to the support inbox. Always goes through the website,
// so the sender and its domain setup live in one place.
export async function sendSupportReply({ to, subject, message }: { to: string; subject: string; message: string }) {
  await postToWebsite('/api/internal/support-reply', { to, subject, message })
}

export async function sendLicenseEmail({ to, licenseKey, macs = 1, test = false }: { to: string; licenseKey: string; macs?: number; test?: boolean }) {
  if (!process.env.RESEND_API_KEY) {
    await sendViaWebsite({ to, licenseKey, macs, test })
    return
  }
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    // Loud on purpose: the webhook fails, the payment provider retries, and the
    // customer can still get the key from the success page or the app.
    throw new Error('RESEND_API_KEY is not set — license email not sent')
  }

  const resend = new Resend(apiKey)

  // Falls back to Resend's shared sandbox sender until macdiskcleaner.com is
  // verified in Resend (sending from an unverified custom domain fails) —
  // set RESEND_FROM_EMAIL once the domain's DNS records are added and
  // verified, no code change needed then.
  const from = process.env.RESEND_FROM_EMAIL || 'MacDiskCleaner <onboarding@resend.dev>'

  const { subject, text, html } = licenseEmail({ licenseKey, macs, test })
  const { error } = await resend.emails.send({
    from,
    to,
    // Answers go to the inbox that is read (mail to support@ is not forwarded yet).
    replyTo: process.env.SUPPORT_REPLY_TO || process.env.CONTACT_NOTIFICATION_EMAIL || SUPPORT_EMAIL,
    subject,
    text,
    html,
  })

  if (error) throw new Error(`Resend rejected the license email: ${error.message}`)
}
