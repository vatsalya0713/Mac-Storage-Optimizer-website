import { supabaseAdmin } from '@/lib/supabase'
import { verifySession } from '@/lib/dal'
import { revenueForKey } from '@/lib/pricing'
import { safeSearchTerm } from '@/lib/search'
import { LoadProblems } from '@/components/LiveStatus'
import SalesClient from './SalesClient'
import { readKeyFilters, applyKeyFilters, keyOrder } from '@/lib/filters'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 25

export default async function SalesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>
}) {
  await verifySession()
  const params = await searchParams
  const q = params.q
  const filters = readKeyFilters(params)
  const order = keyOrder(filters)
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1)
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let pageQuery = supabaseAdmin
    .from('license_keys')
    .select('*', { count: 'exact' })
    .order(order.column, { ascending: order.ascending, nullsFirst: false })
  pageQuery = applyKeyFilters(pageQuery, filters)

  // Revenue across the FULL filtered set (not just this page). Selects '*'
  // because the payment-amount columns may not exist yet if the revenue
  // migration hasn't run — naming a missing column would fail the query.
  let revenueQuery = applyKeyFilters(supabaseAdmin.from('license_keys').select('*'), filters)

  const safe = safeSearchTerm(q)
  if (safe) {
    const filter = `customer_email.ilike.%${safe}%,customer_name.ilike.%${safe}%,order_id.ilike.%${safe}%`
    pageQuery = pageQuery.or(filter)
    revenueQuery = revenueQuery.or(filter)
  }

  const [{ data: sales, count, error: salesError }, { data: revenueRows, error: revenueError }] = await Promise.all([
    pageQuery.range(from, to),
    revenueQuery,
  ])

  // Revoked (refunded/charged back) keys show 0 and don't count as revenue.
  const formattedSales = (sales || []).map((sale) => ({
    ...sale,
    amount: revenueForKey(sale),
  }))

  const totalRevenue = (revenueRows || []).reduce((acc, row) => acc + revenueForKey(row), 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Sales & Customers</h2>
      </div>

      <LoadProblems failed={salesError || revenueError ? ['sales'] : []} />

      <SalesClient
        sales={formattedSales}
        page={page}
        pageSize={PAGE_SIZE}
        total={count ?? 0}
        totalRevenue={totalRevenue}
      />
    </div>
  )
}
