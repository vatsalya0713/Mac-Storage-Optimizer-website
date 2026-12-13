import { NextResponse } from 'next/server'
import { PLANS, familyPlanEnabled, livePlanPrice } from '@/lib/plans'

// Read by the desktop app's upgrade screen, so it only offers plans the
// site can actually sell right now, at the price Dodo will charge.
export const dynamic = 'force-dynamic'

export async function GET() {
  const family = familyPlanEnabled()
  const [pro, fam] = await Promise.all([livePlanPrice('pro'), family ? livePlanPrice('family') : null])
  return NextResponse.json(
    {
      pro: { price: pro.price, macs: PLANS.pro.macs },
      family: fam ? { price: fam.price, macs: PLANS.family.macs } : null,
      // For checking: where each price came from and whether it matches the site.
      check: { pro: { source: pro.source, matchesSite: pro.matchesSite }, family: fam ? { source: fam.source, matchesSite: fam.matchesSite } : null },
    },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  )
}
