import { supabaseAdmin } from '@/lib/supabase'
import { isEstimated, revenueForKey } from '@/lib/pricing'
import { MAX_MOVES } from '@/lib/licensePolicy'
import { countryName } from '@/lib/country'
import { KEY_PLAN, KEY_SOURCE, pick, type FilterOption } from '@/lib/filters'
import type { Delta } from '@/components/ui'

// Everything the dashboard shows, for one time range (today to 12 months) and
// the range before it (for the "vs previous period" changes). Each source is
// loaded on its own: a missing table or failed query only empties that part
// and is named in `failed`, so the page can say so instead of showing a
// 0 that looks real.

export const RANGES = [1, 7, 30, 90, 365] as const
export type Range = (typeof RANGES)[number]

const DAY_MS = 86_400_000
const PAGE = 1000 // PostgREST returns at most 1000 rows per request

/// Country narrows downloads and installs (a sale has no country on record);
/// plan and source narrow sales and revenue.
export type DashboardFilters = { country: string; plan: string; source: string }

export function readDashboardFilters(p: Record<string, string | undefined>): DashboardFilters {
  return {
    country: p.country && /^[A-Z]{2}$/.test(p.country) ? p.country : '',
    plan: pick(p.plan, KEY_PLAN),
    source: pick(p.source, KEY_SOURCE.filter((o) => o.value !== 'admin')),
  }
}

