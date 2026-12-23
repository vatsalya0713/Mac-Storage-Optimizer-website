import { Suspense } from 'react'
import { getDownloadStats } from './actions'
import { PaginatedSearch } from '@/components/PaginatedSearch'
import { Download, Globe2 } from 'lucide-react'
import { FilterBar } from '@/components/FilterBar'
import { formatDateTime } from '@/lib/formatDate'
import { PERIOD_OPTIONS, pick, periodStart } from '@/lib/filters'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 50 // keep in sync with DOWNLOADS_PAGE_SIZE in actions.ts

function formatWhen(iso: string) {
  return formatDateTime(iso)
}

export default async function DownloadsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; q?: string; period?: string; source?: string; country?: string; sort?: string }>
}) {
  const { page: pageParam, q, period: periodParam, source, country, sort: sortParam } = await searchParams
  const period = pick(periodParam, PERIOD_OPTIONS)
  const sort = sortParam === 'oldest' ? 'oldest' : ''
  const page = Math.max(1, parseInt(pageParam || '1', 10) || 1)
  let stats: Awaited<ReturnType<typeof getDownloadStats>> | null = null
  let migrationMissing = false
  try {
    stats = await getDownloadStats(page, q, { since: periodStart(period), source: source ?? '', country: country ?? '', sort })
  } catch (error) {
    migrationMissing = error instanceof Error && /download_logs|PGRST205|does not exist/i.test(error.message)
    if (!migrationMissing) throw error
  }

  if (migrationMissing || !stats) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">Downloads</h2>
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 text-sm text-yellow-200">
          The <code>download_logs</code> table doesn&apos;t exist yet — run{' '}
          <code>supabase/migrations/2026-09-licensing-hardening.sql</code> in the Supabase SQL editor, then reload
          this page. New downloads start being counted from that point on.
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Downloads</h2>
        <p className="text-gray-400 text-sm mt-1">
          Clicks on the site&apos;s download buttons and <code>install.sh</code> runs. Bots, and repeats from one visitor within 10 minutes, are not counted. Times are UTC. No raw IP is
          stored — country/city come from Vercel&apos;s edge headers, and visitors are only hashed for rough
          counting.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
          <p className="text-xs text-gray-500 mb-1">All time</p>
          <p className="text-3xl font-semibold">{stats.total.toLocaleString()}</p>
        </div>
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
          <p className="text-xs text-gray-500 mb-1">Last 7 days</p>
          <p className="text-3xl font-semibold">{stats.last7.toLocaleString()}</p>
        </div>
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
          <p className="text-xs text-gray-500 mb-1">Last 30 days</p>
          <p className="text-3xl font-semibold">{stats.last30.toLocaleString()}</p>
        </div>
      </div>

      {stats.countries.length > 0 && (
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Globe2 className="w-4 h-4 text-purple-400" />
            <p className="text-sm font-medium text-gray-300">Countries (all time · {stats.countries.length})</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {stats.countries.map(([country, count]) => (
              <span key={country} className="text-xs font-medium text-gray-300 bg-white/5 border border-white/10 rounded-full px-3 py-1.5">
                {country} · {count}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white/[0.03] border border-white/5 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/5 space-y-4">
          <div className="flex items-center gap-2">
            <Download className="w-4 h-4 text-purple-400" />
            <p className="text-sm font-medium text-gray-300">All downloads</p>
          </div>
          <Suspense>
            <FilterBar
              filters={[
                { param: 'period', label: 'When', options: PERIOD_OPTIONS, allLabel: 'All time' },
                { param: 'source', label: 'Source', options: stats.sources.map(([s, n]) => ({ value: s, label: `${s} (${n})` })) },
                { param: 'country', label: 'Country', options: stats.countries.map(([c, n]) => ({ value: c, label: `${c} (${n})` })) },
              ]}
              sort={{ param: 'sort', label: 'Sort', options: [{ value: 'oldest', label: 'Oldest first' }] }}
            />
          </Suspense>
          <Suspense>
            <PaginatedSearch
              placeholder="Search source, version, country, city…"
              total={stats.rowsTotal}
              page={page}
              pageSize={PAGE_SIZE}
            />
          </Suspense>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-gray-500 border-b border-white/5">
              <th className="px-6 py-3 font-medium">When</th>
              <th className="px-6 py-3 font-medium">Source</th>
              <th className="px-6 py-3 font-medium">Version</th>
              <th className="px-6 py-3 font-medium">Location</th>
            </tr>
          </thead>
          <tbody>
            {stats.rows.map((row, i) => (
              <tr key={i} className="border-b border-white/5 last:border-0">
                <td className="px-6 py-3 text-gray-300">{formatWhen(row.created_at)}</td>
                <td className="px-6 py-3">
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/5 text-gray-300">{row.source}</span>
                </td>
                <td className="px-6 py-3 text-gray-400">{row.version ?? '—'}</td>
                <td className="px-6 py-3 text-gray-400">
                  {[row.city, row.region, row.country].filter(Boolean).join(', ') || '—'}
                </td>
              </tr>
            ))}
            {stats.rows.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-gray-500">{q ? 'No downloads match this search.' : 'No downloads logged yet.'}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
