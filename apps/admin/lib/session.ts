import { createHmac, timingSafeEqual } from 'node:crypto'

// Admin session cookie: `base64url({sid, exp}).base64url(HMAC-SHA256)`.
//
// - Signed, so it can't be forged or have its expiry extended.
// - Expires server-side (`exp`), not just when the browser drops the cookie.
// - The signing key is derived from ADMIN_PASSWORD (plus the optional
//   ADMIN_SESSION_SECRET), so changing the password signs everyone out.
// - `sid` points at a row in admin_sessions, which lib/dal.ts checks on every
//   page/action — that's what makes revoking a single session work.
//
// The previous cookie was sha256(password): identical for every login and
// valid forever until the password changed. Those old cookies no longer
// parse, so everyone signs in once more after this ships.

export const SESSION_COOKIE = 'admin_session'
export const SESSION_TTL_SECONDS = 24 * 60 * 60 // sign in again daily

type Claims = { sid: string; exp: number }

function signingKey(): Buffer | null {
  const password = process.env.ADMIN_PASSWORD
  if (!password) return null
  const extra = process.env.ADMIN_SESSION_SECRET ?? ''
  return createHmac('sha256', 'mdc-admin-session:v2').update(`${extra}|${password}`).digest()
}

function sign(payload: string, key: Buffer) {
  return createHmac('sha256', key).update(payload).digest('base64url')
}

export function createSessionCookieValue(sid: string, exp: number): string | null {
  const key = signingKey()
  if (!key) return null
  const payload = Buffer.from(JSON.stringify({ sid, exp } satisfies Claims)).toString('base64url')
  return `${payload}.${sign(payload, key)}`
}

/** Verified, unexpired claims — or null. No database access (safe for Proxy). */
export function readSessionCookie(value: string | undefined | null): Claims | null {
  if (!value) return null
  const key = signingKey()
  if (!key) return null

  const [payload, signature, extra] = value.split('.')
  if (!payload || !signature || extra !== undefined) return null

  const expected = Buffer.from(sign(payload, key))
  const actual = Buffer.from(signature)
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null

  try {
    const claims = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as Partial<Claims>
    if (typeof claims.sid !== 'string' || typeof claims.exp !== 'number') return null
    if (claims.exp * 1000 <= Date.now()) return null
    return { sid: claims.sid, exp: claims.exp }
  } catch {
    return null
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'strict' as const,
  path: '/',
  maxAge: SESSION_TTL_SECONDS,
}
