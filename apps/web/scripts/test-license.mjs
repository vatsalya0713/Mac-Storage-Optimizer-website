import { register } from 'node:module'
import http from 'node:http'
import assert from 'node:assert/strict'
import { generateKeyPairSync, verify } from 'node:crypto'
import { pathToFileURL, fileURLToPath } from 'node:url'

// Runs the real license routes against a fake in-memory database, never the
// real one: no .env file is read, and every value below is made up.
//   npm run test:license --workspace=web
const WEB = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '')
const hooks = `
import { existsSync } from 'node:fs'
const root = ${JSON.stringify(pathToFileURL(WEB).href)}
export async function resolve(s, c, next) {
  if (s.startsWith('@/')) return next(root + s.slice(1) + '.ts', c)
  if (s === 'next/server') return next('next/server.js', c)
  if (/^\\.\\.?\\//.test(s) && c.parentURL?.endsWith('.ts')) { const u = new URL(s + '.ts', c.parentURL); if (existsSync(u)) return next(u.href, c) }
  return next(s, c)
}`
register('data:text/javascript,' + encodeURIComponent(hooks))
// ---- fake PostgREST: only what these routes use, incl. the unique constraint and activate_license from schema.sql
let keys, acts, fail = null, seq = 0
const filt = (rows, q) => rows.filter(r => [...q].every(([k, v]) => !v.startsWith('eq.') || String(r[k]) === v.slice(3)))
const srv = http.createServer(async (req, res) => {
  let b = ''; for await (const c of req) b += c
  const u = new URL(req.url, 'http://x'), t = u.pathname.split('/').pop(), body = b ? JSON.parse(b) : null
  const out = (s, o) => { res.writeHead(s, { 'content-type': 'application/json' }); res.end(o === undefined ? '' : JSON.stringify(o)) }
  if (fail && fail(req.method, t, body)) return out(503, { message: 'down', code: 'X' })
  if (t === 'activate_license') {
    const l = keys.find(k => k.key === body.p_key)
    if (!l) return out(200, { valid: false, reason: 'Invalid license key' })
    if (l.is_revoked) return out(200, { valid: false, reason: 'License has been revoked' })
    const e = acts.find(a => a.license_key === l.key && a.machine_id === body.p_machine_id)
    if (e) { e.is_active = true; return out(200, { valid: true, tier: l.tier, expiresAt: null }) }
    if (acts.filter(a => a.license_key === l.key && a.is_active).length >= l.max_activations) return out(200, { valid: false, reason: 'max_activations reached' })
    acts.push({ id: 'n' + ++seq, license_key: l.key, machine_id: body.p_machine_id, is_active: true })
    return out(200, { valid: true, tier: l.tier, expiresAt: null })
  }
  const rows = filt(t === 'license_keys' ? keys : acts, u.searchParams)
  if (req.method === 'GET') return out(200, rows)
  if (req.method === 'PATCH') {
    if (body.machine_id) for (const r of rows) if (acts.some(a => a !== r && a.license_key === r.license_key && a.machine_id === body.machine_id)) return out(409, { code: '23505', message: 'dup' })
    rows.forEach(r => Object.assign(r, body)); return out(204)
  }
  out(500, { message: 'unexpected' })
})
await new Promise(r => srv.listen(0, '127.0.0.1', r))
process.env.NEXT_PUBLIC_SUPABASE_URL = `http://127.0.0.1:${srv.address().port}`
process.env.SUPABASE_SERVICE_ROLE_KEY = 'fake'
const kp = generateKeyPairSync('ed25519')
process.env.LICENSE_SIGNING_KEY = kp.privateKey.export({ format: 'der', type: 'pkcs8' }).toString('base64')
const { NextRequest } = await import('next/server.js').then(m => m.default ?? m)
const R = {}; for (const n of ['activate', 'validate', 'deactivate']) R[n] = (await import(pathToFileURL(`${WEB}/app/api/license/${n}/route.ts`).href)).POST
let ip = 0
const call = async (n, machine_id, key = 'K') => { const r = await R[n](new NextRequest('http://x/', { method: 'POST', headers: { 'x-forwarded-for': `10.0.${ip >> 8}.${ip++ & 255}`, 'x-real-ip': `10.0.0.${ip}` }, body: JSON.stringify({ key, machine_id, machine_name: 'm' }) })); return { s: r.status, ...(await r.json()) } }
const { canonicalMachineId: h } = await import(pathToFileURL(WEB + '/lib/machineId.ts').href)
const A = '11111111-2222-3333-4444-5555AAAABBBB', B = '99999999-2222-3333-4444-5555AAAABBBB'
const setup = (max, rows, rev = false) => { fail = null; keys = [{ id: 'k', key: 'K', tier: 'pro', max_activations: max, is_revoked: rev, expires_at: null }]; acts = rows.map(([m, on = true], i) => ({ id: 'r' + i, license_key: 'K', machine_id: m, is_active: on, activated_at: 'old' })) }
const tokenOk = (r, mid) => { const [p, s] = r.token.split('.'); assert(verify(null, Buffer.from(p), kp.publicKey, Buffer.from(s, 'base64url'))); assert.equal(JSON.parse(Buffer.from(p, 'base64url')).mid, mid) }
const T = async (n, f) => { try { await f(); console.log('ok  ', n) } catch (e) { console.log('FAIL', n, e.message); process.exitCode = 1 } }
await T('ID matches the app (LicenseUpgradeTests.swift)', () => assert.equal(h(A), 'f67888222619bc72912f768b4cda3803dde8b74301e1e8a6f2780a31d218cb80'))
await T('re-enter key after update works, seat kept', async () => { setup(1, [[A]]); const r = await call('activate', h(A)); assert.equal(r.valid, true); tokenOk(r, h(A)); assert.equal(acts.length, 1); assert.equal(acts[0].machine_id, h(A)); assert.equal(acts[0].activated_at, 'old') })
await T('saved key: validate after update stays Pro', async () => { setup(1, [[A]]); const r = await call('validate', h(A)); assert.equal(r.valid, true); tokenOk(r, h(A)); assert.equal(acts[0].machine_id, h(A)) })
await T('Free Mac seats, then activate', async () => { setup(1, [[A, false]]); assert.equal((await call('activate', h(A))).valid, true); assert.equal(acts.length, 1) })
await T('freed Mac does not come back by validate', async () => { setup(1, [[A, false]]); assert.equal((await call('validate', h(A))).valid, false) })
await T('different Mac still refused', async () => { setup(1, [[A]]); assert.equal((await call('activate', h(B))).reason, 'max_activations reached'); assert.equal((await call('validate', h(B))).valid, false); assert.equal(acts[0].machine_id, A) })
await T('app 1.1.2 still works before and after the move', async () => { setup(1, [[A]]); assert.equal((await call('validate', A)).valid, true); assert.equal((await call('validate', A)).valid, true); assert.equal((await call('validate', h(A))).valid, true); assert.equal((await call('activate', A)).valid, true); assert.equal(acts.length, 1) })
await T('Family double row: old one frees its seat', async () => { setup(5, [[A], [h(A)], [B]]); assert.equal((await call('validate', h(A))).valid, true); assert.deepEqual(acts.map(a => a.is_active), [false, true, true]) })
await T('move limit counts one Mac once', async () => { setup(1, [[A, false], [h(A), false], [B, false]]); assert.equal((await call('activate', h('77777777-2222-3333-4444-5555AAAABBBB'))).valid, true); assert.match((await call('activate', h('88888888-2222-3333-4444-5555AAAABBBB'))).reason, /moved to a new Mac twice/) })
await T('deactivate frees the old row', async () => { setup(1, [[A]]); assert.equal((await call('deactivate', h(A))).deactivated, true); assert.equal(acts[0].is_active, false); assert.equal((await call('activate', h(B))).valid, true) })
await T('revoked key stays revoked', async () => { setup(1, [[A]], true); assert.equal((await call('validate', h(A))).valid, false); assert.equal((await call('activate', h(A))).valid, false) })
await T('new customers unchanged', async () => { setup(1, []); assert.equal((await call('activate', h(A))).valid, true); assert.equal((await call('validate', h(A))).valid, true); assert.equal((await call('activate', h(A), 'NOPE')).reason, 'Invalid license key') })
await T('two requests at once', async () => { setup(1, [[A]]); const r = await Promise.all([call('validate', h(A)), call('activate', h(A)), call('validate', h(A))]); assert(r.every(x => x.valid)); assert.equal(acts.length, 1); assert.equal(acts[0].is_active, true) })
await T('database failure is 500, never "invalid"', async () => { for (const n of ['activate', 'validate', 'deactivate']) for (const f of [(m, t) => t === 'activations', (m, t, b) => m === 'PATCH' && b.machine_id]) { setup(1, [[A]]); fail = f; const r = await call(n, h(A)); assert.equal(r.s, 500); assert.equal(r.valid, undefined) } })
srv.close(); srv.closeAllConnections()
