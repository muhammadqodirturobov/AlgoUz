-- AlgoUZ Supabase Schema & Row-Level Security (RLS) Migration
-- Run in Supabase SQL Editor or via `supabase db push`

create extension if not exists pgcrypto;

-- ─────────────────────────────────────────────────────────────────────────────
-- Shared updated_at trigger function
-- ─────────────────────────────────────────────────────────────────────────────
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. profiles (user-owned profile; role is a privileged field)
-- ─────────────────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  preferred_lang text not null default 'uz' check (preferred_lang in ('uz', 'ru', 'en')),
  role text not null default 'student' check (role in ('student', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own_student" on public.profiles;
create policy "profiles_insert_own_student"
  on public.profiles
  for insert
  to authenticated
  with check (auth.uid() = id and role = 'student');

drop policy if exists "profiles_update_own_non_privileged" on public.profiles;
create policy "profiles_update_own_non_privileged"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

-- Auto-create profile row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, display_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'name', split_part(coalesce(new.email, ''), '@', 1)),
    'student'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. user_problems (AI Problem Solver saved analyses)
-- ─────────────────────────────────────────────────────────────────────────────
create table if not exists public.user_problems (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  mode text not null default 'problem' check (mode in ('problem', 'code')),
  content text,
  test_case text,
  algorithm_name text,
  analysis_json jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_user_problems_user_created
  on public.user_problems (user_id, created_at desc);

drop trigger if exists trg_user_problems_updated_at on public.user_problems;
create trigger trg_user_problems_updated_at
  before update on public.user_problems
  for each row execute function public.set_updated_at();

alter table public.user_problems enable row level security;

drop policy if exists "user_problems_select_own" on public.user_problems;
create policy "user_problems_select_own"
  on public.user_problems
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "user_problems_insert_own" on public.user_problems;
create policy "user_problems_insert_own"
  on public.user_problems
  for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "user_problems_update_own" on public.user_problems;
create policy "user_problems_update_own"
  on public.user_problems
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "user_problems_delete_own" on public.user_problems;
create policy "user_problems_delete_own"
  on public.user_problems
  for delete
  to authenticated
  using (auth.uid() = user_id);

-- ─────────────────────────────────────────────────────────────────────────────
-- 3. practice_submissions (client-evaluated practice attempt history)
--    Note: is_server_verified is enforced false for client writes so
--    client-generated Pyodide verdicts are never trusted as server-verified.
-- ─────────────────────────────────────────────────────────────────────────────
create table if not exists public.practice_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_slug text not null check (char_length(problem_slug) > 0),
  source_code text not null,
  client_reported_status text not null default 'unverified' check (
    client_reported_status in (
      'unverified',
      'accepted',
      'wrong_answer',
      'runtime_error',
      'syntax_error',
      'timeout'
    )
  ),
  client_passed_count integer not null default 0 check (client_passed_count >= 0),
  client_total_count integer not null default 0 check (client_total_count >= 0),
  is_server_verified boolean not null default false,
  client_attempt_id text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint practice_submissions_counts_valid check (client_passed_count <= client_total_count),
  constraint practice_submissions_user_attempt_unique unique (user_id, client_attempt_id)
);

create index if not exists idx_practice_submissions_user_created
  on public.practice_submissions (user_id, created_at desc);

create index if not exists idx_practice_submissions_user_slug
  on public.practice_submissions (user_id, problem_slug);

drop trigger if exists trg_practice_submissions_updated_at on public.practice_submissions;
create trigger trg_practice_submissions_updated_at
  before update on public.practice_submissions
  for each row execute function public.set_updated_at();

alter table public.practice_submissions enable row level security;

drop policy if exists "practice_submissions_select_own" on public.practice_submissions;
create policy "practice_submissions_select_own"
  on public.practice_submissions
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "practice_submissions_insert_own_unverified" on public.practice_submissions;
create policy "practice_submissions_insert_own_unverified"
  on public.practice_submissions
  for insert
  to authenticated
  with check (auth.uid() = user_id and is_server_verified = false);

-- ─────────────────────────────────────────────────────────────────────────────
-- 4. practice_drafts (per-problem synced draft code & client-reported summary)
-- ─────────────────────────────────────────────────────────────────────────────
create table if not exists public.practice_drafts (
  user_id uuid not null references auth.users(id) on delete cascade,
  problem_slug text not null check (char_length(problem_slug) > 0),
  draft_code text not null default '',
  client_reported_solved boolean not null default false,
  client_attempts integer not null default 0 check (client_attempts >= 0),
  client_last_verdict text check (
    client_last_verdict is null or client_last_verdict in (
      'idle',
      'accepted',
      'wrong_answer',
      'runtime_error',
      'syntax_error',
      'timeout'
    )
  ),
  is_server_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, problem_slug)
);

drop trigger if exists trg_practice_drafts_updated_at on public.practice_drafts;
create trigger trg_practice_drafts_updated_at
  before update on public.practice_drafts
  for each row execute function public.set_updated_at();

alter table public.practice_drafts enable row level security;

drop policy if exists "practice_drafts_select_own" on public.practice_drafts;
create policy "practice_drafts_select_own"
  on public.practice_drafts
  for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "practice_drafts_insert_own_unverified" on public.practice_drafts;
create policy "practice_drafts_insert_own_unverified"
  on public.practice_drafts
  for insert
  to authenticated
  with check (auth.uid() = user_id and is_server_verified = false);

drop policy if exists "practice_drafts_update_own_unverified" on public.practice_drafts;
create policy "practice_drafts_update_own_unverified"
  on public.practice_drafts
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id and is_server_verified = false);
