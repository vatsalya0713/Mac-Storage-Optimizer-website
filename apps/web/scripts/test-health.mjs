import { register } from 'node:module'
import assert from 'node:assert/strict'
import { createHmac, generateKeyPairSync, createPublicKey } from 'node:crypto'
import { pathToFileURL, fileURLToPath } from 'node:url'

// Runs the real /api/internal/health route against made-up services: fetch is
// replaced, no .env file is read and nothing leaves this computer.
//   npm run test:health --workspace=web
const WEB = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '')
register('data:text/javascript,' + encodeURIComponent(`
import { existsSync } from 'node:fs'
const root = ${JSON.stringify(pathToFileURL(WEB).href)}
export async function resolve(s, c, next) {
  if (s.startsWith('@/')) return next(root + s.slice(1) + '.ts', c)
  if (s === 'next/server') return next('next/server.js', c)
  if (/^\\.\\.?\\//.test(s) && c.parentURL?.endsWith('.ts')) { const u = new URL(s + '.ts', c.parentURL); if (existsSync(u)) return next(u.href, c) }
  return next(s, c)
}
// The app's public key is swapped for the test key pair's.
export async function load(u, c, next) {
  const r = await next(u, c)
  if (u.endsWith('/lib/health.ts')) r.source = String(r.source).replace(/APP_PUBLIC_KEY = '[^']+'/, "APP_PUBLIC_KEY = process.env.TEST_PUBLIC_KEY")
  return r
}`))

const pair = generateKeyPairSync('ed25519')
const der = (k) => k.privateKey.export({ format: 'der', type: 'pkcs8' }).toString('base64')
const pub = (k) => createPublicKey(k.privateKey).export({ format: 'der', type: 'spki' }).subarray(-32).toString('base64')
const GOOD = {
  NEXT_PUBLIC_SUPABASE_URL: 'https://db.invalid', SUPABASE_SERVICE_ROLE_KEY: 'SECRET-service', LICENSE_SIGNING_KEY: der(pair), TEST_PUBLIC_KEY: pub(pair),
  DODO_PAYMENTS_ENVIRONMENT: 'live_mode', DODO_PAYMENTS_API_KEY: 'SECRET-dodo', DODO_PAYMENTS_WEBHOOK_KEY: 'whsec_SECRET-hook', DODO_PRODUCT_ID_PRO: 'pdt_pro', DODO_PRODUCT_ID_FAMILY: 'pdt_fam',
  DODO_PAYMENTS_RETURN_URL: 'https://www.macdiskcleaner.com/success', RESEND_API_KEY: 'SECRET-resend', RESEND_FROM_EMAIL: 'MacDiskCleaner <license@macdiskcleaner.com>', CONTACT_NOTIFICATION_EMAIL: 'SECRET-owner@example.com',
}
Object.assign(process.env, GOOD)

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } })
const HOOK = { id: 'w1', url: 'https://www.macdiskcleaner.com/api/webhook/dodo-payments', disabled: false, filter_types: null }
let world, calls
const reset = () => { world = { db: () => json([]), auth: 200, pro: 1299, fam: 2499, hooks: [HOOK], secret: GOOD.DODO_PAYMENTS_WEBHOOK_KEY, resend: () => json({ name: 'restricted_api_key' }, 401) }; calls = [] }
globalThis.fetch = async (input, init = {}) => {
  const u = new URL(typeof input === 'string' ? input : input.url ?? input), method = init.method ?? 'GET'
  calls.push(`${method} ${u.host}${u.pathname}`)
  if (u.host === 'db.invalid') return world.db(u)
  if (u.host === 'api.resend.com') return world.resend()
  assert.equal(u.host, process.env.DODO_PAYMENTS_ENVIRONMENT === 'live_mode' ? 'live.dodopayments.com' : 'test.dodopayments.com')
  if (world.auth === 'down') throw new TypeError('fetch failed')
  if (world.auth !== 200) return json({}, world.auth)
  if (u.pathname === '/products') return json({ items: [] })
  if (u.pathname === '/products/pdt_pro') return json({ price: { price: world.pro, currency: 'USD' } })
  if (u.pathname === '/products/pdt_fam') return json({ price: { price: world.fam, currency: 'USD' } })
  if (u.pathname === '/webhooks') return json({ data: world.hooks })
  if (u.pathname === '/webhooks/w1/secret') return json({ secret: world.secret })
  return json({}, 404)
}

