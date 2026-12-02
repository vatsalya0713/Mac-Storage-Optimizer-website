import { NextRequest, NextResponse } from 'next/server'
import { timingSafeEqual, createHash, randomUUID } from 'node:crypto'
import { rateLimit, clientIp } from '@/lib/rateLimit'
import { SESSION_COOKIE, SESSION_TTL_SECONDS, createSessionCookieValue, sessionCookieOptions } from '@/lib/session'
import { totpSecret, verifyTotp } from '@/lib/totp'
import { supabaseAdmin } from '@/lib/supabase'

// Distributed lockout: failures are counted from login_attempts in the
// database, so it holds across every Vercel instance (the in-memory limiter
// below only covers one warm instance).
const LOCKOUT_WINDOW_MS = 15 * 60_000
const LOCKOUT_MAX_FAILURES = 8

type Reason = 'ok' | 'wrong_password' | 'wrong_code' | 'locked_out'

// Best-effort only — logging an attempt must never affect whether login
// succeeds or fails. Awaited (with a short timeout) rather than
// fire-and-forget, since a serverless function can freeze the instant it
// returns a response, before a background write actually completes.
async function logAttempt(ip: string, reason: Reason) {
  const success = reason === 'ok'
  const insert = (async () => {
    let { error } = await supabaseAdmin.from('login_attempts').insert([{ ip, success, reason }])
    // `reason` column comes from the admin-hardening migration.
    if (error && /reason/.test(error.message)) ({ error } = await supabaseAdmin.from('login_attempts').insert([{ ip, success }]))
    if (error) console.error('login_attempts insert failed (non-fatal):', error.message)
  })().catch((error: unknown) => console.error('login_attempts insert failed (non-fatal):', error instanceof Error ? error.message : error))
  await Promise.race([insert, new Promise((resolve) => setTimeout(resolve, 800))])
}

async function recentFailures(ip: string): Promise<number> {
  const { count, error } = await supabaseAdmin
    .from('login_attempts')
    .select('*', { count: 'exact', head: true })
    .eq('ip', ip)
    .eq('success', false)
    .gte('created_at', new Date(Date.now() - LOCKOUT_WINDOW_MS).toISOString())
  // Can't count (table missing / DB hiccup): don't lock anyone out over it.
  return error ? 0 : count ?? 0
}

// Hash both sides to a fixed-length digest before comparing — avoids
// leaking the real password's length via how long the comparison takes,
// and avoids passing timingSafeEqual two buffers of different lengths
// (which throws rather than safely returning false).
function safeEqual(a: string, b: string) {
  const hashA = createHash('sha256').update(a).digest()
  const hashB = createHash('sha256').update(b).digest()
  return timingSafeEqual(hashA, hashB)
}

async function createSession(ip: string, userAgent: string | null) {
  const expiresAt = new Date(Date.now() + SESSION_TTL_SECONDS * 1000)
  const { data, error } = await supabaseAdmin
    .from('admin_sessions')
    .insert([{ expires_at: expiresAt.toISOString(), ip, user_agent: userAgent?.slice(0, 300) ?? null }])
    .select('id')
    .single()
  if (error) console.error('admin_sessions insert failed — run supabase/migrations/2026-12-admin-hardening.sql:', error.message)
  // Without the table the signed cookie alone still expires on time; it just
  // can't be revoked individually until the migration runs.
  return { sid: data?.id ?? randomUUID(), exp: Math.floor(expiresAt.getTime() / 1000) }
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request)

  // 10 attempts/minute per IP on this instance — cheap first line of defence.
  if (!rateLimit(`login:${ip}`, 10, 60_000)) {
    return NextResponse.json({ error: 'Too many attempts, try again shortly' }, { status: 429 })
  }

  const expected = process.env.ADMIN_PASSWORD
  if (!expected) {
    return NextResponse.json({ error: 'ADMIN_PASSWORD is not configured on the server' }, { status: 500 })
  }

  if ((await recentFailures(ip)) >= LOCKOUT_MAX_FAILURES) {
    await logAttempt(ip, 'locked_out')
    return NextResponse.json({ error: 'Too many failed attempts — locked for 15 minutes' }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const password = typeof body?.password === 'string' ? body.password : ''
  const code = typeof body?.code === 'string' ? body.code : ''
  const secret = totpSecret()

  // With 2FA on, never say which factor was wrong — that would confirm a
  // correct password to an attacker.
  const genericError = secret ? 'Incorrect password or code' : 'Incorrect password'

  if (!password || !safeEqual(password, expected)) {
    await logAttempt(ip, 'wrong_password')
    return NextResponse.json({ error: genericError }, { status: 401 })
  }

  if (secret) {
    let codeOk = false
    try {
      codeOk = verifyTotp(secret, code)
    } catch (error) {
      console.error(error instanceof Error ? error.message : error)
      return NextResponse.json({ error: 'Two-factor login is misconfigured on the server' }, { status: 500 })
    }
    if (!codeOk) {
      await logAttempt(ip, 'wrong_code')
      return NextResponse.json({ error: genericError }, { status: 401 })
    }
  }

  const { sid, exp } = await createSession(ip, request.headers.get('user-agent'))
  const cookieValue = createSessionCookieValue(sid, exp)
  if (!cookieValue) {
    return NextResponse.json({ error: 'ADMIN_PASSWORD is not configured on the server' }, { status: 500 })
  }

  await logAttempt(ip, 'ok')

  const response = NextResponse.json({ success: true })
  response.cookies.set(SESSION_COOKIE, cookieValue, sessionCookieOptions)
  return response
}
