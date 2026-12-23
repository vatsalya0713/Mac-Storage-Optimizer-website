import { supabaseAdmin } from '@/lib/supabase'
import { countryName } from '@/lib/country'
import { pick, type FilterOption } from '@/lib/filters'
import { safeSearchTerm } from '@/lib/search'

// Data for the App Users page. Every "day" is a UTC day, like the
// app_install_days table the daily chart comes from, so the cards, the chart
// and the filtered list always agree with each other.

const DAY_MS = 86_400_000
const CHUNK = 1000 // PostgREST returns at most 1000 rows per request
export const INSTALLS_PAGE_SIZE = 50

export const USER_RANGES = [7, 30, 90] as const
export type UserRange = (typeof USER_RANGES)[number]

/// Start of the UTC day `ago` days before today.
export function utcDay(ago = 0): string {
  const now = Date.now()
  return new Date(now - (now % DAY_MS) - ago * DAY_MS).toISOString()
}

async function count(apply?: (q: any) => any): Promise<number> {
  let q: any = supabaseAdmin.from('app_installs').select('*', { count: 'exact', head: true })
  if (apply) q = apply(q)
  const { count: n, error } = await q
  if (error) throw error
  return n ?? 0
}

// Every matching install, 1000 at a time (up to 50,000), in a fixed order so
// no row is skipped or read twice between chunks.
async function readInstalls<T>(columns: string, dateColumn: 'first_seen' | 'last_seen', since: string): Promise<T[]> {
  const rows: T[] = []
  for (let from = 0; from < 50 * CHUNK; from += CHUNK) {
    const { data, error } = await supabaseAdmin.from('app_installs').select(columns).gte(dateColumn, since).order('install_id').range(from, from + CHUNK - 1)
    if (error) throw error
    rows.push(...((data ?? []) as T[]))
    if (!data || data.length < CHUNK) break
  }
  return rows
}

// ---- Overview ----

export type BreakdownRow = { value: string; free: number; pro: number }
type Dimension = 'country' | 'version' | 'os' | 'lang'

export async function loadUsersOverview(days: UserRange) {
  const start = utcDay(days - 1)
  const prevStart = utcDay(2 * days - 1)
  const [total, active7, active30, activeRows, newRows, dailyRes, keysRes] = await Promise.all([
    count(),
    count((q) => q.gte('last_seen', utcDay(6))),
    count((q) => q.gte('last_seen', utcDay(29))),
    readInstalls<Record<Dimension, string | null> & { tier: string }>('install_id, tier, country, version, os, lang', 'last_seen', start),
    readInstalls<{ first_seen: string }>('install_id, first_seen', 'first_seen', prevStart),
    supabaseAdmin.rpc('app_usage_daily', { p_days: days }),
    supabaseAdmin.from('license_keys').select('*', { count: 'exact', head: true }).eq('is_revoked', false),
  ])
  if (dailyRes.error) throw dailyRes.error
  if (keysRes.error) throw keysRes.error

  const newByDay = new Map<string, number>()
  for (const r of newRows) {
    const day = new Date(r.first_seen).toISOString().slice(0, 10)
    newByDay.set(day, (newByDay.get(day) ?? 0) + 1)
  }
  const daily = ((dailyRes.data ?? []) as { day: string; total: number | string; pro: number | string }[]).map((d: { day: string; total: number | string; pro: number | string }) => ({
    day: d.day,
    active: Number(d.total),
    pro: Number(d.pro),
    free: Number(d.total) - Number(d.pro),
    installs: newByDay.get(d.day) ?? 0,
  }))

  const breakdown = (column: Dimension): BreakdownRow[] => {
    const map = new Map<string, BreakdownRow>()
    for (const r of activeRows) {
      const value = r[column] || 'unknown'
      const row = map.get(value) ?? { value, free: 0, pro: 0 }
      row[r.tier === 'pro' ? 'pro' : 'free'] += 1
      map.set(value, row)
    }
    return [...map.values()].sort((a, b) => b.free + b.pro - (a.free + a.pro))
  }

  const newNow = newRows.filter((r) => Date.parse(r.first_seen) >= Date.parse(start)).length
  const today = daily[daily.length - 1]
  const yesterday = daily[daily.length - 2]
  return {
    total,
    active7,
    active30,
    active: activeRows.length,
    activePro: activeRows.filter((r) => r.tier === 'pro').length,
    installs: { now: newNow, prev: newRows.length - newNow },
    installsToday: { now: today?.installs ?? 0, prev: yesterday?.installs ?? 0 },
    activeToday: { now: today?.active ?? 0, prev: yesterday?.active ?? 0 },
    paidKeys: keysRes.count ?? 0,
    daily,
    countries: breakdown('country'),
    versions: breakdown('version'),
    oses: breakdown('os'),
    langs: breakdown('lang'),
  }
}

// ---- Installs list ----

export type Install = { install_id: string; first_seen: string; last_seen: string; version: string | null; os: string | null; lang: string | null; tier: 'free' | 'pro'; country: string | null; pings: number }

