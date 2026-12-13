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
