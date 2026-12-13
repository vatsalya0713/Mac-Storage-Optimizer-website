-- MacDiskCleaner 1.2.0 — every database change in one file.
-- Paste all of it into Supabase ▸ SQL Editor and press Run, once.
-- Safe to run again: each part only adds what is missing and deletes no data.

-- Don't check function bodies while creating them: the editor may send the
-- functions before the tables they read exist in the same run.
set check_function_bodies = off;

-- Usage tables first, so the usage functions below always find them.
create table if not exists app_installs (
  install_id text primary key,
  first_seen timestamptz not null default now(),
  last_seen  timestamptz not null default now(),
  version text,
  os text,
  lang text,
  tier text not null default 'free' check (tier in ('free', 'pro')),
  country text,
  pings integer not null default 1
);
create table if not exists app_install_days (
  install_id text not null,
  day date not null,
  tier text not null default 'free',
  primary key (install_id, day)
);

-- ════════════════════════════════════════════════════════════
-- Part: 2026-09-licensing-hardening.sql
-- ════════════════════════════════════════════════════════════
-- Run once in the Supabase SQL editor (safe to re-run).
-- 1) auto-activation after in-app purchase
alter table license_keys
  add column if not exists claim_machine_id text,
  add column if not exists claimed_at timestamptz;
create index if not exists license_keys_claim_machine_idx on license_keys (claim_machine_id);

-- 2) one payment can only ever create one key
create unique index if not exists license_keys_order_id_unique on license_keys (order_id) where order_id is not null;

-- 3) one key = one Mac
-- (The one-time 2026-09 reset of old keys to 1 Mac is no longer run here:
-- Family keys rightly allow 5 Macs, and re-running it would cut them to 1.)
alter table license_keys alter column max_activations set default 1;

-- 4) free-tier usage per Mac (stops resetting the 2 GB allowance by wiping local data)
create table if not exists free_usage (
  machine_id text primary key,
  bytes bigint not null default 0,
  updated_at timestamptz not null default now()
);
alter table free_usage enable row level security;
drop policy if exists "no public access to free_usage" on free_usage;
create policy "no public access to free_usage" on free_usage for all using (false) with check (false);

create or replace function record_free_usage(p_machine_id text, p_bytes bigint)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_bytes bigint;
begin
  insert into free_usage (machine_id, bytes) values (p_machine_id, greatest(p_bytes, 0))
  on conflict (machine_id) do update
    set bytes = greatest(free_usage.bytes, excluded.bytes), updated_at = now()
  returning bytes into v_bytes;
  return v_bytes;
end;
$$;
revoke all on function record_free_usage(text, bigint) from public, anon, authenticated;


-- Release management (admin-editable release notes / rollback; see schema.sql
-- for the full comment). Safe to run even if already applied.
create table if not exists app_releases (
  id uuid primary key default gen_random_uuid(),
  version text not null unique,
  build int,
  released_at date not null default current_date,
  notes jsonb not null default '[]'::jsonb,
  dmg_path text not null,
  sha256 text not null,
  size_bytes bigint not null,
  min_macos text,
  is_current boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index if not exists app_releases_one_current on app_releases (is_current) where is_current;

alter table app_releases enable row level security;
drop policy if exists "no public access to app_releases" on app_releases;
create policy "no public access to app_releases" on app_releases for all using (false) with check (false);


-- Download tracking (admin panel "Downloads" page). No raw IP is stored —
-- only a one-way hash (for rough distinct-visitor counting) plus coarse
-- geo (country/region/city) read from Vercel's edge request headers.
create table if not exists download_logs (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  source text not null default 'dmg',
  version text,
  country text,
  region text,
  city text,
  ip_hash text,
  referrer text
);
create index if not exists download_logs_created_at_idx on download_logs (created_at desc);

alter table download_logs enable row level security;
drop policy if exists "no public access to download_logs" on download_logs;
create policy "no public access to download_logs" on download_logs for all using (false) with check (false);


-- Webhook health (admin panel shows "last webhook received"). Logs every
-- Dodo event regardless of type via onPayload, which the SDK calls before
-- any specific handler — so this insert is wrapped defensively in the route
-- itself and must NEVER throw, or it would block real payment processing.
create table if not exists webhook_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_type text not null,
  payment_id text
);
create index if not exists webhook_events_created_at_idx on webhook_events (created_at desc);

alter table webhook_events enable row level security;
drop policy if exists "no public access to webhook_events" on webhook_events;
create policy "no public access to webhook_events" on webhook_events for all using (false) with check (false);

-- Admin login attempts (security visibility — brute-force patterns, etc.)
create table if not exists login_attempts (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  ip text,
  success boolean not null
);
create index if not exists login_attempts_created_at_idx on login_attempts (created_at desc);

alter table login_attempts enable row level security;
drop policy if exists "no public access to login_attempts" on login_attempts;
create policy "no public access to login_attempts" on login_attempts for all using (false) with check (false);


-- ════════════════════════════════════════════════════════════
-- Part: 2026-12-revenue-tracking.sql
-- ════════════════════════════════════════════════════════════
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


