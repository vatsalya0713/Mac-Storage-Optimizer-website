import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { verifyInternalSignature } from '@/lib/internalSign'
import { rateLimit, clientIp } from '@/lib/rateLimit'

// Lets the admin panel answer a support message by email through this site's
// Resend setup. Only accepts requests signed by the admin server. The reply
// comes from the site's sender address. The customer's answer goes to
// SUPPORT_REPLY_TO, else the inbox that receives contact-form messages:
// mail sent to support@ is not forwarded to anyone's inbox yet.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/
const SUPPORT_EMAIL = 'support@macdiskcleaner.com'
const MAX_SUBJECT = 150
const MAX_MESSAGE = 6000

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export async function POST(request: NextRequest) {
  if (!rateLimit(`internal-reply:${clientIp(request)}`, 20, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  const raw = await request.text()
  if (raw.length > 8000 || !verifyInternalSignature(request.headers.get('x-mdc-ts'), request.headers.get('x-mdc-sig'), raw)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  let body: { to?: unknown; subject?: unknown; message?: unknown }
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
  const to = typeof body.to === 'string' ? body.to.trim().toLowerCase() : ''
  const subject = typeof body.subject === 'string' ? body.subject.replace(/[\r\n]+/g, ' ').trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (!EMAIL.test(to) || !subject || subject.length > MAX_SUBJECT || !message || message.length > MAX_MESSAGE) {
    return NextResponse.json({ error: 'Invalid email, subject or message' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) return NextResponse.json({ error: 'RESEND_API_KEY is not set on the website' }, { status: 500 })
  const from = process.env.RESEND_FROM_EMAIL || 'MacDiskCleaner <onboarding@resend.dev>'

  const { error } = await new Resend(apiKey).emails.send({
    from,
    to,
    replyTo: process.env.SUPPORT_REPLY_TO || process.env.CONTACT_NOTIFICATION_EMAIL || SUPPORT_EMAIL,
    subject,
    text: `${message}\n\n—\nMacDiskCleaner Support\n${SUPPORT_EMAIL}`,
    html: `<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 560px; font-size: 15px; line-height: 1.6; color: #1D1D1F;">${escapeHtml(message).replace(/\n/g, '<br/>')}<p style="margin-top: 24px; font-size: 13px; color: #6E6E73;">MacDiskCleaner Support<br/>${SUPPORT_EMAIL}</p></div>`,
  })
  if (error) return NextResponse.json({ error: `Resend rejected the reply: ${error.message}` }, { status: 502 })
  return NextResponse.json({ ok: true })
}
