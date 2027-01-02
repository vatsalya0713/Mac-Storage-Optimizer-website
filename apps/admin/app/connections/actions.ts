'use server'

import { verifySession } from '@/lib/dal'
import { runConnectionChecks } from '@/lib/connectionChecks'

export async function testConnections() {
  await verifySession()
  return { ...(await runConnectionChecks()), at: new Date().toISOString() }
}
