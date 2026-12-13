// Paid plans. Pro is one Mac; Family covers up to five Macs on one key.
// Family is only offered once its Dodo product exists and
// DODO_PRODUCT_ID_FAMILY is set, so the live site never shows a plan that
// can't be bought.

export type PlanId = 'pro' | 'family'

export const PLANS: Record<PlanId, { price: string; macs: number }> = {
  pro: { price: '$12.99', macs: 1 },
  family: { price: '$24.99', macs: 5 },
}

export function familyPlanEnabled(): boolean {
  return Boolean(process.env.DODO_PRODUCT_ID_FAMILY)
}

export function parsePlan(value: unknown): PlanId {
  return value === 'family' ? 'family' : 'pro'
}

/** Which plan a Dodo product id belongs to, or null if it is not ours. */
export function planForProduct(productId: string | null | undefined): PlanId | null {
  if (!productId) return null
  if (productId === process.env.DODO_PRODUCT_ID_PRO) return 'pro'
  if (process.env.DODO_PRODUCT_ID_FAMILY && productId === process.env.DODO_PRODUCT_ID_FAMILY) return 'family'
  return null
}

type DodoPrice = { price?: number; currency?: string; discount?: number }

/** Formats Dodo's smallest-unit amount (1299 → "$12.99"). */
function formatPrice(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount / 100)
  } catch {
    return `${(amount / 100).toFixed(2)} ${currency}`
  }
}

/**
 * The price Dodo will actually charge for a plan, read from the product
 * itself (cached for 10 minutes), so the app's upgrade screen follows a
 * price change made in the Dodo dashboard. Falls back to PLANS if Dodo
 * can't be reached. `matchesSite` is false when the Dodo price differs from
 * the price written on the website, so the mismatch can be spotted.
 */
export async function livePlanPrice(plan: PlanId): Promise<{ price: string; source: 'dodo' | 'site'; matchesSite: boolean }> {
  const fallback = { price: PLANS[plan].price, source: 'site' as const, matchesSite: true }
  const productId = plan === 'family' ? process.env.DODO_PRODUCT_ID_FAMILY : process.env.DODO_PRODUCT_ID_PRO
  const apiKey = process.env.DODO_PAYMENTS_API_KEY
  if (!productId || !apiKey) return fallback
  const base = process.env.DODO_PAYMENTS_ENVIRONMENT === 'live_mode' ? 'https://live.dodopayments.com' : 'https://test.dodopayments.com'
  try {
    const res = await fetch(`${base}/products/${encodeURIComponent(productId)}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 600 },
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) return fallback
    const data = (await res.json()) as { price?: DodoPrice }
    const amount = data.price?.price
    if (typeof amount !== 'number' || amount <= 0) return fallback
    const price = formatPrice(amount, data.price?.currency || 'USD')
    return { price, source: 'dodo', matchesSite: price === PLANS[plan].price }
  } catch {
    return fallback
  }
}