-- ════════════════════════════════════════════════════════════
-- Part: 2026-12-admin-hardening.sql
-- ════════════════════════════════════════════════════════════
-- Run once in the Supabase SQL editor (safe to re-run).
-- Admin panel hardening: server-side sessions (expire, can be revoked,
-- "sign out everywhere") and an audit log of every admin action.
-- The admin panel keeps working before this runs (sessions then fall back to
-- signed-cookie-only checks and nothing is audited); Settings shows a banner
-- until it has been applied.

create table if not exists admin_sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null,
  last_seen_at timestamptz not null default now(),
  revoked_at timestamptz,
  ip text,
  user_agent text
);
create index if not exists admin_sessions_active_idx on admin_sessions (expires_at) where revoked_at is null;

alter table admin_sessions enable row level security;
drop policy if exists "no public access to admin_sessions" on admin_sessions;
create policy "no public access to admin_sessions" on admin_sessions for all using (false) with check (false);

create table if not exists admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  action text not null,
  target text,
  details jsonb,
  session_id uuid,
  ip text
);
create index if not exists admin_audit_log_created_at_idx on admin_audit_log (created_at desc);

alter table admin_audit_log enable row level security;
drop policy if exists "no public access to admin_audit_log" on admin_audit_log;
create policy "no public access to admin_audit_log" on admin_audit_log for all using (false) with check (false);

-- Why a login failed (wrong_password, wrong_code, locked_out) — visible on
-- the Settings page next to each attempt.
alter table login_attempts add column if not exists reason text;
-- Distributed lockout counts recent failures per IP; this keeps it fast.
create index if not exists login_attempts_ip_created_idx on login_attempts (ip, created_at desc);


-- ════════════════════════════════════════════════════════════
-- Part: 2026-12-app-usage.sql
-- ════════════════════════════════════════════════════════════
-- Run once in the Supabase SQL editor (safe to re-run).
-- Anonymous "this copy of MacDiskCleaner is in use" pings from the app
-- (Settings ▸ Privacy ▸ "Share anonymous usage count", on by default).
-- Stored per install: an anonymous ID (a salted hash, not the license
-- machine ID), app/macOS version, app language, Free or Pro and the country
-- from Vercel's edge header. No IP, name, email, file or path is stored.

create table if not exists app_installs (
  install_id text primary key,
  first_seen timestamptz not null default now(),
  last_seen  timestamptz not null default now(),
  version text,
  os text,
  lang text,
  tier text not null default 'free' check (tier in ('free', 'pro')),
  country text,
  pings integer not null default 1
);
create index if not exists app_installs_last_seen_idx on app_installs (last_seen desc);
create index if not exists app_installs_first_seen_idx on app_installs (first_seen desc);

-- One row per install per day it was used: daily active users over time.
create table if not exists app_install_days (
  install_id text not null,
  day date not null,
  tier text not null default 'free',
  primary key (install_id, day)
);
create index if not exists app_install_days_day_idx on app_install_days (day);

-- Only the website's server (service role) reads or writes these.
alter table app_installs enable row level security;
alter table app_install_days enable row level security;

create or replace function record_app_ping(
  p_install_id text, p_version text, p_os text, p_lang text, p_tier text, p_country text
) returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into app_installs (install_id, version, os, lang, tier, country)
  values (p_install_id, p_version, p_os, p_lang, p_tier, p_country)
  on conflict (install_id) do update set
    last_seen = now(),
    version = excluded.version,
    os = excluded.os,
    lang = excluded.lang,
    tier = excluded.tier,
    country = coalesce(excluded.country, app_installs.country),
    pings = app_installs.pings + 1;

  insert into app_install_days (install_id, day, tier)
  values (p_install_id, (now() at time zone 'utc')::date, p_tier)
  on conflict (install_id, day) do update set tier = excluded.tier;
end;
$$;

-- Daily active installs for the last p_days days (admin chart).
create or replace function app_usage_daily(p_days integer default 30)
returns table (day date, total bigint, pro bigint)
language sql
stable
security definer
set search_path = public
as $$
  select d.day::date,
         count(a.install_id) as total,
         count(a.install_id) filter (where a.tier = 'pro') as pro
  from generate_series((now() at time zone 'utc')::date - (p_days - 1), (now() at time zone 'utc')::date, interval '1 day') as d(day)
  left join app_install_days a on a.day = d.day::date
  group by d.day
  order by d.day;
$$;

-- Counts by a column among installs active in the last p_days days.
create or replace function app_usage_breakdown(p_column text, p_days integer default 30)
returns table (value text, installs bigint)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if p_column not in ('version', 'os', 'lang', 'country', 'tier') then
    raise exception 'unsupported column';
  end if;
  return query execute format(
    'select coalesce(%I, ''unknown'')::text, count(*) from app_installs where last_seen >= now() - make_interval(days => $1) group by 1 order by 2 desc limit 50',
    p_column
  ) using p_days;
end;
$$;

revoke all on function record_app_ping(text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function app_usage_daily(integer) from public, anon, authenticated;
revoke all on function app_usage_breakdown(text, integer) from public, anon, authenticated;

