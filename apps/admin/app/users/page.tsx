import { verifySession, isMissingRelation } from '@/lib/dal'
import { supabaseAdmin } from '@/lib/supabase'
import Link from 'next/link'
import { Users, Activity, Crown, Sparkles, Globe2, Package } from 'lucide-react'

export const dynamic = 'force-dynamic'

type Daily = { day: string; total: number; pro: number }
type Row = { value: string; installs: number }
type Install = { install_id: string; first_seen: string; last_seen: string; version: string | null; os: string | null; lang: string | null; tier: 'free' | 'pro'; country: string | null; pings: number }

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })
function countryName(code: string | null) {
  if (!code || !/^[A-Z]{2}$/.test(code)) return 'Unknown'
  try { return `${regionNames.of(code) ?? code} (${code})` } catch { return code }
}
function fmtDate(iso: string) {
  return new Date(iso).toISOString().slice(0, 16).replace('T', ' ')
}

const DAY = 24 * 60 * 60 * 1000
const RANGES = [7, 30, 90] as const
type Range = (typeof RANGES)[number]

async function countInstalls(sinceDays?: number, column?: 'last_seen' | 'first_seen', tier?: 'free' | 'pro') {
  let query = supabaseAdmin.from('app_installs').select('*', { count: 'exact', head: true })
  if (sinceDays !== undefined && column) query = query.gte(column, new Date(Date.now() - sinceDays * DAY).toISOString())
  if (tier) query = query.eq('tier', tier)
  const { count, error } = await query
  if (error) throw error
  return count ?? 0
}

async function breakdown(column: string, days: Range): Promise<Row[]> {
  const { data, error } = await supabaseAdmin.rpc('app_usage_breakdown', { p_column: column, p_days: days })
  if (error) throw error
  return (data ?? []).map((r: { value: string; installs: number | string }) => ({ value: r.value, installs: Number(r.installs) }))
}

async function loadStats(days: Range) {
  const [total, active1, active7, active30, proRange, freeRange, activeRange, newRange, dailyRes, versions, countries, langs, oses, paidKeys] =
    await Promise.all([
      countInstalls(),
      countInstalls(1, 'last_seen'),
      countInstalls(7, 'last_seen'),
      countInstalls(30, 'last_seen'),
      countInstalls(days, 'last_seen', 'pro'),
      countInstalls(days, 'last_seen', 'free'),
      countInstalls(days, 'last_seen'),
      countInstalls(days, 'first_seen'),
      supabaseAdmin.rpc('app_usage_daily', { p_days: days }),
      breakdown('version', days),
      breakdown('country', days),
      breakdown('lang', days),
      breakdown('os', days),
      supabaseAdmin.from('license_keys').select('*', { count: 'exact', head: true }).eq('is_revoked', false),
    ])
  const recentRes = await supabaseAdmin
    .from('app_installs')
    .select('install_id, first_seen, last_seen, version, os, lang, tier, country, pings')
    .gte('last_seen', new Date(Date.now() - days * DAY).toISOString())
    .order('last_seen', { ascending: false })
    .limit(500)
  if (recentRes.error) throw recentRes.error
  const recent = (recentRes.data ?? []) as Install[]
  const byCountry = new Map<string, { free: number; pro: number }>()
  for (const r of recent) {
    const key = countryName(r.country)
    const c = byCountry.get(key) ?? { free: 0, pro: 0 }
    c[r.tier === 'pro' ? 'pro' : 'free'] += 1
    byCountry.set(key, c)
  }
  const countryTiers = [...byCountry.entries()].map(([name, c]) => ({ name, ...c })).sort((a, b) => b.free + b.pro - (a.free + a.pro))
  if (dailyRes.error) throw dailyRes.error
  const daily: Daily[] = (dailyRes.data ?? []).map((d: { day: string; total: number | string; pro: number | string }) => ({
    day: d.day,
    total: Number(d.total),
    pro: Number(d.pro),
  }))
  return { total, active1, active7, active30, proRange, freeRange, activeRange, newRange, daily, versions, countries: countries.map((c) => ({ ...c, value: countryName(c.value) })), langs, oses, paidKeys: paidKeys.count ?? 0, recent, countryTiers }
}

function pct(part: number, whole: number) {
  return whole > 0 ? `${Math.round((part / whole) * 100)}%` : '—'
}

