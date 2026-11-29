import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const migration001 = fs.readFileSync(
  path.join(ROOT, "supabase/migrations/0001_initial_schema.sql"),
  "utf8"
);
const migration002 = fs.readFileSync(
  path.join(ROOT, "supabase/migrations/0002_harden_profile_role_security.sql"),
  "utf8"
);
const verifySql = fs.readFileSync(
  path.join(ROOT, "supabase/checks/verify_rls_and_grants.sql"),
  "utf8"
);

test("0001_initial_schema.sql remains intact (not rewritten)", () => {
  assert.match(migration001, /create table if not exists public\.profiles/);
  assert.match(migration001, /create table if not exists public\.user_problems/);
  assert.match(migration001, /create table if not exists public\.practice_submissions/);
  assert.match(migration001, /create table if not exists public\.practice_drafts/);
});

test("0002 replaces self-referencing UPDATE policy with non-recursive policy", () => {
  assert.match(
    migration002,
    /drop policy if exists "profiles_update_own_non_privileged" on public\.profiles;/
  );
  assert.match(
    migration002,
    /create policy "profiles_update_own"\s+on public\.profiles\s+for update\s+to authenticated\s+using \(auth\.uid\(\) = id\)\s+with check \(auth\.uid\(\) = id\);/i
  );

  const policyBlock = migration002.split("-- 2. Trigger-based")[0];
  assert.ok(
    !/select\s+.*from\s+public\.profiles/i.test(policyBlock),
    "profiles UPDATE policy must not query public.profiles"
  );
});

test("Regression: prevent_profile_role_change MUST be SECURITY INVOKER (never SECURITY DEFINER with current_user)", () => {
  const fnMatch = migration002.match(
    /create or replace function public\.prevent_profile_role_change\(\)[\s\S]*?\$\$;/i
  );
  assert.ok(fnMatch, "prevent_profile_role_change() function not found in 0002");
  const fnSql = fnMatch[0];

  assert.match(fnSql, /\bsecurity invoker\b/i);
  assert.doesNotMatch(
    fnSql,
    /\bsecurity definer\b/i,
    "SECURITY DEFINER with current_user would evaluate as function owner instead of caller"
  );
  assert.match(fnSql, /if new\.role is distinct from old\.role then/i);
  assert.match(fnSql, /errcode = '42501'/);
  assert.match(
    migration002,
    /create trigger trg_profiles_prevent_role_escalation\s+before update on public\.profiles/i
  );
});

test("0002 enforces least-privilege grants on all 4 tables", () => {
  assert.match(migration002, /from anon;/);
  assert.match(migration002, /grant select, insert, update on table public\.profiles to authenticated;/);
  assert.match(migration002, /grant select, insert, update, delete on table public\.user_problems to authenticated;/);
  assert.match(migration002, /grant select, insert on table public\.practice_submissions to authenticated;/);
  assert.match(migration002, /grant select, insert, update on table public\.practice_drafts to authenticated;/);
});

test("SQL verification script covers all role escalation, permitted updates, cross-user, service_role, and admin cases", () => {
  assert.match(verifySql, /from pg_policies/);
  assert.match(verifySql, /from information_schema\.role_table_grants/);
  assert.match(verifySql, /set display_name =/);
  assert.match(verifySql, /set preferred_lang =/);
  assert.match(verifySql, /set role = 'admin'/);
  assert.match(verifySql, /when sqlstate '42501'/);
  assert.match(verifySql, /set local role service_role/i);
  assert.match(verifySql, /reset role/i);
  assert.match(verifySql, /rollback;/i);
});
