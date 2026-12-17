import { verifySession } from '@/lib/dal'
import { loadDashboard, RANGES, type Range } from '@/lib/dashboardData'
import DashboardView from '@/components/DashboardView'

export const dynamic = 'force-dynamic' // always fresh numbers

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await verifySession()
  const { range: rangeParam } = await searchParams
  const asked = Number(rangeParam)
  const range: Range = (RANGES as readonly number[]).includes(asked) ? (asked as Range) : 30
  const data = await loadDashboard(range)
  return <DashboardView d={data} />
}
