import { NextResponse } from 'next/server'
import { PLANS, familyPlanEnabled } from '@/lib/plans'

// Read by the desktop app's upgrade screen, so it only offers plans the
// site can actually sell right now.
export const dynamic = 'force-dynamic'

export function GET() {
  return NextResponse.json(
    {
      pro: { price: PLANS.pro.price, macs: PLANS.pro.macs },
      family: familyPlanEnabled() ? { price: PLANS.family.price, macs: PLANS.family.macs } : null,
    },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  )
}
