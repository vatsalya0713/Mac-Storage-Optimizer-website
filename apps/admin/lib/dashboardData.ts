import { supabaseAdmin } from '@/lib/supabase'
import { revenueForKey } from '@/lib/pricing'
import { MAX_MOVES } from '@/lib/licensePolicy'

// Everything the dashboard shows, for one time range (7, 30 or 90 days) and
// the range before it (for the "vs previous period" changes). Each source is
// loaded on its own and a missing table or failed query only empties that
// part, so one problem never takes the whole dashboard down.

export const RANGES = [7, 30, 90] as const
export type Range = (typeof RANGES)[number]

const DAY_MS = 86_400_000
const PAGE = 1000 // PostgREST returns at most 1000 rows per request

export type Delta = { now: number; prev: number }
export type DayRow = { day: string; downloads: number; installs: number; sales: number; revenue: number }
export type DashboardData = {
  range: Range
  generatedAt: string
  revenue: Delta
  sales: Delta
  downloads: Delta
  installs: Delta
  activeUsers: number
  activeProUsers: number
  proMacs: number
  lifetime: { revenue: number; sales: number; keys: number }
  daily: DayRow[]
  funnel: { downloads: number; installs: number; active: number; pro: number }
  plans: { pro: { count: number; revenue: number }; family: { count: number; revenue: number }; manual: number }
  recentSales: { id: string; key: string; email: string | null; family: boolean; macs: number; amount: number; manual: boolean; created_at: string }[]
  messages: { unread: number; latest: { id: string; name: string; email: string; message: string; created_at: string; is_read: boolean }[] }
  countries: { name: string; count: number }[]
  versions: { value: string; installs: number }[]
  latestVersion: string | null
  stuckKeys: { id: string; key: string; email: string | null; used: number; seats: number }[]
  webhook: { created_at: string; event_type: string } | null
}

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })
function countryName(code: string | null | undefined) {
  if (!code || !/^[A-Z]{2}$/.test(code)) return 'Unknown'
  try {
    return regionNames.of(code) ?? code
  } catch {
    return code
  }
}

// Reads every row a query matches, 1000 at a time (up to 50,000).
async function fetchAll<T>(build: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>): Promise<T[]> {
  const rows: T[] = []
  for (let page = 0; page < 50; page++) {
    const { data, error } = await build(page * PAGE, page * PAGE + PAGE - 1)
    if (error || !data) break
    rows.push(...data)
    if (data.length < PAGE) break
  }
  return rows
}

async function safe<T>(fallback: T, load: () => Promise<T>): Promise<T> {
  try {
    return await load()
  } catch (error) {
    console.error('dashboard source failed:', error instanceof Error ? error.message : error)
    return fallback
  }
}

async function count(table: string, apply?: (q: any) => any): Promise<number> {
  let q: any = supabaseAdmin.from(table).select('*', { count: 'exact', head: true })
  if (apply) q = apply(q)
  const { count: n, error } = await q
  if (error) throw error
  return n ?? 0
}

