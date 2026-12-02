import { createHmac, timingSafeEqual } from 'node:crypto'

// RFC 6238 TOTP (the 6-digit codes from Google Authenticator, 1Password,
// Authy, ...). Enabled by setting ADMIN_TOTP_SECRET (base32) — generate one
// with `node apps/admin/scripts/generate-totp-secret.mjs`. No dependency:
// it's ~30 lines of HMAC-SHA1.

const STEP_SECONDS = 30
const DIGITS = 6
const BASE32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'

export function totpSecret(): string | null {
  const raw = process.env.ADMIN_TOTP_SECRET?.replace(/[\s=-]/g, '').toUpperCase()
  return raw ? raw : null
}

export function base32Decode(input: string): Buffer {
  let bits = 0
  let value = 0
  const out: number[] = []
  for (const char of input) {
    const index = BASE32.indexOf(char)
    if (index === -1) throw new Error('ADMIN_TOTP_SECRET is not valid base32')
    value = (value << 5) | index
    bits += 5
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff)
      bits -= 8
    }
  }
  return Buffer.from(out)
}

export function hotp(key: Buffer, counter: number): string {
  const message = Buffer.alloc(8)
  message.writeBigUInt64BE(BigInt(counter))
  const digest = createHmac('sha1', key).update(message).digest()
  const offset = digest[digest.length - 1] & 0x0f
  const code = (digest.readUInt32BE(offset) & 0x7fffffff) % 10 ** DIGITS
  return code.toString().padStart(DIGITS, '0')
}

// Codes already accepted, so one can't be replayed within its validity
// window. Per server instance only — fine for a single-admin panel.
const usedSteps = new Map<number, number>()

/** Accepts the current code and one step either side (clock drift). */
export function verifyTotp(secretBase32: string, code: string, now = Date.now()): boolean {
  const cleaned = code.replace(/\s/g, '')
  if (!/^\d{6}$/.test(cleaned)) return false

  const key = base32Decode(secretBase32)
  const current = Math.floor(now / 1000 / STEP_SECONDS)

  for (const [step, expiresAt] of usedSteps) if (expiresAt < now) usedSteps.delete(step)

  for (const step of [current - 1, current, current + 1]) {
    const expected = Buffer.from(hotp(key, step))
    if (timingSafeEqual(expected, Buffer.from(cleaned)) && !usedSteps.has(step)) {
      usedSteps.set(step, now + 3 * STEP_SECONDS * 1000)
      return true
    }
  }
  return false
}
