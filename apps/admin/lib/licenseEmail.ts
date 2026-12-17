// Same license email the website's payment webhook sends (keep the two in
// step), so the admin panel can re-send a key or test that Resend delivers.
// Uses RESEND_API_KEY here if set; otherwise sends through the website.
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
export async function postToWebsite(path: string, payload: Record<string, unknown>) {
  const secret = viaWebsiteSecret()
  if (!secret) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not set in the admin project')
  const site = process.env.WEBSITE_URL || 'https://www.macdiskcleaner.com'
  const body = JSON.stringify(payload)
  const ts = String(Date.now())
  const sig = createHmac('sha256', secret).update(`${ts}.${body}`).digest('hex')
  const res = await fetch(`${site}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-mdc-ts': ts, 'x-mdc-sig': sig },
    body,
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })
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
  const macsText = macs > 1 ? `up to ${macs} Macs` : 'one Mac'
  const moveText = macs > 1 ? 'To free a slot for another Mac' : 'To move it to a new Mac'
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

  const text = [
    'Thanks for going Pro!',
    '',
    'Your MacDiskCleaner Pro license key:',
    licenseKey,
    '',
    'If you bought from inside the app it unlocks by itself. Otherwise: open MacDiskCleaner, click "Unlock Pro" > "Enter License Key", paste the key and press Activate.',
    '',
    `This key works on ${macsText}. ${moveText}, choose Deactivate License in the old app first (or reply to this email and we will help).`,
    '',
    `30-day refund, no questions asked: just reply. Support: ${SUPPORT_EMAIL}`,
  ].join('\n')

  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: SUPPORT_EMAIL,
    subject: test ? '[Test] Your MacDiskCleaner Pro license key' : 'Your MacDiskCleaner Pro license key',
    text,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 480px; margin: 0 auto; padding: 32px 24px;">
        <h1 style="font-size: 20px; color: #1D1D1F; margin-bottom: 8px;">Thanks for going Pro!</h1>
        <p style="font-size: 15px; color: #6E6E73; line-height: 1.6;">Your MacDiskCleaner Pro license key is below.</p>
        <div style="background: #F5F5F7; border-radius: 12px; padding: 16px 20px; margin: 20px 0; font-family: monospace; font-size: 18px; font-weight: 600; color: #007AFF; text-align: center; letter-spacing: 0.02em;">
          ${licenseKey}
        </div>
        <p style="font-size: 14px; color: #1D1D1F; line-height: 1.6;"><strong>Bought from inside the app?</strong> It unlocks by itself &mdash; nothing to paste.</p>
        <p style="font-size: 14px; color: #1D1D1F; line-height: 1.6;"><strong>Otherwise:</strong> open MacDiskCleaner, click <em>Unlock Pro</em> &rarr; <em>Enter License Key</em>, paste the key and press Activate.</p>
        <p style="font-size: 13px; color: #6E6E73; line-height: 1.6;">This key works on <strong>${macsText}</strong>. ${moveText}, choose <em>Deactivate License</em> in the old app first &mdash; or just reply to this email and we&rsquo;ll help.</p>
        <p style="font-size: 13px; color: #9A9A9E;">30-day refund, no questions asked. Support: ${SUPPORT_EMAIL}</p>
      </div>
    `,
  })

  if (error) throw new Error(`Resend rejected the license email: ${error.message}`)
}
