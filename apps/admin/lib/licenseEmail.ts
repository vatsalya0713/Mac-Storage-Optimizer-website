// Same license email the website's payment webhook sends (keep the two in
// step), so the admin panel can re-send a key or test that Resend delivers.
// Needs RESEND_API_KEY and RESEND_FROM_EMAIL in the admin project too.
import { Resend } from 'resend'

const SUPPORT_EMAIL = 'support@macdiskcleaner.com'

export async function sendLicenseEmail({ to, licenseKey, macs = 1, test = false }: { to: string; licenseKey: string; macs?: number; test?: boolean }) {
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
