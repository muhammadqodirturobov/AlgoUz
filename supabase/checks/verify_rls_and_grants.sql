-- AlgoUZ RLS & Role-Escalation Verification Script
-- Run in Supabase SQL Editor AFTER applying 0002_harden_profile_role_security.sql.
-- Wrapped in BEGIN ... ROLLBACK so no test rows persist.

begin;

-- 1. Inspect current RLS policies on all 4 tables
select
  tablename,
  policyname,
  cmd,
  roles,
  qual,
  with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('profiles', 'user_problems', 'practice_submissions', 'practice_drafts')
order by tablename, policyname;

-- 2. Inspect table grants for anon and authenticated
select
  table_name,
  grantee,
  privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('profiles', 'user_problems', 'practice_submissions', 'practice_drafts')
  and grantee in ('anon', 'authenticated')
order by table_name, grantee, privilege_type;

-- 3. Seed two temporary auth.users rows (triggers handle_new_user -> role = 'student')
insert into auth.users (id, email)
values
  ('11111111-1111-1111-1111-111111111111', 'student_a@test.algouz.local'),
  ('22222222-2222-2222-2222-222222222222', 'student_b@test.algouz.local')
on conflict (id) do nothing;

-- Verify profile creation assigned 'student' role
do $$
declare
  r_a text;
  r_b text;
begin
  select role into r_a from public.profiles where id = '11111111-1111-1111-1111-111111111111';
  select role into r_b from public.profiles where id = '22222222-2222-2222-2222-222222222222';
  if r_a <> 'student' or r_b <> 'student' then
    raise exception 'Expected student role on creation, got % and %', r_a, r_b;
  end if;
  raise notice 'PASS: Profile creation assigned student role.';
end $$;

-- Switch to authenticated role as Student A
set local role authenticated;
set local "request.jwt.claims" = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';

-- Test 4a: Student A CAN update display_name
update public.profiles
set display_name = 'Student A Updated'
where id = '11111111-1111-1111-1111-111111111111';

-- Test 4b: Student A CAN update preferred_lang
update public.profiles
set preferred_lang = 'en'
where id = '11111111-1111-1111-1111-111111111111';

-- Test 5: Student A CANNOT escalate own role to 'admin'
do $$
begin
  begin
    update public.profiles
    set role = 'admin'
    where id = '11111111-1111-1111-1111-111111111111';
    raise exception 'SECURITY FAILURE: Student A was able to change role to admin!';
  exception
    when sqlstate '42501' then
      raise notice 'PASS: Own role escalation blocked with SQLSTATE 42501.';
  end;
end $$;

-- Test 6: Student A CANNOT change Student B's role or profile (0 rows updated)
do $$
declare
  affected int;
begin
  update public.profiles
  set role = 'admin', display_name = 'Hacked B'
  where id = '22222222-2222-2222-2222-222222222222';
  get diagnostics affected = row_count;
  if affected <> 0 then
    raise exception 'SECURITY FAILURE: Student A updated Student B profile (% rows)!', affected;
  end if;
  raise notice 'PASS: Cross-user profile/role update affected 0 rows.';
end $$;

-- Test 7: service_role CAN perform authorized role change
set local role service_role;
set local "request.jwt.claims" = '{"role":"service_role"}';
update public.profiles
set role = 'admin'
where id = '11111111-1111-1111-1111-111111111111';

-- Test 8: Trusted SQL administrator (postgres) CAN perform authorized role change
reset role;
set local "request.jwt.claims" = '';
update public.profiles
set role = 'student'
where id = '11111111-1111-1111-1111-111111111111';

rollback;
