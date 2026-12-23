import { Suspense } from 'react'
import Link from 'next/link'
import {
  DollarSign,
  ShoppingBag,
  Download,
  Sparkles,
  Users,
  Crown,
  MonitorCheck,
  MessageCircle,
  AlertTriangle,
  CheckCircle2,
  Webhook,
  KeyRound,
  Globe2,
  Package,
} from 'lucide-react'
import { TrendChart, PlanDonut, type TrendRow } from '@/components/DashboardCharts'
import { DailyTable } from '@/components/DailyTable'
import { LiveStatus, LoadProblems } from '@/components/LiveStatus'
import { FilterBar } from '@/components/FilterBar'
import { Kpi, SectionTitle, Segments, card, pct } from '@/components/ui'
import { RANGES, type DashboardData, type Range } from '@/lib/dashboardData'
import { KEY_PLAN, KEY_SOURCE } from '@/lib/filters'
import { formatShortDate } from '@/lib/formatDate'

function usd(n: number) {
  return `$${n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

const RANGE_LABEL: Record<Range, string> = { 1: 'Today', 7: '7 days', 30: '30 days', 90: '90 days', 365: '12 months' }

function rangeHref(range: Range, f: DashboardData['filters']) {
  const query = new URLSearchParams()
  if (range !== 30) query.set('range', String(range))
  for (const [k, v] of Object.entries(f)) if (v) query.set(k, v)
  return query.size ? `/?${query}` : '/'
}

function Bars({ rows, total, color }: { rows: { name: string; value: number; note?: string }[]; total: number; color: string }) {
  if (rows.length === 0) return <p className="text-sm text-gray-500">No data in this period yet.</p>
  const max = Math.max(...rows.map((r) => r.value), 1)
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.name}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-300 truncate pr-3">
              {r.name}
              {r.note && <span className="ml-2 text-[11px] text-emerald-400">{r.note}</span>}
            </span>
            <span className="text-gray-400 tabular-nums">
              {r.value.toLocaleString('en-US')} <span className="text-gray-600">· {pct(r.value, total)}</span>
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${(r.value / max) * 100}%`, background: color }} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function DashboardView({ d }: { d: DashboardData }) {
  const trend: TrendRow[] = d.daily.map((r) => ({ ...r, label: d.range === 1 ? `${r.day.slice(11)}:00` : formatShortDate(`${r.day}T00:00:00.000Z`) }))
  const deltaLabel = d.range === 1 ? 'vs yesterday by now' : 'vs previous'
  const funnel = [
    { name: 'Downloads', value: d.funnel.downloads, color: '#60a5fa', note: '' },
    { name: 'New installs', value: d.funnel.installs, color: '#a855f7', note: `${pct(d.funnel.installs, d.funnel.downloads)} of downloads` },
    { name: 'Active users', value: d.funnel.active, color: '#f472b6', note: 'new and returning' },
    { name: 'Active Pro users', value: d.funnel.pro, color: '#10b981', note: `${pct(d.funnel.pro, d.funnel.active)} of active users` },
  ]
  const funnelMax = Math.max(...funnel.map((f) => f.value), 1)
  const paidKeys = d.plans.pro.count + d.plans.family.count
  const versionTotal = d.versions.reduce((a, v) => a + v.installs, 0)
  const countryTotal = d.countries.reduce((a, c) => a + c.count, 0)
  const webhookHours = d.webhook ? (Date.now() - new Date(d.webhook.created_at).getTime()) / 3_600_000 : null
  const attention =
    (d.messages.unread > 0 ? 1 : 0) + d.stuckKeys.length + (webhookHours === null || webhookHours > 72 ? 1 : 0)

  const down = (...names: string[]) => names.some((n) => d.failed.includes(n))
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header + range */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">Overview</h2>
          <p className="text-sm text-gray-500 mt-1">
            {d.range === 1 ? 'Today, hour by hour' : `Last ${RANGE_LABEL[d.range]}`} · days are UTC
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
        <LiveStatus at={d.generatedAt} />
        <Segments items={RANGES.map((r) => ({ label: RANGE_LABEL[r], href: rangeHref(r, d.filters), active: d.range === r }))} />
        </div>
      </div>

      <LoadProblems failed={d.failed} />

      <div className="space-y-2">
        <Suspense>
          <FilterBar
            filters={[
              { param: 'country', label: 'Country', options: d.countryOptions },
              { param: 'plan', label: 'Plan sold', options: KEY_PLAN },
              { param: 'source', label: 'Sold via', options: KEY_SOURCE.filter((o) => o.value !== 'admin') },
            ]}
          />
        </Suspense>
        {(d.filters.country || d.filters.plan || d.filters.source) && (
          <p className="text-xs text-amber-300/90">
            {[
              d.filters.country && 'Country narrows downloads, installs and active users. Sales have no country on record, so they show all countries.',
              (d.filters.plan || d.filters.source) && 'Plan and “Sold via” narrow sales and revenue only.',
            ].filter(Boolean).join(' ')}
          </p>
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Kpi label="Revenue" failed={down('license keys')} value={usd(d.revenue.now)} icon={DollarSign} tint="bg-emerald-400/10 text-emerald-400" delta={d.revenue} deltaLabel={deltaLabel} href={`/sales?period=${d.range === 1 ? 'today' : d.range}`} help={d.estimatedSales ? `Real money received, in USD. ${d.estimatedSales} sale${d.estimatedSales === 1 ? ' has' : 's have'} no recorded USD amount, so the list price is used.` : 'Real money received from sales, in USD. Refunds count as 0.'} />
        <Kpi label="Sales" failed={down('license keys')} value={d.sales.now.toLocaleString('en-US')} icon={ShoppingBag} tint="bg-amber-400/10 text-amber-400" delta={d.sales} deltaLabel={deltaLabel} href={`/sales?period=${d.range === 1 ? 'today' : d.range}`} help="Paid keys sold. Refunded keys and free keys made in admin are not counted." />
        <Kpi label="Downloads" failed={down('downloads')} value={d.downloads.now.toLocaleString('en-US')} icon={Download} tint="bg-blue-400/10 text-blue-400" delta={d.downloads} deltaLabel={deltaLabel} href={`/downloads?period=${d.range === 1 ? 'today' : d.range}`} help="Clicks that downloaded the app. Bots, and repeats within 10 minutes, are not counted." />
        <Kpi label="New installs" failed={down('installs')} value={d.installs.now.toLocaleString('en-US')} icon={Sparkles} tint="bg-purple-400/10 text-purple-400" delta={d.installs} deltaLabel={deltaLabel} href={`/users?view=installs&installed=${d.range === 1 ? 'today' : d.range}`} help="Macs that reported in for the first time. Older copies updating to 1.2.0+ count here too." />
        <Kpi label="Active users" failed={down('active users')} value={d.activeUsers.toLocaleString('en-US')} icon={Users} tint="bg-pink-400/10 text-pink-400" hint={`${d.activeProUsers} of them on Pro`} href={`/users?view=installs&seen=${d.range === 1 ? 'today' : d.range}&sort=last_seen`} help="Different Macs where the app was running in this period." />
        <Kpi label="Download → sale" failed={down('license keys', 'downloads')} value={d.filters.country ? '—' : pct(d.sales.now, d.downloads.now)} icon={Crown} tint="bg-yellow-400/10 text-yellow-400" hint={d.filters.country ? 'Not known per country' : `${d.sales.now} sales from ${d.downloads.now} downloads`} help="Out of 100 downloads, how many sales." />
        <Kpi label="Macs on Pro now" failed={down('activations')} value={d.proMacs.toLocaleString('en-US')} icon={MonitorCheck} tint="bg-cyan-400/10 text-cyan-400" hint={`${d.lifetime.keys} keys in total`} href="/activations" help="Macs with an active license right now, free keys included." />
        <Kpi label="Unread messages" failed={down('support messages')} value={d.messages.unread.toLocaleString('en-US')} icon={MessageCircle} tint={d.messages.unread ? 'bg-red-400/10 text-red-400' : 'bg-white/5 text-gray-400'} hint={d.messages.unread ? 'Customers waiting for a reply' : 'All caught up'} href="/support" help="Support messages nobody has opened yet, all time." />
      </div>

      {/* Trend + needs attention */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className={`${card} p-5 xl:col-span-2`}>
          <SectionTitle title={d.range === 1 ? 'Hourly trend' : 'Daily trend'} />
          <TrendChart data={trend} />
        </div>

        <div className={`${card} p-5`}>
          <SectionTitle title={attention ? `Needs attention (${attention})` : 'Needs attention'} />
          <div className="space-y-3">
            {d.messages.unread > 0 && (
              <Link prefetch={false} href="/support" className="flex gap-3 p-3 rounded-xl bg-red-500/5 border border-red-500/20 hover:border-red-500/40">
                <MessageCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-200">{d.messages.unread} unread support message{d.messages.unread === 1 ? '' : 's'}</p>
                  <p className="text-xs text-gray-500">Reply from the Support page.</p>
                </div>
              </Link>
            )}
            {d.stuckKeys.map((k) => (
              <Link prefetch={false} key={k.id} href={`/keys/${k.id}`} className="flex gap-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 hover:border-amber-500/40">
                <KeyRound className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm text-gray-200 truncate">{k.email || k.key}</p>
                  <p className="text-xs text-gray-500">Used on {k.used} Macs: can’t move to a new Mac on its own. Free an old Mac for them.</p>
                </div>
              </Link>
            ))}
            {webhookHours === null || webhookHours > 72 ? (
              <div className="flex gap-3 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                <Webhook className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-200">{d.webhook ? 'No payment webhook in over 3 days' : 'No payment webhook logged yet'}</p>
                  <p className="text-xs text-gray-500">Normal if nothing sold; otherwise check the Dodo dashboard.</p>
                </div>
              </div>
            ) : (
              <div className="flex gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-200">Payments are coming in</p>
                  <p className="text-xs text-gray-500">
                    Last webhook {d.webhook!.event_type} · {webhookHours < 1 ? 'under an hour ago' : `${Math.round(webhookHours)}h ago`}
                  </p>
                </div>
              </div>
            )}
            {attention === 0 && (
              <p className="text-xs text-gray-500 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> Nothing else needs you right now.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Numbers per day */}
      <DailyTable
        key={d.range}
        title={d.range === 1 ? 'Hour by hour' : 'Day by day'}
        note="Click a column to sort. Days are UTC."
        rows={d.daily}
        columns={[
          { key: 'downloads', label: 'Downloads', kind: 'int', color: '#60a5fa' },
          { key: 'installs', label: 'New installs', kind: 'int', color: '#a855f7' },
          { key: 'active', label: 'Active users', kind: 'int', color: '#22d3ee', agg: 'avg' },
          { key: 'sales', label: 'Sales', kind: 'int', color: '#f59e0b' },
          { key: 'revenue', label: 'Revenue', kind: 'usd', color: '#10b981' },
          ...(d.filters.country ? [] : [{ key: 'conversion', label: 'Download → sale', kind: 'pct' as const, num: 'sales', den: 'downloads' }]),
        ]}
        only={[
          { key: 'sales', label: 'With sales' },
          { key: 'installs', label: 'With installs' },
          { key: 'downloads', label: 'With downloads' },
        ]}
      />

      {/* Funnel + plans + lifetime */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className={`${card} p-5 xl:col-span-2`}>
          <SectionTitle title="From download to Pro" />
          <div className="space-y-3">
            {funnel.map((f) => (
              <div key={f.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">{f.name}</span>
                  <span className="text-gray-400 tabular-nums">
                    {f.value.toLocaleString('en-US')}
                    {f.note && <span className="text-gray-600"> · {f.note}</span>}
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${Math.max((f.value / funnelMax) * 100, f.value ? 2 : 0)}%`, background: f.color }} />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-600 mt-4">Installs and active users come from the app’s anonymous usage ping, so they only count people who leave it on.</p>
        </div>

        <div className={`${card} p-5`}>
          <SectionTitle title="Plans sold (all time)" />
          <div className="flex items-center gap-5">
            <PlanDonut pro={d.plans.pro.count} family={d.plans.family.count} />
            <div className="space-y-3 text-sm">
              <div>
                <p className="flex items-center gap-2 text-gray-300"><span className="w-2.5 h-2.5 rounded-full bg-purple-500" /> Pro · {d.plans.pro.count}</p>
                <p className="text-xs text-gray-500 pl-[18px]">{usd(d.plans.pro.revenue)} · {pct(d.plans.pro.count, paidKeys)}</p>
              </div>
              <div>
                <p className="flex items-center gap-2 text-gray-300"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Family · {d.plans.family.count}</p>
                <p className="text-xs text-gray-500 pl-[18px]">{usd(d.plans.family.revenue)} · {pct(d.plans.family.count, paidKeys)}</p>
              </div>
              {d.plans.manual > 0 && <p className="text-xs text-gray-500">+ {d.plans.manual} free key{d.plans.manual === 1 ? '' : 's'} made in admin</p>}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-white/5">
            <div>
              <p className="text-xs text-gray-500">Lifetime revenue</p>
              <p className="text-lg font-semibold">{usd(d.lifetime.revenue)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Paid keys</p>
              <p className="text-lg font-semibold">{d.lifetime.sales}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent sales + messages */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className={`${card} p-5`}>
          <SectionTitle title="Latest keys" href="/keys" />
          {d.recentSales.length === 0 ? (
            <p className="text-sm text-gray-500">No keys yet.</p>
          ) : (
            <div className="divide-y divide-white/5">
              {d.recentSales.map((s) => (
                <Link prefetch={false} key={s.id} href={`/keys/${s.id}`} className="flex items-center justify-between gap-3 py-3 hover:bg-white/[0.02] -mx-2 px-2 rounded-lg">
                  <div className="min-w-0">
                    <p className="text-sm text-gray-200 truncate">{s.email || <span className="italic text-gray-600">No email</span>}</p>
                    <p className="text-xs text-gray-500 font-mono">{s.key}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-medium">{s.manual ? <span className="text-gray-500">Free</span> : usd(s.amount)}</p>
                    <p className="text-xs text-gray-500">
                      {s.family ? `Family · ${s.macs} Macs` : 'Pro'} · {formatShortDate(s.created_at)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className={`${card} p-5`}>
          <SectionTitle title="Latest support messages" href="/support" />
          {d.messages.latest.length === 0 ? (
            <p className="text-sm text-gray-500">No messages yet.</p>
          ) : (
            <div className="divide-y divide-white/5">
              {d.messages.latest.map((m) => (
                <Link prefetch={false} key={m.id} href={`/support?q=${encodeURIComponent(m.email)}`} className="block py-3 hover:bg-white/[0.02] -mx-2 px-2 rounded-lg">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm text-gray-200 truncate">
                      {!m.is_read && <span className="inline-block w-2 h-2 rounded-full bg-purple-400 mr-2 align-middle" />}
                      {m.name}
                    </p>
                    <span className="text-xs text-gray-500 flex-shrink-0">{formatShortDate(m.created_at)}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">{m.message}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Countries + versions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className={`${card} p-5`}>
          <div className="flex items-center gap-2 mb-4">
            <Globe2 className="w-4 h-4 text-gray-500" />
            <h3 className="text-base font-semibold flex-1">Downloads by country</h3>
            <Link prefetch={false} href="/downloads" className="text-xs text-purple-400 hover:text-purple-300">Details</Link>
          </div>
          <Bars rows={d.countries.map((c) => ({ name: c.name, value: c.count }))} total={countryTotal} color="#60a5fa" />
        </div>
        <div className={`${card} p-5`}>
          <div className="flex items-center gap-2 mb-4">
            <Package className="w-4 h-4 text-gray-500" />
            <h3 className="text-base font-semibold flex-1">App versions in use</h3>
            <Link prefetch={false} href="/users" className="text-xs text-purple-400 hover:text-purple-300">Details</Link>
          </div>
          <Bars
            rows={d.versions.map((v) => ({ name: v.value || 'Unknown', value: v.installs, note: v.value === d.latestVersion ? 'latest' : undefined }))}
            total={versionTotal}
            color="#a855f7"
          />
        </div>
      </div>
    </div>
  )
}
