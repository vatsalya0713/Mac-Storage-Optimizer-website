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