const { NextRequest } = await import('next/server.js').then((m) => m.default ?? m)
const { POST } = await import(pathToFileURL(`${WEB}/app/api/internal/health/route.ts`).href)
let ip = 0
const send = (over = {}) => {
  const body = '{}', ts = over.ts ?? String(Date.now())
  const sig = over.sig ?? createHmac('sha256', createHmac('sha256', over.key ?? GOOD.SUPABASE_SERVICE_ROLE_KEY).update('mdc-admin-mail-v1').digest('hex')).update(`${ts}.${body}`).digest('hex')
  return POST(new NextRequest('http://x/', { method: 'POST', body, headers: { 'x-mdc-ts': ts, 'x-mdc-sig': sig, 'x-real-ip': `10.0.0.${++ip}`, 'x-forwarded-for': `10.0.0.${ip}` } }))
}
const run = async (env = {}, change = {}) => {
  reset(); Object.assign(world, change)
  for (const [k, v] of Object.entries({ ...GOOD, ...env })) v === null ? delete process.env[k] : (process.env[k] = v)
  const res = await send(); assert.equal(res.status, 200)
  const text = await res.text()
  for (const v of ['SECRET', GOOD.LICENSE_SIGNING_KEY, 'whsec_S']) assert(!text.includes(v), 'a secret value is in the answer')
  assert(calls.every((c) => c.startsWith('GET ')), 'something was written: ' + calls.join())
  const checks = JSON.parse(text).checks
  assert.equal(new Set(checks.map((c) => c.id)).size, checks.length, 'duplicate ids')
  for (const c of checks) if (c.status === 'fail') assert(c.fix, `${c.id} has no fix`)
  return Object.fromEntries(checks.map((c) => [c.id, c.status]))
}
const T = async (n, f) => { try { await f(); console.log('ok  ', n) } catch (e) { console.log('FAIL', n, e.message); process.exitCode = 1 } }

await T('everything set: all working', async () => assert.deepEqual([...new Set(Object.values(await run()))], ['ok']))
await T('unsigned, wrongly signed and old requests are refused', async () => { reset(); for (const o of [{ sig: '' }, { sig: 'a'.repeat(64) }, { key: 'other' }, { ts: String(Date.now() - 6 * 60_000) }]) assert.equal((await send(o)).status, 401); assert.equal(calls.length, 0) })
await T('Dodo values missing (the January 2027 outage)', async () => { const r = await run({ DODO_PAYMENTS_API_KEY: null, DODO_PAYMENTS_WEBHOOK_KEY: null, DODO_PRODUCT_ID_PRO: null }); assert.deepEqual([r['dodo-key'], r['webhook-secret'], r['product-pro'], r['product-family'], r['webhook-dodo']], ['fail', 'fail', 'fail', 'skip', 'skip']) })
await T('empty value counts as missing', async () => assert.equal((await run({ DODO_PAYMENTS_API_KEY: '' }))['dodo-key'], 'fail'))
await T('key from the wrong mode', async () => { const r = await run({}, { auth: 401 }); assert.equal(r['dodo-key'], 'fail'); assert.equal(r['product-pro'], 'skip') })
await T('test mode on the live site', async () => assert.equal((await run({ DODO_PAYMENTS_ENVIRONMENT: 'test_mode' }))['dodo-mode'], 'fail'))
await T('unknown product, different price', async () => { assert.equal((await run({ DODO_PRODUCT_ID_PRO: 'pdt_x' }))['product-pro'], 'fail'); assert.equal((await run({}, { fam: 1999 }))['product-family'], 'warn') })
await T('webhook: none, off, wrong secret, missing event', async () => { for (const c of [{ hooks: [] }, { hooks: [{ ...HOOK, disabled: true }] }, { secret: 'whsec_other' }, { hooks: [{ ...HOOK, filter_types: ['refund.succeeded'] }] }]) assert.equal((await run({}, c))['webhook-dodo'], 'fail'); assert.equal((await run({}, { hooks: [{ ...HOOK, filter_types: ['payment.succeeded'] }] }))['webhook-dodo'], 'warn') })
await T('localhost return address', async () => assert.equal((await run({ DODO_PAYMENTS_RETURN_URL: 'http://localhost:3000/success' }))['return-url'], 'fail'))
await T('signing key missing, damaged, not the app’s', async () => { for (const v of [null, 'abc', der(generateKeyPairSync('ed25519'))]) assert.equal((await run({ LICENSE_SIGNING_KEY: v }))['signing-key'], 'fail') })
await T('email: missing, refused, unverified domain', async () => { assert.equal((await run({ RESEND_API_KEY: null }))['resend-key'], 'fail'); assert.equal((await run({}, { resend: () => json({ name: 'validation_error' }, 400) }))['resend-key'], 'fail'); assert.equal((await run({}, { resend: () => json({ data: [{ name: 'macdiskcleaner.com', status: 'pending' }] }) }))['resend-key'], 'fail') })
await T('database down, one table missing', async () => { assert.equal((await run({}, { db: () => json({ message: 'down' }, 503) })).database, 'fail'); assert.equal((await run({}, { db: (u) => (u.pathname.endsWith('webhook_events') ? json({ message: 'x', code: 'PGRST205' }, 404) : json([])) })).database, 'fail') })
await T('Dodo down does not hide the rest', async () => { const r = await run({}, { auth: 'down' }); assert.equal(r.payments, 'fail'); assert.equal(r.database, 'ok'); assert.equal(r['resend-key'], 'ok') })
