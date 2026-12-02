-- Run once in the Supabase SQL editor (safe to re-run).
-- Real payment amounts on each license key, so the admin panel's revenue
-- figures come from what was actually paid/settled instead of a flat $12.99
-- per key. Amounts are in the currency's smallest unit (cents, paise, ...).
-- Keys created before this migration (and manual admin keys) have nulls here;
-- the admin panel falls back to the list price for those.
alter table license_keys
  add column if not exists amount_minor bigint,
  add column if not exists currency text,
  add column if not exists settlement_amount_minor bigint,
  add column if not exists settlement_currency text;