export const INSTALLED: FilterOption[] = [
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: '365', label: 'Last 12 months' },
]
export const SEEN: FilterOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: '365', label: 'Last 12 months' },
  { value: 'quiet', label: 'Not for 14+ days' },
]
export const TIER: FilterOption[] = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
]
export const SORTS = ['first_seen', 'last_seen', 'pings', 'tier', 'country', 'version', 'os', 'lang'] as const
export type SortColumn = (typeof SORTS)[number]

export type InstallFilters = { installed: string; seen: string; tier: string; country: string; version: string; os: string; lang: string }
export const FILTER_PARAMS = ['installed', 'seen', 'tier', 'country', 'version', 'os', 'lang'] as const

export function readInstallFilters(p: Record<string, string | undefined>): InstallFilters {
  const text = (v: string | undefined) => (v && /^[A-Za-z0-9._-]{1,24}$/.test(v) ? v : '')
  return {
    installed: pick(p.installed, INSTALLED),
    seen: pick(p.seen, SEEN),
    tier: pick(p.tier, TIER),
    country: text(p.country),
    version: text(p.version),
    os: text(p.os),
    lang: text(p.lang),
  }
}

export function readInstallSort(p: Record<string, string | undefined>): { column: SortColumn; ascending: boolean } {
  const column = (SORTS as readonly string[]).includes(p.sort ?? '') ? (p.sort as SortColumn) : 'first_seen'
  return { column, ascending: p.dir === 'asc' }
}

function applyFilters(query: any, f: Partial<InstallFilters>): any {
  let q = query
  if (f.installed === 'today') q = q.gte('first_seen', utcDay())
  else if (f.installed === 'yesterday') q = q.gte('first_seen', utcDay(1)).lt('first_seen', utcDay())
  else if (f.installed) q = q.gte('first_seen', utcDay(Number(f.installed) - 1))
  if (f.seen === 'today') q = q.gte('last_seen', utcDay())
  else if (f.seen === 'quiet') q = q.lt('last_seen', utcDay(14))
  else if (f.seen) q = q.gte('last_seen', utcDay(Number(f.seen) - 1))
  if (f.tier) q = q.eq('tier', f.tier)
  for (const column of ['country', 'version', 'os', 'lang'] as const) {
    if (f[column] === 'unknown') q = q.is(column, null)
    else if (f[column]) q = q.eq(column, f[column])
  }
  return q
}

/// One-click filters above the list, each with its live count.
export const PRESETS: { label: string; filters: Partial<InstallFilters> }[] = [
  { label: 'All', filters: {} },
  { label: 'Installed today', filters: { installed: 'today' } },
  { label: 'Installed yesterday', filters: { installed: 'yesterday' } },
  { label: 'Active today', filters: { seen: 'today' } },
  { label: 'Pro', filters: { tier: 'pro' } },
  { label: 'Free', filters: { tier: 'free' } },
  { label: 'Quiet 14+ days', filters: { seen: 'quiet' } },
]

export async function loadInstalls(f: InstallFilters, sort: { column: SortColumn; ascending: boolean }, page: number, q?: string) {
  const choices = async (column: Dimension): Promise<FilterOption[]> => {
    const { data, error } = await supabaseAdmin.rpc('app_usage_breakdown', { p_column: column, p_days: 3650 })
    if (error) throw error
    return (data ?? []).map((r: { value: string; installs: number | string }) => ({
      value: r.value,
      label: `${column === 'country' ? countryName(r.value) : r.value === 'unknown' ? 'Unknown' : r.value} (${r.installs})`,
    }))
  }
  const [countries, versions, oses, langs, presetCounts] = await Promise.all([
    choices('country'),
    choices('version'),
    choices('os'),
    choices('lang'),
    Promise.all(PRESETS.map((p) => count((query) => applyFilters(query, p.filters)))),
  ])

  let query = applyFilters(
    supabaseAdmin.from('app_installs').select('install_id, first_seen, last_seen, version, os, lang, tier, country, pings', { count: 'exact' }),
    f
  )
  const term = safeSearchTerm(q)
  if (term) {
    const parts = ['install_id', 'country', 'version', 'os', 'lang'].map((c) => `${c}.ilike.%${term}%`)
    // The table stores country codes; let people type "India" too.
    const codes = countries.map((c) => c.value).filter((code) => /^[A-Z]{2}$/.test(code) && countryName(code).toLowerCase().includes(term.toLowerCase()))
    if (codes.length) parts.push(`country.in.(${codes.join(',')})`)
    query = query.or(parts.join(','))
  }
  query = query.order(sort.column, { ascending: sort.ascending, nullsFirst: false }).order('install_id')
  const from = (page - 1) * INSTALLS_PAGE_SIZE
  const { data, count: total, error } = await query.range(from, from + INSTALLS_PAGE_SIZE - 1)
  // PGRST103: a page past the end (an old bookmark); the page shows "No installs".
  if (error && error.code !== 'PGRST103') throw error

  return { rows: (data ?? []) as Install[], total: total ?? 0, countries, versions, oses, langs, presetCounts }
}
