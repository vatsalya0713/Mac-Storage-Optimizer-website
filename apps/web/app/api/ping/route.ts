import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'
import { rateLimit, clientIp } from '@/lib/rateLimit'

// Anonymous daily "in use" ping from the desktop app (it can be turned off in
// the app's Settings). Stores an anonymous install ID, versions, language,
// Free/Pro and the country from Vercel's edge header — never the IP.
const INSTALL_ID = /^[a-f0-9]{32}$/
const VERSION = /^[0-9][0-9.]{0,19}$/
const OS = /^[0-9]{1,2}\.[0-9]{1,2}$/
const LANG = /^[A-Za-z]{2,3}([_-][A-Za-z0-9]{2,8})?$/

export async function POST(request: NextRequest) {
  if (!rateLimit(`ping:${clientIp(request)}`, 30, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const installId = typeof body?.install_id === 'string' ? body.install_id : ''
  const version = typeof body?.version === 'string' ? body.version : ''
  const os = typeof body?.os === 'string' ? body.os : ''
  const lang = typeof body?.lang === 'string' ? body.lang : ''
  const tier = body?.tier === 'pro' ? 'pro' : body?.tier === 'free' ? 'free' : ''

  if (!INSTALL_ID.test(installId) || !VERSION.test(version) || !OS.test(os) || !LANG.test(lang) || !tier) {
    return NextResponse.json({ error: 'Invalid ping' }, { status: 400 })
  }

  const country = request.headers.get('x-vercel-ip-country')
  const { error } = await supabaseAdmin.rpc('record_app_ping', {
    p_install_id: installId,
    p_version: version,
    p_os: os,
    p_lang: lang.slice(0, 12),
    p_tier: tier,
    p_country: country && /^[A-Z]{2}$/.test(country) ? country : null,
  })

  if (error) {
    // Migration not applied yet, or a transient DB error: the app just tries again tomorrow.
    console.error('record_app_ping failed:', error.message)
    return NextResponse.json({ error: 'Unavailable' }, { status: 503 })
  }
  return NextResponse.json({ ok: true })
}
