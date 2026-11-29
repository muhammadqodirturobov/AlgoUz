-- AlgoUZ Migration 0002: Harden profiles role security & table grants
-- Non-recursive UPDATE RLS policy + SECURITY INVOKER BEFORE UPDATE trigger + least-privilege grants.
-- Do NOT modify 0001_initial_schema.sql (already applied).

-- ─────────────────────────────────────────────────────────────────────────────
-- 1. Replace self-referencing profiles UPDATE policy with non-recursive policy
-- ─────────────────────────────────────────────────────────────────────────────
drop policy if exists "profiles_update_own_non_privileged" on public.profiles;
drop policy if exists "profiles_update_own" on public.profiles;

create policy "profiles_update_own"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ─────────────────────────────────────────────────────────────────────────────
-- 2. Trigger-based role immutability (SECURITY INVOKER so current_user is the caller)
-- ─────────────────────────────────────────────────────────────────────────────
create or replace function public.prevent_profile_role_change()
returns trigger
language plpgsql
security invoker
set search_path = public
as $$
declare
  jwt_role text := coalesce(
    nullif(current_setting('request.jwt.claim.role', true), ''),
    (nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role')
  );
begin
  if new.role is distinct from old.role then
    if current_user in ('postgres', 'supabase_admin', 'service_role')
       or jwt_role = 'service_role' then
      return new;
    end if;

    raise exception 'Insufficient privileges: cannot modify profile role'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_profiles_prevent_role_escalation on public.profiles;
create trigger trg_profiles_prevent_role_escalation
  before update on public.profiles
  for each row
  execute function public.prevent_profile_role_change();

-- Revoking direct EXECUTE prevents RPC invocation without affecting trigger firing.
revoke all on function public.prevent_profile_role_change() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;

-- ─────────────────────────────────────────────────────────────────────────────
-- 3. Least-privilege table grants across all 4 user-owned tables
-- ─────────────────────────────────────────────────────────────────────────────
revoke all on table
  public.profiles,
  public.user_problems,
  public.practice_submissions,
  public.practice_drafts
from anon;

revoke all on table
  public.profiles,
  public.user_problems,
  public.practice_submissions,
  public.practice_drafts
from authenticated;

grant select, insert, update on table public.profiles to authenticated;
grant select, insert, update, delete on table public.user_problems to authenticated;
grant select, insert on table public.practice_submissions to authenticated;
grant select, insert, update on table public.practice_drafts to authenticated;
