import { getActivationsPaged } from './actions'
import ActivationsClient from './ActivationsClient'

export const dynamic = 'force-dynamic'

const PAGE_SIZE = 25

export default async function ActivationsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>
}) {
  const params = await searchParams
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1)
  const { data, count } = await getActivationsPaged(page, params.q, params)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Activations</h2>
      </div>

      <ActivationsClient activations={data} page={page} pageSize={PAGE_SIZE} total={count} />
    </div>
  )
}
