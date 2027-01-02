import { verifySession } from '@/lib/dal'
import ConnectionsClient from './ConnectionsClient'

export const dynamic = 'force-dynamic'
// The test waits for other services; its Server Action runs under this limit.
export const maxDuration = 60

export default async function ConnectionsPage() {
  await verifySession()
  return <ConnectionsClient />
}
