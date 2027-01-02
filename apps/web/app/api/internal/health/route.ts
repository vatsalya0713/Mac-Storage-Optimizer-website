import { NextRequest, NextResponse } from 'next/server'
import { verifyInternalSignature } from '@/lib/internalSign'
import { rateLimit, clientIp } from '@/lib/rateLimit'
import { runHealthChecks } from '@/lib/health'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

// What is connected and what is missing on this site, for the admin panel's
// Connection Test page. Only answers requests signed by the admin server.
export async function POST(request: NextRequest) {
  if (!rateLimit(`internal-health:${clientIp(request)}`, 20, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  const raw = await request.text()
  if (raw.length > 1000 || !verifyInternalSignature(request.headers.get('x-mdc-ts'), request.headers.get('x-mdc-sig'), raw)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.json(
    { checks: await runHealthChecks(), commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? null },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}
