import { NextRequest, NextResponse } from 'next/server'
import { sendLicenseEmail } from '@/lib/license'
import { verifyInternalSignature } from '@/lib/internalSign'
import { supabaseAdmin } from '@/lib/supabase'
import { rateLimit, clientIp } from '@/lib/rateLimit'

// Lets the admin panel send (or re-send) a license email through this
// site's Resend setup. Only accepts requests signed by the admin server.
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/
const KEY = /^MSO-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/
const TEST_KEY = 'MSO-TEST-TEST-TEST'

export async function POST(request: NextRequest) {
  if (!rateLimit(`internal-mail:${clientIp(request)}`, 20, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  const raw = await request.text()
  if (raw.length > 2000 || !verifyInternalSignature(request.headers.get('x-mdc-ts'), request.headers.get('x-mdc-sig'), raw)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  let body: { to?: unknown; licenseKey?: unknown; macs?: unknown; test?: unknown }
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 })
  }
  const to = typeof body.to === 'string' ? body.to.trim().toLowerCase() : ''
  const licenseKey = typeof body.licenseKey === 'string' ? body.licenseKey : ''
  const test = body.test === true
  if (!EMAIL.test(to) || !(test ? licenseKey === TEST_KEY : KEY.test(licenseKey))) {
    return NextResponse.json({ error: 'Invalid email or key' }, { status: 400 })
  }

  let macs = 1
  if (!test) {
    // Only real, non-revoked keys can be emailed.
    const { data, error } = await supabaseAdmin.from('license_keys').select('max_activations, is_revoked').eq('key', licenseKey).maybeSingle()
    if (error || !data) return NextResponse.json({ error: 'Key not found' }, { status: 404 })
    if (data.is_revoked) return NextResponse.json({ error: 'Key is revoked' }, { status: 409 })
    macs = data.max_activations ?? 1
  }

  try {
    await sendLicenseEmail({ to, licenseKey, macs, test })
  } catch (e) {
    return NextResponse.json({ error: (e as Error).message }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