/// One day (YYYY-MM-DD), or one hour (YYYY-MM-DDTHH) when the range is today.
/// `active` is null when it isn't known: per hour, or for one country.
export type DayRow = { day: string; downloads: number; installs: number; active: number | null; sales: number; revenue: number }
export type DashboardData = {
  range: Range
  filters: DashboardFilters
  countryOptions: FilterOption[]
  generatedAt: string
  failed: string[]
  estimatedSales: number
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

// Reads every row a query matches, 1000 at a time (up to 50,000).
async function fetchAll<T>(build: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>): Promise<T[]> {
  const rows: T[] = []
  for (let page = 0; page < 50; page++) {
    const { data, error } = await build(page * PAGE, page * PAGE + PAGE - 1)
    if (error) throw error
    rows.push(...(data ?? []))
    if (!data || data.length < PAGE) break
  }
  return rows
}

async function count(table: string, apply?: (q: any) => any): Promise<number> {
  let q: any = supabaseAdmin.from(table).select('*', { count: 'exact', head: true })
  if (apply) q = apply(q)
  const { count: n, error } = await q
  if (error) throw error
  return n ?? 0
}

export async function loadDashboard(range: Range, filters: DashboardFilters): Promise<DashboardData> {
  const now = Date.now()
  const todayUTC = now - (now % DAY_MS)
  const start = new Date(todayUTC - (range - 1) * DAY_MS)
  const prevStart = new Date(start.getTime() - range * DAY_MS)
  const startIso = start.toISOString()
  const prevIso = prevStart.toISOString()
  // Today is shown hour by hour, everything longer day by day.
  const hourly = range === 1
  const keyLength = hourly ? 13 : 10
  const days = hourly
    ? Array.from({ length: Math.floor((now - todayUTC) / 3_600_000) + 1 }, (_, i) => new Date(todayUTC + i * 3_600_000).toISOString().slice(0, 13))
    : Array.from({ length: range }, (_, i) => new Date(start.getTime() + i * DAY_MS).toISOString().slice(0, 10))
  // Today so far is compared with yesterday up to the same time.
  const prevEndIso = hourly ? new Date(now - DAY_MS).toISOString() : startIso

  const failed: string[] = []
  async function safe<T>(name: string, fallback: T, load: () => Promise<T>): Promise<T> {
    try {
      return await load()
    } catch (error) {
      console.error(`dashboard: ${name} failed:`, (error as Error)?.message ?? error)
      if (!failed.includes(name)) failed.push(name)
      return fallback
    }
  }

  const [keys, allDownloads, allInstalls, allActive, proMacs, activations, unread, latestMessages, latestVersion, webhook, usageDaily] =
    await Promise.all([
      safe('license keys', [] as any[], () => fetchAll<any>((a, b) => supabaseAdmin.from('license_keys').select('*').order('created_at', { ascending: false }).order('id').range(a, b))),
      safe('downloads', [] as { created_at: string; country: string | null }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('download_logs').select('created_at, country').gte('created_at', prevIso).order('id').range(a, b))
      ),
      safe('installs', [] as { first_seen: string; country: string | null }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('app_installs').select('first_seen, country').gte('first_seen', prevIso).order('install_id').range(a, b))
      ),
      safe('active users', [] as { tier: string; version: string | null; country: string | null }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('app_installs').select('tier, version, country').gte('last_seen', startIso).order('install_id').range(a, b))
      ),
      safe('activations', 0, () => count('activations', (q) => q.eq('is_active', true))),
      safe('activations', [] as { license_key: string; machine_id: string; is_active: boolean }[], () =>
        fetchAll((a, b) => supabaseAdmin.from('activations').select('license_key, machine_id, is_active').order('id').range(a, b))
      ),
      safe('support messages', 0, () => count('contact_submissions', (q) => q.eq('is_read', false))),
      safe('support messages', [] as any[], async () => {
        const { data, error } = await supabaseAdmin
          .from('contact_submissions')
          .select('id, name, email, message, created_at, is_read')
          .order('created_at', { ascending: false })
          .limit(4)
        if (error) throw error
        return data ?? []
      }),
      safe('app releases', null as string | null, async () => {
        const { data, error } = await supabaseAdmin.from('app_releases').select('version').eq('is_current', true).limit(1).maybeSingle()
        if (error) throw error
        return data?.version ?? null
      }),
      safe('payment webhooks', null as { created_at: string; event_type: string } | null, async () => {
        const { data, error } = await supabaseAdmin.from('webhook_events').select('created_at, event_type').order('created_at', { ascending: false }).limit(1).maybeSingle()
        if (error) throw error
        return data
      }),
      safe('active users', [] as { day: string; total: number | string }[], async () => {
        if (hourly || filters.country) return []
        const { data, error } = await supabaseAdmin.rpc('app_usage_daily', { p_days: range })
        if (error) throw error
        return data ?? []
      }),
    ])

  const isFamily = (k: any) => (k.max_activations ?? 1) > 1
  const everySale = keys.filter((k) => k.payment_provider !== 'manual_admin')
  const sold = everySale.filter(
    (k) =>
      (!filters.plan || (filters.plan === 'family') === isFamily(k)) &&
      (!filters.source || (filters.source === 'app') === Boolean(k.claim_machine_id))
  )

  // Choices for the country filter: every country seen in the two periods.
  const seenCountries = new Map<string, number>()
  for (const row of [...allDownloads, ...allInstalls, ...allActive]) {
    if (row.country) seenCountries.set(row.country, (seenCountries.get(row.country) ?? 0) + 1)
  }
  if (filters.country && !seenCountries.has(filters.country)) seenCountries.set(filters.country, 0)
  const countryOptions = [...seenCountries].sort((a, b) => b[1] - a[1]).map(([code]) => ({ value: code, label: countryName(code) }))
  const activeRows = filters.country ? allActive.filter((r) => r.country === filters.country) : allActive
  const activeUsers = activeRows.length
  const activeProUsers = activeRows.filter((r) => r.tier === 'pro').length
  const versionCounts = new Map<string, number>()
  for (const r of activeRows) versionCounts.set(r.version ?? '', (versionCounts.get(r.version ?? '') ?? 0) + 1)
  const versions = [...versionCounts].map(([value, installs]) => ({ value, installs })).sort((a, b) => b.installs - a.installs).slice(0, 6)
  const downloadRows = filters.country ? allDownloads.filter((d) => d.country === filters.country) : allDownloads
  const installRows = filters.country ? allInstalls.filter((r) => r.country === filters.country) : allInstalls

  // Supabase writes +00:00 with microseconds and toISOString() writes Z, so
  // compare times, not text.
  const at = (iso: string) => Date.parse(iso)
  const inRange = (iso: string) => at(iso) >= at(startIso)
  const inPrev = (iso: string) => at(iso) >= at(prevIso) && at(iso) < at(prevEndIso)

  const sum = (rows: any[]) => rows.reduce((acc, k) => acc + revenueForKey(k), 0)
  const revenue = { now: sum(sold.filter((k) => inRange(k.created_at))), prev: sum(sold.filter((k) => inPrev(k.created_at))) }
  const sales = { now: sold.filter((k) => inRange(k.created_at) && !k.is_revoked).length, prev: sold.filter((k) => inPrev(k.created_at) && !k.is_revoked).length }
  const downloads = { now: downloadRows.filter((d) => inRange(d.created_at)).length, prev: downloadRows.filter((d) => inPrev(d.created_at)).length }
  const installs = { now: installRows.filter((r) => inRange(r.first_seen)).length, prev: installRows.filter((r) => inPrev(r.first_seen)).length }

  const daily: DayRow[] = days.map((day) => ({ day, downloads: 0, installs: 0, active: null, sales: 0, revenue: 0 }))
  const byDay = new Map(daily.map((d) => [d.day, d]))
  for (const d of downloadRows) {
    const row = byDay.get(d.created_at.slice(0, keyLength))
    if (row) row.downloads += 1
  }
  for (const r of installRows) {
    const row = byDay.get(r.first_seen.slice(0, keyLength))
    if (row) row.installs += 1
  }
  for (const k of sold) {
    const row = byDay.get(String(k.created_at).slice(0, keyLength))
    if (!row) continue
    if (!k.is_revoked) row.sales += 1
    row.revenue += revenueForKey(k)
  }

  for (const u of usageDaily) {
    const row = byDay.get(u.day)
    if (row) row.active = Number(u.total)
  }

  const paid = everySale.filter((k) => !k.is_revoked)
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
    filters,
    countryOptions,
    generatedAt: new Date().toISOString(),
    failed,
    estimatedSales: sold.filter((k) => inRange(k.created_at) && isEstimated(k)).length,
    revenue,
    sales,
    downloads,
    installs,
    activeUsers,
    activeProUsers,
    proMacs,
    lifetime: { revenue: sum(everySale), sales: paid.length, keys: keys.length },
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
