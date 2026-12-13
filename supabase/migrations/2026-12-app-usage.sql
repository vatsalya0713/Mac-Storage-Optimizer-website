-- Run once in the Supabase SQL editor (safe to re-run).
-- Anonymous "this copy of MacDiskCleaner is in use" pings from the app
-- (Settings ▸ Privacy ▸ "Share anonymous usage count", on by default).
-- Stored per install: an anonymous ID (a salted hash, not the license
-- machine ID), app/macOS version, app language, Free or Pro and the country
-- from Vercel's edge header. No IP, name, email, file or path is stored.

set check_function_bodies = off;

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
