import { verifySession } from '@/lib/dal'
import { loadDashboard, RANGES, readDashboardFilters, type Range } from '@/lib/dashboardData'
import DashboardView from '@/components/DashboardView'

export const dynamic = 'force-dynamic' // always fresh numbers

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  await verifySession()
  const params = await searchParams
  const asked = Number(params.range)
  const range: Range = (RANGES as readonly number[]).includes(asked) ? (asked as Range) : 30
  const data = await loadDashboard(range, readDashboardFilters(params))
  return <DashboardView d={data} />
}
