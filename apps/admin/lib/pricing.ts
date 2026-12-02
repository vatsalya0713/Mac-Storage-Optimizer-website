/// Single source of truth for tier pricing — the list price, used only when a
/// key has no recorded payment amount (keys created before the revenue
/// migration). Was previously duplicated as a hardcoded `12.99` literal.
export function priceForTier(tier: string): number {
  if (tier === 'pro' || tier === 'lifetime') return 12.99
  return 0
}

export type RevenueRow = {
  tier: string
  payment_provider: string | null
  is_revoked?: boolean | null
  settlement_amount_minor?: number | null
  settlement_currency?: string | null
}

/// USD revenue a key actually represents:
/// - manual admin keys and revoked keys (refunds, chargebacks) count as 0
/// - otherwise the amount that settled in the Dodo balance, when recorded
///   in USD (amounts are stored in cents)
/// - otherwise the list price, as an estimate
export function revenueForKey(row: RevenueRow): number {
  if (row.payment_provider === 'manual_admin' || row.is_revoked) return 0
  if (row.settlement_amount_minor != null && row.settlement_currency?.toUpperCase() === 'USD') {
    return row.settlement_amount_minor / 100
  }
  return priceForTier(row.tier)
}