export async function loadDashboard(range: Range): Promise<DashboardData> {
  const now = Date.now()
  const todayUTC = now - (now % DAY_MS)
  const start = new Date(todayUTC - (range - 1) * DAY_MS)
  const prevStart = new Date(start.getTime() - range * DAY_MS)
  const startIso = start.toISOString()
  const prevIso = prevStart.toISOString()
  const days = Array.from({ length: range }, (_, i) => new Date(start.getTime() + i * DAY_MS).toISOString().slice(0, 10))

  const [keys, downloadRows, installRows, activeUsers, activeProUsers, proMacs, activations, unread, latestMessages, versions, latestVersion, webhook] =
    await Promise.all([
      safe([] as any[], () => fetchAll<any>((a, b) => supabaseAdmin.from('license_keys').select('*').order('created_at', { ascending: false }).range(a, b))),
      safe([] as { created_at: string; country: string | null }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('download_logs').select('created_at, country').gte('created_at', prevIso).range(a, b))
      ),
      safe([] as { first_seen: string }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('app_installs').select('first_seen').gte('first_seen', prevIso).range(a, b))
      ),
      safe(0, () => count('app_installs', (q) => q.gte('last_seen', startIso))),
      safe(0, () => count('app_installs', (q) => q.gte('last_seen', startIso).eq('tier', 'pro'))),
      safe(0, () => count('activations', (q) => q.eq('is_active', true))),
      safe([] as { license_key: string; machine_id: string; is_active: boolean }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('activations').select('license_key, machine_id, is_active').range(a, b))
      ),
      safe(0, () => count('contact_submissions', (q) => q.eq('is_read', false))),
      safe([] as any[], async () => {
        const { data, error } = await supabaseAdmin
          .from('contact_submissions')
          .select('id, name, email, message, created_at, is_read')
          .order('created_at', { ascending: false })
          .limit(4)
        if (error) throw error
        return data ?? []
      }),
      safe([] as { value: string; installs: number }[], async () => {
        const { data, error } = await supabaseAdmin.rpc('app_usage_breakdown', { p_column: 'version', p_days: range })
        if (error) throw error
        return (data ?? []).map((r: { value: string; installs: number | string }) => ({ value: r.value, installs: Number(r.installs) })).slice(0, 6)
      }),
      safe(null as string | null, async () => {
        const { data, error } = await supabaseAdmin.from('app_releases').select('version').eq('is_current', true).limit(1).maybeSingle()
        if (error) throw error
        return data?.version ?? null
      }),
      safe(null as { created_at: string; event_type: string } | null, async () => {
        const { data, error } = await supabaseAdmin.from('webhook_events').select('created_at, event_type').order('created_at', { ascending: false }).limit(1).maybeSingle()
        if (error) throw error
        return data
      }),
    ])

  const sold = keys.filter((k) => k.payment_provider !== 'manual_admin')
  const inRange = (iso: string) => iso >= startIso
  const inPrev = (iso: string) => iso >= prevIso && iso < startIso

  const sum = (rows: any[]) => rows.reduce((acc, k) => acc + revenueForKey(k), 0)
  const revenue = { now: sum(sold.filter((k) => inRange(k.created_at))), prev: sum(sold.filter((k) => inPrev(k.created_at))) }
  const sales = { now: sold.filter((k) => inRange(k.created_at) && !k.is_revoked).length, prev: sold.filter((k) => inPrev(k.created_at) && !k.is_revoked).length }
  const downloads = { now: downloadRows.filter((d) => inRange(d.created_at)).length, prev: downloadRows.filter((d) => inPrev(d.created_at)).length }
  const installs = { now: installRows.filter((r) => inRange(r.first_seen)).length, prev: installRows.filter((r) => inPrev(r.first_seen)).length }

  const daily: DayRow[] = days.map((day) => ({ day, downloads: 0, installs: 0, sales: 0, revenue: 0 }))
  const byDay = new Map(daily.map((d) => [d.day, d]))
  for (const d of downloadRows) {
    const row = byDay.get(d.created_at.slice(0, 10))
    if (row) row.downloads += 1
  }
  for (const r of installRows) {
    const row = byDay.get(r.first_seen.slice(0, 10))
    if (row) row.installs += 1
  }
  for (const k of sold) {
    const row = byDay.get(String(k.created_at).slice(0, 10))
    if (!row) continue
    if (!k.is_revoked) row.sales += 1
    row.revenue += revenueForKey(k)
  }

  const isFamily = (k: any) => (k.max_activations ?? 1) > 1
  const paid = sold.filter((k) => !k.is_revoked)
  const plans = {
    pro: { count: paid.filter((k) => !isFamily(k)).length, revenue: sum(paid.filter((k) => !isFamily(k))) },
    family: { count: paid.filter(isFamily).length, revenue: sum(paid.filter(isFamily)) },
    manual: keys.filter((k) => k.payment_provider === 'manual_admin' && !k.is_revoked).length,
  }

  // Keys whose customer can no longer move to a new Mac on their own: every
  // seat is taken and the move allowance is used up. They will be told to
  // contact support, so they are worth a look before they write.
  const machinesByKey = new Map<string, { all: Set<string>; active: number }>()
  for (const a of activations) {
    const m = machinesByKey.get(a.license_key) ?? { all: new Set<string>(), active: 0 }
    m.all.add(a.machine_id)
    if (a.is_active) m.active += 1
    machinesByKey.set(a.license_key, m)
  }
  const stuckKeys = keys
    .filter((k) => !k.is_revoked)
    .map((k) => {
      const m = machinesByKey.get(k.key)
      const seats = k.max_activations ?? 1
      return { id: k.id, key: k.key, email: k.customer_email ?? null, used: m?.all.size ?? 0, seats, active: m?.active ?? 0 }
    })
    .filter((k) => k.active >= k.seats && k.used >= k.seats + MAX_MOVES)
    .slice(0, 5)
    .map(({ active: _active, ...rest }) => rest)

  const countryCounts = new Map<string, number>()
  for (const d of downloadRows) {
    if (!inRange(d.created_at)) continue
    const name = countryName(d.country)
    countryCounts.set(name, (countryCounts.get(name) ?? 0) + 1)
  }
  const countries = [...countryCounts.entries()].map(([name, n]) => ({ name, count: n })).sort((a, b) => b.count - a.count).slice(0, 6)

  return {
    range,
    generatedAt: new Date().toISOString(),
    revenue,
    sales,
    downloads,
    installs,
    activeUsers,
    activeProUsers,
    proMacs,
    lifetime: { revenue: sum(sold), sales: paid.length, keys: keys.length },
    daily,
    funnel: { downloads: downloads.now, installs: installs.now, active: activeUsers, pro: activeProUsers },
    plans,
    recentSales: keys.slice(0, 6).map((k) => ({
      id: k.id,
      key: k.key,
      email: k.customer_email ?? null,
      family: isFamily(k),
      macs: k.max_activations ?? 1,
      amount: revenueForKey(k),
      manual: k.payment_provider === 'manual_admin',
      created_at: k.created_at,
    })),
    messages: { unread, latest: latestMessages },
    countries,
    versions,
    latestVersion,
    stuckKeys,
    webhook,
  }
}
