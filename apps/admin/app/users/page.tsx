import { Suspense } from 'react'
import Link from 'next/link'
import { Activity, ArrowDown, ArrowUp, ChevronsUpDown, Crown, Globe2, Laptop, Languages, Package, Sparkles, Users } from 'lucide-react'
import { verifySession, isMissingRelation } from '@/lib/dal'
import { countryFlag, countryName } from '@/lib/country'
import { formatDateTime, formatShortDate } from '@/lib/formatDate'
import { LiveStatus, LoadProblems } from '@/components/LiveStatus'
import { FilterBar } from '@/components/FilterBar'
import { PaginatedSearch } from '@/components/PaginatedSearch'
import { DailyTable } from '@/components/DailyTable'
import { UsersChart } from '@/components/UsersChart'
import { Kpi, SectionTitle, Segments, card, num, pct } from '@/components/ui'
import {
  FILTER_PARAMS,
  INSTALLED,
  INSTALLS_PAGE_SIZE,
  PRESETS,
  SEEN,
  TIER,
  USER_RANGES,
  loadInstalls,
  loadUsersOverview,
  readInstallFilters,
  readInstallSort,
  utcDay,
  type BreakdownRow,
  type SortColumn,
  type UserRange,
} from '@/lib/usersData'

export const dynamic = 'force-dynamic'

type Params = Record<string, string | undefined>

function installsHref(params: Params) {
  const query = new URLSearchParams({ view: 'installs' })
  for (const [k, v] of Object.entries(params)) if (v && k !== 'view') query.set(k, v)
  return `/users?${query}`
}

function MissingTables() {
  return (
    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 text-sm text-yellow-200">
      The usage tables don&apos;t exist yet — run <code>supabase/migrations/2026-12-app-usage.sql</code> in the Supabase
      SQL editor, then reload this page. Apps on version 1.2.0 and later start reporting from then on.
    </div>
  )
}

/// The result of a load, or what to show instead: setup help when the usage
/// tables aren't there yet, a warning when the database didn't answer. The
/// page itself stays up, so its 30-second refresh recovers on its own.
async function loadOr<T>(load: Promise<T>): Promise<{ data: T } | { problem: React.ReactNode }> {
  try {
    return { data: await load }
  } catch (error) {
    if (isMissingRelation(error as { code?: string }) || (error as { code?: string })?.code === 'PGRST202') return { problem: <MissingTables /> }
    console.error('app users failed:', (error as Error)?.message ?? error)
    return { problem: <LoadProblems failed={['app users']} /> }
  }
}

export default async function UsersPage({ searchParams }: { searchParams: Promise<Params> }) {
  await verifySession()
  const params = await searchParams
  const installs = params.view === 'installs'
  const days = (USER_RANGES as readonly number[]).includes(Number(params.range)) ? (Number(params.range) as UserRange) : 30

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">App Users</h2>
          <p className="text-sm text-gray-500 mt-1">
            Each Mac reports in once a day while the app is running (1.2.0+, people can turn it off). Days are UTC.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <LiveStatus at={new Date().toISOString()} />
          <Segments
            items={[
              { label: 'Overview', href: '/users', active: !installs },
              { label: 'All installs', href: '/users?view=installs', active: installs },
            ]}
          />
          {!installs && <Segments items={USER_RANGES.map((r) => ({ label: `${r} days`, href: `/users?range=${r}`, active: r === days }))} />}
        </div>
      </div>
      {installs ? <Installs params={params} /> : <Overview days={days} />}
    </div>
  )
}

// ---- Overview ----

function Breakdown({ title, icon: Icon, rows, param, days, format }: { title: string; icon: typeof Users; rows: BreakdownRow[]; param: string; days: number; format?: (v: string) => string }) {
  const total = rows.reduce((a, r) => a + r.free + r.pro, 0)
  const max = Math.max(1, ...rows.map((r) => r.free + r.pro))
  const line = (r: BreakdownRow) => {
    const n = r.free + r.pro
    return (
      <Link prefetch={false} key={r.value} href={installsHref({ [param]: r.value, seen: String(days) })} title={`${r.free} Free · ${r.pro} Pro`} className="block -mx-2 px-2 py-1.5 rounded-lg hover:bg-white/[0.04]">
        <span className="flex justify-between text-sm mb-1.5">
          <span className="text-gray-300 truncate pr-3">{format ? format(r.value) : r.value === 'unknown' ? 'Unknown' : r.value}</span>
          <span className="text-gray-300 tabular-nums whitespace-nowrap">
            {num(n)} <span className="text-gray-500">· {pct(n, total)}</span>
            {r.pro > 0 && <span className="text-amber-400"> · {num(r.pro)} Pro</span>}
          </span>
        </span>
        <span className="flex h-1.5 rounded-full bg-white/5 overflow-hidden">
          <span className="h-full bg-purple-500" style={{ width: `${(r.free / max) * 100}%` }} />
          <span className="h-full bg-amber-500" style={{ width: `${(r.pro / max) * 100}%` }} />
        </span>
      </Link>
    )
  }
  return (
    <div className={`${card} p-5`}>
      <div className="flex items-center gap-2 mb-3">
        <Icon className="w-4 h-4 text-gray-500" />
        <h3 className="text-base font-semibold">{title}</h3>
      </div>
      {rows.length === 0 ? <p className="text-sm text-gray-500">No data in this period yet.</p> : rows.slice(0, 8).map(line)}
      {rows.length > 8 && (
        <details>
          <summary className="mt-2 text-xs text-purple-400 hover:text-purple-300 cursor-pointer">Show {rows.length - 8} more</summary>
          {rows.slice(8).map(line)}
        </details>
      )}
    </div>
  )
}