function Stat({ label, value, note, icon: Icon, tint }: { label: string; value: string; note?: string; icon: typeof Users; tint: string }) {
  return (
    <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${tint}`} />
        <p className="text-xs text-gray-500">{label}</p>
      </div>
      <p className="text-3xl font-semibold">{value}</p>
      {note && <p className="text-xs text-gray-500 mt-1">{note}</p>}
    </div>
  )
}

function Breakdown({ title, rows, total, icon: Icon }: { title: string; rows: Row[]; total: number; icon: typeof Users }) {
  return (
    <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-4 h-4 text-purple-400" />
        <p className="text-sm font-medium text-gray-300">{title}</p>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-gray-500">No data yet.</p>
      ) : (
        <div className="space-y-2">
          {rows.slice(0, 10).map((row) => (
            <div key={row.value}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-300">{row.value}</span>
                <span className="text-gray-500 tabular-nums">
                  {row.installs.toLocaleString()} · {pct(row.installs, total)}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full bg-purple-500/70" style={{ width: pct(row.installs, total) }} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await verifySession()
  const { range: rangeParam } = await searchParams
  const days: Range = (RANGES as readonly number[]).includes(Number(rangeParam)) ? (Number(rangeParam) as Range) : 30
  let stats: Awaited<ReturnType<typeof loadStats>> | null = null
  try {
    stats = await loadStats(days)
  } catch (error) {
    if (!isMissingRelation(error as { code?: string }) && !/app_installs|app_usage|function/i.test(String((error as Error)?.message ?? error))) {
      throw error
    }
  }

  if (!stats) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">App Users</h2>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 text-sm text-yellow-200">
          The usage tables don&apos;t exist yet — run <code>supabase/migrations/2026-12-app-usage.sql</code> in the
          Supabase SQL editor, then reload this page. Apps on version 1.2.0 and later start reporting from then on.
        </div>
      </div>
    )
  }

  const maxDaily = Math.max(1, ...stats.daily.map((d) => d.total))

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
       <div>
        <h2 className="text-2xl font-semibold">App Users</h2>
        <p className="text-gray-400 text-sm mt-1">
          From the app&apos;s anonymous daily ping (version 1.2.0+, users can turn it off in Settings). &quot;Active&quot;
          means the app was opened in that period. No names, emails, IPs or file data are collected.
        </p>
       </div>
        <div className="flex rounded-xl border border-white/10 overflow-hidden text-sm">
          {RANGES.map((r) => (
            <Link
              key={r}
              href={`/users?range=${r}`}
              className={`px-4 py-2 ${r === days ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
              {r} days
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat label="Active today" value={stats.active1.toLocaleString()} icon={Activity} tint="text-green-400" />
        <Stat label="Active · 7 days" value={stats.active7.toLocaleString()} icon={Activity} tint="text-green-400" />
        <Stat label="Active · 30 days" value={stats.active30.toLocaleString()} icon={Users} tint="text-blue-400" />
        <Stat label="All installs seen" value={stats.total.toLocaleString()} note={`${stats.newRange} new in the last ${days} days`} icon={Package} tint="text-gray-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Stat label={`Paid (Pro) · active ${days} days`} value={stats.proRange.toLocaleString()} note={`${pct(stats.proRange, stats.activeRange)} of active users`} icon={Crown} tint="text-yellow-400" />
        <Stat label={`Free · active ${days} days`} value={stats.freeRange.toLocaleString()} note={`${pct(stats.freeRange, stats.activeRange)} of active users`} icon={Sparkles} tint="text-purple-400" />
        <Stat label="License keys sold (not revoked)" value={stats.paidKeys.toLocaleString()} note="All time, from the License Keys table" icon={Crown} tint="text-yellow-400" />
      </div>

      <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-gray-300">Daily active users · last {days} days</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-purple-500/70" />Free</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-yellow-400/80" />Pro</span>
          </div>
        </div>
        <div className="flex items-end gap-1 h-40">
          {stats.daily.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col justify-end h-full group relative" title={`${d.day}: ${d.total} active (${d.pro} Pro)`}>
              <div className="bg-purple-500/70 rounded-t-sm" style={{ height: `${((d.total - d.pro) / maxDaily) * 100}%` }} />
              <div className="bg-yellow-400/80" style={{ height: `${(d.pro / maxDaily) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>{stats.daily[0]?.day}</span>
          <span>{stats.daily[stats.daily.length - 1]?.day}</span>
        </div>
      </div>

      <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 overflow-x-auto">
        <p className="text-sm font-medium text-gray-300 mb-4">Day by day · last {days} days</p>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b border-white/5">
              <th className="py-2 font-medium">Day</th>
              <th className="py-2 font-medium text-right">Active</th>
              <th className="py-2 font-medium text-right">Free</th>
              <th className="py-2 font-medium text-right">Pro</th>
            </tr>
          </thead>
          <tbody>
            {[...stats.daily].reverse().map((d) => (
              <tr key={d.day} className="border-b border-white/5 last:border-0">
                <td className="py-2 text-gray-300">{d.day}</td>
                <td className="py-2 text-right tabular-nums">{d.total.toLocaleString()}</td>
                <td className="py-2 text-right tabular-nums text-purple-300">{(d.total - d.pro).toLocaleString()}</td>
                <td className="py-2 text-right tabular-nums text-yellow-300">{d.pro.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Breakdown title={`App version (active ${days} days)`} rows={stats.versions} total={stats.activeRange} icon={Package} />
        <Breakdown title={`Country (active ${days} days)`} rows={stats.countries} total={stats.activeRange} icon={Globe2} />
        <Breakdown title={`App language (active ${days} days)`} rows={stats.langs} total={stats.activeRange} icon={Globe2} />
        <Breakdown title={`macOS version (active ${days} days)`} rows={stats.oses} total={stats.activeRange} icon={Package} />
      </div>

      <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 overflow-x-auto">
        <div className="flex items-center gap-2 mb-4">
          <Globe2 className="w-4 h-4 text-purple-400" />
          <p className="text-sm font-medium text-gray-300">Users by country · Free vs Pro · active {days} days</p>
        </div>
        {stats.countryTiers.length === 0 ? (
          <p className="text-sm text-gray-500">No data yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-gray-500 border-b border-white/5">
                <th className="py-2 font-medium">Country</th>
                <th className="py-2 font-medium text-right">Free</th>
                <th className="py-2 font-medium text-right">Pro</th>
                <th className="py-2 font-medium text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {stats.countryTiers.map((c) => (
                <tr key={c.name} className="border-b border-white/5 last:border-0">
                  <td className="py-2 text-gray-300">{c.name}</td>
                  <td className="py-2 text-right tabular-nums text-purple-300">{c.free.toLocaleString()}</td>
                  <td className="py-2 text-right tabular-nums text-yellow-300">{c.pro.toLocaleString()}</td>
                  <td className="py-2 text-right tabular-nums">{(c.free + c.pro).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 overflow-x-auto">
        <p className="text-sm font-medium text-gray-300 mb-1">Every install · active {days} days</p>
        <p className="text-xs text-gray-500 mb-4">
          Newest first, up to 500. The ID is the anonymous install ID (not linked to a person). Times are UTC.
        </p>
        <table className="w-full text-sm whitespace-nowrap">
          <thead>
            <tr className="text-left text-gray-500 border-b border-white/5">
              <th className="py-2 pr-4 font-medium">Install</th>
              <th className="py-2 pr-4 font-medium">Plan</th>
              <th className="py-2 pr-4 font-medium">Country</th>
              <th className="py-2 pr-4 font-medium">App</th>
              <th className="py-2 pr-4 font-medium">macOS</th>
              <th className="py-2 pr-4 font-medium">Language</th>
              <th className="py-2 pr-4 font-medium">First seen</th>
              <th className="py-2 pr-4 font-medium">Last seen</th>
              <th className="py-2 font-medium text-right">Check-ins</th>
            </tr>
          </thead>
          <tbody>
            {stats.recent.map((r) => (
              <tr key={r.install_id} className="border-b border-white/5 last:border-0">
                <td className="py-2 pr-4 font-mono text-xs text-gray-400">{r.install_id.slice(0, 8)}</td>
                <td className={`py-2 pr-4 ${r.tier === 'pro' ? 'text-yellow-300' : 'text-purple-300'}`}>{r.tier === 'pro' ? 'Pro' : 'Free'}</td>
                <td className="py-2 pr-4 text-gray-300">{countryName(r.country)}</td>
                <td className="py-2 pr-4 text-gray-300">{r.version ?? '—'}</td>
                <td className="py-2 pr-4 text-gray-300">{r.os ?? '—'}</td>
                <td className="py-2 pr-4 text-gray-300">{r.lang ?? '—'}</td>
                <td className="py-2 pr-4 text-gray-400">{fmtDate(r.first_seen)}</td>
                <td className="py-2 pr-4 text-gray-400">{fmtDate(r.last_seen)}</td>
                <td className="py-2 text-right tabular-nums">{r.pings.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
