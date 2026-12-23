// Shared by the admin filter bar (components/FilterBar.tsx) and the server
// pages that read its choices from the URL.

export type FilterOption = { value: string; label: string }
export type FilterDef = { param: string; label: string; options: FilterOption[]; allLabel?: string }

export const PERIOD_OPTIONS: FilterOption[] = [
  { value: 'today', label: 'Today' },
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '90', label: 'Last 90 days' },
  { value: '365', label: 'Last 12 months' },
]

/// The value only if it is one of the allowed options, else '' (= all).
export function pick(value: string | undefined, options: FilterOption[]): string {
  return value && options.some((o) => o.value === value) ? value : ''
}

/// Start of a period choice as an ISO date, or null for all time. Whole UTC
/// days with today as the last one, the same as the dashboard's ranges, so
/// "Last 7 days" is the same number on every page.
export function periodStart(period: string): string | null {
  if (!period) return null
  const now = Date.now()
  if (period === 'today') return new Date(now - (now % 86_400_000)).toISOString()
  const days = Number(period)
  return Number.isFinite(days) && days > 0 ? new Date(now - (now % 86_400_000) - (days - 1) * 86_400_000).toISOString() : null
}

// ---- License keys and sales ----
export const KEY_STATUS: FilterOption[] = [
  { value: 'active', label: 'Active' },
  { value: 'revoked', label: 'Revoked' },
]
export const KEY_PLAN: FilterOption[] = [
  { value: 'pro', label: 'Pro (1 Mac)' },
  { value: 'family', label: 'Family (2+ Macs)' },
]
export const KEY_SOURCE: FilterOption[] = [
  { value: 'website', label: 'Bought on website' },
  { value: 'app', label: 'Bought in app' },
  { value: 'admin', label: 'Made in admin' },
]
export const KEY_SORT: FilterOption[] = [
  { value: 'oldest', label: 'Oldest first' },
  { value: 'email', label: 'Email A–Z' },
]
export type KeyFilters = { status: string; plan: string; source: string; period: string; sort: string }

export function readKeyFilters(p: Record<string, string | undefined>): KeyFilters {
  return {
    status: pick(p.status, KEY_STATUS),
    plan: pick(p.plan, KEY_PLAN),
    source: pick(p.source, KEY_SOURCE),
    period: pick(p.period, PERIOD_OPTIONS),
    sort: pick(p.sort, KEY_SORT),
  }
}

/// Applies the key filters and sort to a license_keys query.
export function applyKeyFilters<Q>(query: Q, f: KeyFilters): Q {
  let q: any = query
  if (f.status === 'active') q = q.eq('is_revoked', false)
  if (f.status === 'revoked') q = q.eq('is_revoked', true)
  if (f.plan === 'pro') q = q.lte('max_activations', 1)
  if (f.plan === 'family') q = q.gt('max_activations', 1)
  if (f.source === 'admin') q = q.eq('payment_provider', 'manual_admin')
  if (f.source === 'app') q = q.not('claim_machine_id', 'is', null).neq('payment_provider', 'manual_admin')
  if (f.source === 'website') q = q.is('claim_machine_id', null).neq('payment_provider', 'manual_admin')
  const since = periodStart(f.period)
  if (since) q = q.gte('created_at', since)
  return q as Q
}

export function keyOrder(f: KeyFilters): { column: string; ascending: boolean } {
  if (f.sort === 'email') return { column: 'customer_email', ascending: true }
  return { column: 'created_at', ascending: f.sort === 'oldest' }
}

export const KEY_FILTER_DEFS: FilterDef[] = [
  { param: 'status', label: 'Status', options: KEY_STATUS },
  { param: 'plan', label: 'Plan', options: KEY_PLAN },
  { param: 'source', label: 'Source', options: KEY_SOURCE },
  { param: 'period', label: 'Bought', options: PERIOD_OPTIONS, allLabel: 'Any time' },
]
export const KEY_SORT_DEF: FilterDef = { param: 'sort', label: 'Sort', options: KEY_SORT }

// ---- Activations (Macs) ----
export const ACT_STATUS: FilterOption[] = [
  { value: 'on', label: 'Pro on' },
  { value: 'freed', label: 'Freed' },
]
export const ACT_SEEN: FilterOption[] = [
  { value: 'week', label: 'Seen in last 7 days' },
  { value: 'month', label: 'Seen in last 30 days' },
  { value: 'gone', label: 'Not seen for 30+ days' },
]
export const ACT_SORT: FilterOption[] = [
  { value: 'seen', label: 'Last seen' },
  { value: 'oldest', label: 'Oldest first' },
]
export const ACT_FILTER_DEFS: FilterDef[] = [
  { param: 'status', label: 'Status', options: ACT_STATUS },
  { param: 'seen', label: 'Last seen', options: ACT_SEEN, allLabel: 'Any' },
  { param: 'period', label: 'Activated', options: PERIOD_OPTIONS, allLabel: 'Any time' },
]
export const ACT_SORT_DEF: FilterDef = { param: 'sort', label: 'Sort', options: ACT_SORT }

// ---- Support messages ----
export const MSG_STATUS: FilterOption[] = [
  { value: 'unread', label: 'Unread' },
  { value: 'read', label: 'Read' },
]
export const MSG_CATEGORY: FilterOption[] = [
  { value: 'support', label: 'Support' },
  { value: 'bug', label: 'Bug' },
  { value: 'suggestion', label: 'Suggestion' },
  { value: 'general', label: 'General' },
]
export const MSG_SORT: FilterOption[] = [{ value: 'oldest', label: 'Oldest first' }]
export const MSG_FILTER_DEFS: FilterDef[] = [
  { param: 'status', label: 'Status', options: MSG_STATUS },
  { param: 'category', label: 'Type', options: MSG_CATEGORY },
  { param: 'period', label: 'Received', options: PERIOD_OPTIONS, allLabel: 'Any time' },
]
export const MSG_SORT_DEF: FilterDef = { param: 'sort', label: 'Sort', options: MSG_SORT }
