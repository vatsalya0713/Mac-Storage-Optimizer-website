/// Single source of truth for tier pricing — the list price, used only when a
/// key has no recorded payment amount (keys created before the revenue
/// migration). Was previously duplicated as a hardcoded `12.99` literal.
export function priceForTier(tier: string, seats = 1): number {
  if (tier === 'pro' || tier === 'lifetime') return seats > 1 ? 24.99 : 12.99
  return 0
}

export type RevenueRow = {
  tier: string
  payment_provider: string | null
  is_revoked?: boolean | null
  settlement_amount_minor?: number | null
  settlement_currency?: string | null
  amount_minor?: number | null
  currency?: string | null
  max_activations?: number | null
}

/// USD revenue a key actually represents:
/// - manual admin keys and revoked keys (refunds, chargebacks) count as 0
/// - otherwise the amount that settled in the Dodo balance, when recorded
///   in USD (amounts are stored in cents)
/// - otherwise what the customer paid, when that was in USD
/// - otherwise the list price (Pro or Family), as an estimate
export function revenueForKey(row: RevenueRow): number {
  if (row.payment_provider === 'manual_admin' || row.is_revoked) return 0
  if (row.settlement_amount_minor != null && row.settlement_currency?.toUpperCase() === 'USD') {
    return row.settlement_amount_minor / 100
  }
  return usdPaid(row) ?? priceForTier(row.tier, row.max_activations ?? 1)
}

function usdPaid(row: RevenueRow): number | null {
  return row.amount_minor != null && row.currency?.toUpperCase() === 'USD' ? row.amount_minor / 100 : null
}

/// True when revenueForKey() had to fall back to the list price.
export function isEstimated(row: RevenueRow): boolean {
  if (row.payment_provider === 'manual_admin' || row.is_revoked) return false
  const settled = row.settlement_amount_minor != null && row.settlement_currency?.toUpperCase() === 'USD'
  return !settled && usdPaid(row) === null
}
