'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { verifySession } from '@/lib/dal'
import { safeSearchTerm } from '@/lib/search'

const DOWNLOADS_PAGE_SIZE = 50

// PostgREST caps every response at 1,000 rows (Supabase's default max-rows),
// so a single `.limit(5000)` silently returned at most 1,000. Read the
// country column in 1,000-row chunks instead so the country totals cover
// every logged download.
const CHUNK = 1000
const MAX_COUNTRY_ROWS = 200_000

async function countAllCountries() {
  const byCountry = new Map<string, number>()
  for (let from = 0; from < MAX_COUNTRY_ROWS; from += CHUNK) {
    const { data, error } = await supabaseAdmin
      .from('download_logs')
      .select('country')
      .not('country', 'is', null)
      .order('id', { ascending: true })
      .range(from, from + CHUNK - 1)
    if (error) throw new Error(error.message)
    for (const row of data ?? []) {
      const c = row.country as string
      byCountry.set(c, (byCountry.get(c) ?? 0) + 1)
    }
    if (!data || data.length < CHUNK) break
  }
  return Array.from(byCountry.entries()).sort((a, b) => b[1] - a[1])
}

export async function getDownloadStats(page: number, q?: string) {
  await verifySession()
  const now = new Date()
  const since7 = new Date(now.getTime() - 7 * 86400_000).toISOString()
  const since30 = new Date(now.getTime() - 30 * 86400_000).toISOString()
  const from = (page - 1) * DOWNLOADS_PAGE_SIZE
  const to = from + DOWNLOADS_PAGE_SIZE - 1

  let listQuery = supabaseAdmin
    .from('download_logs')
    .select('created_at, source, version, country, region, city', { count: 'exact' })
    .order('created_at', { ascending: false })
  const safe = safeSearchTerm(q)
  if (safe) {
    listQuery = listQuery.or(
      `source.ilike.%${safe}%,version.ilike.%${safe}%,country.ilike.%${safe}%,region.ilike.%${safe}%,city.ilike.%${safe}%`
    )
  }

  const [totalRes, last7Res, last30Res, listRes, countries] = await Promise.all([
    supabaseAdmin.from('download_logs').select('id', { count: 'exact', head: true }),
    supabaseAdmin.from('download_logs').select('id', { count: 'exact', head: true }).gte('created_at', since7),
    supabaseAdmin.from('download_logs').select('id', { count: 'exact', head: true }).gte('created_at', since30),
    listQuery.range(from, to),
    countAllCountries(),
  ])
  for (const r of [totalRes, last7Res, last30Res, listRes]) {
    if (r.error) throw new Error(r.error.message)
  }

  return {
    total: totalRes.count ?? 0,
    last7: last7Res.count ?? 0,
    last30: last30Res.count ?? 0,
    rows: listRes.data ?? [],
    rowsTotal: listRes.count ?? 0,
    countries,
  }
}
