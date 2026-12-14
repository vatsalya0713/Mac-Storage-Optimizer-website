import { createHmac, timingSafeEqual } from 'node:crypto'

// Signs requests from the admin panel to this site. Both projects already
// hold the same Supabase service-role key, so the signing secret is derived
// from it — no extra environment variable to keep in sync. The derived
// secret never leaves the servers.
function secret(): string | null {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return key ? createHmac('sha256', key).update('mdc-admin-mail-v1').digest('hex') : null
}

export function verifyInternalSignature(ts: string | null, sig: string | null, body: string): boolean {
  const s = secret()
  if (!s || !ts || !sig || !/^\d{10,13}$/.test(ts) || !/^[a-f0-9]{64}$/.test(sig)) return false
  if (Math.abs(Date.now() - Number(ts)) > 5 * 60_000) return false
  const expected = createHmac('sha256', s).update(`${ts}.${body}`).digest()
  const given = Buffer.from(sig, 'hex')
  return given.length === expected.length && timingSafeEqual(given, expected)
}