async function Overview({ days }: { days: UserRange }) {
  const loaded = await loadOr(loadUsersOverview(days))
  if ('problem' in loaded) return loaded.problem
  const s = loaded.data
  const range = String(days)
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Kpi label="Installed today" value={num(s.installsToday.now)} icon={Sparkles} tint="bg-blue-400/10 text-blue-400" hint={`${num(s.installsToday.prev)} yesterday`} href={installsHref({ installed: 'today' })} help="Macs that reported in for the first time today." />
        <Kpi label="Active today" value={num(s.activeToday.now)} icon={Activity} tint="bg-emerald-400/10 text-emerald-400" hint={`${num(s.activeToday.prev)} yesterday`} href={installsHref({ seen: 'today', sort: 'last_seen' })} help="Different Macs where the app was running today." />
        <Kpi label={`New installs · ${days} days`} value={num(s.installs.now)} icon={Package} tint="bg-blue-400/10 text-blue-400" delta={s.installs} href={installsHref({ installed: range })} help="First-time Macs. Older copies updating to 1.2.0+ count here too." />
        <Kpi label="All installs" value={num(s.total)} icon={Laptop} tint="bg-white/5 text-gray-400" hint="Since version 1.2.0" href={installsHref({})} help="Every Mac that ever reported in. Each Mac counts once, even after a reinstall." />
        <Kpi label={`Active · ${days} days`} value={num(s.active)} icon={Users} tint="bg-emerald-400/10 text-emerald-400" hint={`${num(s.active7)} in 7 days · ${num(s.active30)} in 30 days`} href={installsHref({ seen: range, sort: 'last_seen' })} help="Different Macs where the app was running. Each counts once." />
        <Kpi label={`Pro · active ${days} days`} value={num(s.activePro)} icon={Crown} tint="bg-amber-400/10 text-amber-400" hint={`${pct(s.activePro, s.active)} of active users`} href={installsHref({ seen: range, tier: 'pro' })} help="Active Macs with a license, free keys included." />
        <Kpi label={`Free · active ${days} days`} value={num(s.active - s.activePro)} icon={Users} tint="bg-purple-400/10 text-purple-400" hint={`${pct(s.active - s.activePro, s.active)} of active users`} href={installsHref({ seen: range, tier: 'free' })} help="Active Macs without a license: people you could still sell to." />
        <Kpi label="License keys in use" value={num(s.paidKeys)} icon={Crown} tint="bg-amber-400/10 text-amber-400" hint="All time, not revoked" href="/keys" help="Sold keys plus free keys made in admin." />
      </div>

      <div className={`${card} p-5`}>
        <SectionTitle title={`Last ${days} days`} />
        <UsersChart data={s.daily.map((d) => ({ ...d, label: formatShortDate(`${d.day}T00:00:00Z`) }))} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Breakdown title="Countries" icon={Globe2} rows={s.countries} param="country" days={days} format={(c) => `${countryFlag(c)} ${countryName(c)}`} />
        <Breakdown title="App versions" icon={Package} rows={s.versions} param="version" days={days} />
        <Breakdown title="macOS versions" icon={Laptop} rows={s.oses} param="os" days={days} />
        <Breakdown title="App languages" icon={Languages} rows={s.langs} param="lang" days={days} />
      </div>

      <DailyTable
        title="Day by day"
        rows={s.daily}
        columns={[
          { key: 'installs', label: 'New installs', kind: 'int', color: '#60a5fa' },
          { key: 'active', label: 'Active', kind: 'int', color: '#10b981', agg: 'avg' },
          { key: 'free', label: 'Free', kind: 'int', color: '#a855f7', agg: 'avg' },
          { key: 'pro', label: 'Pro', kind: 'int', color: '#f59e0b', agg: 'avg' },
        ]}
        only={[
          { key: 'installs', label: 'With installs' },
          { key: 'pro', label: 'With Pro users' },
        ]}
      />
    </>
  )
}

// ---- All installs ----

function ago(iso: string) {
  const minutes = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60_000))
  if (minutes < 60) return `${minutes}m ago`
  if (minutes < 48 * 60) return `${Math.round(minutes / 60)}h ago`
  return `${Math.round(minutes / 1440)}d ago`
}

const COLUMNS: { column: SortColumn; label: string }[] = [
  { column: 'tier', label: 'Plan' },
  { column: 'country', label: 'Country' },
  { column: 'version', label: 'App' },
  { column: 'os', label: 'macOS' },
  { column: 'lang', label: 'Language' },
  { column: 'first_seen', label: 'Installed' },
  { column: 'last_seen', label: 'Last seen' },
  { column: 'pings', label: 'Check-ins' },
]
const BIGGEST_FIRST: SortColumn[] = ['first_seen', 'last_seen', 'pings']

async function Installs({ params }: { params: Params }) {
  const filters = readInstallFilters(params)
  const sort = readInstallSort(params)
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1)
  const loaded = await loadOr(loadInstalls(filters, sort, page, params.q))
  if ('problem' in loaded) return loaded.problem
  const data = loaded.data
  const filtered = params.q || FILTER_PARAMS.some((p) => filters[p])
  const today = Date.parse(utcDay())

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p, i) => {
          const active = FILTER_PARAMS.every((f) => (p.filters[f] ?? '') === filters[f])
          return (
            <Link prefetch={false}
              key={p.label}
              href={installsHref({ ...p.filters, q: params.q, sort: params.sort, dir: params.dir })}
              aria-current={active ? 'true' : undefined}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm transition-colors ${active ? 'bg-purple-500/15 border-purple-500/50 text-white' : 'bg-white/[0.04] border-white/10 text-gray-300 hover:border-white/25'}`}
            >
              {p.label} <span className="text-xs text-gray-400 tabular-nums">{num(data.presetCounts[i])}</span>
            </Link>
          )
        })}
      </div>

      <div className={`${card} overflow-hidden`}>
        <div className="p-5 space-y-4 border-b border-white/10">
          <Suspense>
            <FilterBar
              filters={[
                { param: 'installed', label: 'Installed', options: INSTALLED, allLabel: 'Any time' },
                { param: 'seen', label: 'Last seen', options: SEEN, allLabel: 'Any time' },
                { param: 'tier', label: 'Plan', options: TIER },
                { param: 'country', label: 'Country', options: data.countries },
                { param: 'version', label: 'App', options: data.versions },
                { param: 'os', label: 'macOS', options: data.oses },
                { param: 'lang', label: 'Language', options: data.langs },
              ]}
            />
          </Suspense>
          <Suspense>
            <PaginatedSearch placeholder="Search country, version, install ID…" total={data.total} page={page} pageSize={INSTALLS_PAGE_SIZE} />
          </Suspense>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm whitespace-nowrap">
            <thead>
              <tr className="text-left text-xs text-gray-500 border-b border-white/10">
                <th className="px-5 py-3 font-medium">Install</th>
                {COLUMNS.map(({ column, label }) => {
                  const active = sort.column === column
                  const ascending = active ? !sort.ascending : !BIGGEST_FIRST.includes(column)
                  const Icon = !active ? ChevronsUpDown : sort.ascending ? ArrowUp : ArrowDown
                  return (
                    <th key={column} className={`px-4 py-3 font-medium ${column === 'pings' ? 'text-right' : ''}`} aria-sort={active ? (sort.ascending ? 'ascending' : 'descending') : 'none'}>
                      <Link prefetch={false} scroll={false} href={installsHref({ ...params, sort: column, dir: ascending ? 'asc' : 'desc', page: undefined })} className={`inline-flex items-center gap-1 hover:text-white ${active ? 'text-white' : ''}`}>
                        {label} <Icon className={`w-3 h-3 ${active ? '' : 'opacity-40'}`} />
                      </Link>
                    </th>
                  )
                })}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((r) => (
                <tr key={r.install_id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.03]">
                  <td className="px-5 py-3 font-mono text-xs text-gray-400" title={r.install_id}>
                    {r.install_id.slice(0, 8)}
                    {Date.parse(r.first_seen) >= today && <span className="ml-2 px-1.5 py-0.5 rounded-md bg-blue-500/15 text-blue-300 font-sans font-medium">New today</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium ${r.tier === 'pro' ? 'bg-amber-500/15 text-amber-300' : 'bg-purple-500/15 text-purple-300'}`}>{r.tier === 'pro' ? 'Pro' : 'Free'}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-300">{countryFlag(r.country)} {countryName(r.country)}</td>
                  <td className="px-4 py-3 text-gray-300">{r.version ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-300">{r.os ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-300">{r.lang ?? '—'}</td>
                  <td className="px-4 py-3 text-gray-400" title={`${formatDateTime(r.first_seen)} UTC`}>{formatDateTime(r.first_seen)}</td>
                  <td className="px-4 py-3 text-gray-300" title={`${formatDateTime(r.last_seen)} UTC`}>{ago(r.last_seen)}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-gray-300">{num(r.pings)}</td>
                </tr>
              ))}
              {data.rows.length === 0 && (
                <tr>
                  <td colSpan={COLUMNS.length + 1} className="px-5 py-14 text-center text-gray-500">
                    {filtered ? (
                      <>
                        No installs match these filters. <Link prefetch={false} href="/users?view=installs" className="text-purple-400 hover:text-purple-300">Show all</Link>
                      </>
                    ) : (
                      'No installs reported yet.'
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
