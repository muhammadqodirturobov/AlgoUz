import type { ProblemProgressEntry } from "@/lib/practice/types";

export const FREE_PRACTICE_PROBLEM_ID = 1;
export const FREE_PRACTICE_PROBLEM_SLUG = "sum-of-positives";
export const NEXT_AFTER_FIRST_PROBLEM_SLUG = "count-vowels";
export const NEXT_AFTER_FIRST_PROBLEM_PATH = `/practice/${NEXT_AFTER_FIRST_PROBLEM_SLUG}`;
export const PENDING_FIRST_SOLVE_KEY = "algouz_pending_first_solve_v1";

export interface PendingFirstSolveRecord {
  slug: typeof FREE_PRACTICE_PROBLEM_SLUG;
  solved: true;
  attempts: number;
  lastVerdict: "accepted";
  savedCode: string;
  updatedAt: string;
}

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

function defaultStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function isFreePracticeSlug(slug: string): boolean {
  return slug === FREE_PRACTICE_PROBLEM_SLUG;
}

export function isFreePracticeProblemId(id: number): boolean {
  return id === FREE_PRACTICE_PROBLEM_ID;
}

/**
 * Returns true for any /practice/<slug> route other than the catalog root
 * and the single free starter problem (#1 sum-of-positives).
 */
export function isGatedPracticePath(pathname: string): boolean {
  if (!pathname.startsWith("/practice/")) return false;
  const trimmed = pathname.replace(/\/+$/, "");
  if (trimmed === "/practice") return false;
  const rest = trimmed.slice("/practice/".length);
  if (!rest) return false;
  const slug = rest.split("/")[0];
  return !isFreePracticeSlug(slug);
}

export function buildPracticeAuthHref(
  mode: "signin" | "signup",
  nextPath: string = NEXT_AFTER_FIRST_PROBLEM_PATH,
  reason: "first_solve" | "unlock_practice" = "first_solve"
): string {
  const params = new URLSearchParams();
  if (mode === "signup") params.set("mode", "signup");
  params.set("next", nextPath);
  params.set("reason", reason);
  return `/login?${params.toString()}`;
}

export function savePendingFirstSolve(
  entry: Pick<ProblemProgressEntry, "attempts" | "savedCode" | "updatedAt">,
  storage: StorageLike | null = defaultStorage()
): void {
  if (!storage) return;
  const record: PendingFirstSolveRecord = {
    slug: FREE_PRACTICE_PROBLEM_SLUG,
    solved: true,
    attempts: Math.max(1, entry.attempts || 1),
    lastVerdict: "accepted",
    savedCode: entry.savedCode ?? "",
    updatedAt: entry.updatedAt || new Date().toISOString(),
  };
  try {
    storage.setItem(PENDING_FIRST_SOLVE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function readPendingFirstSolve(
  storage: StorageLike | null = defaultStorage()
): PendingFirstSolveRecord | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(PENDING_FIRST_SOLVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PendingFirstSolveRecord>;
    if (
      parsed.slug !== FREE_PRACTICE_PROBLEM_SLUG ||
      parsed.solved !== true ||
      parsed.lastVerdict !== "accepted"
    ) {
      return null;
    }
    return {
      slug: FREE_PRACTICE_PROBLEM_SLUG,
      solved: true,
      attempts: Math.max(1, Number(parsed.attempts) || 1),
      lastVerdict: "accepted",
      savedCode: typeof parsed.savedCode === "string" ? parsed.savedCode : "",
      updatedAt:
        typeof parsed.updatedAt === "string"
          ? parsed.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

/**
 * One-shot consumption: reads and immediately removes the pending first-solve
 * handoff record so subsequent accounts on the same browser never inherit it.
 */
export function consumePendingFirstSolve(
  storage: StorageLike | null = defaultStorage()
): PendingFirstSolveRecord | null {
  const record = readPendingFirstSolve(storage);
  if (!storage) return record;
  try {
    storage.removeItem(PENDING_FIRST_SOLVE_KEY);
  } catch {
    // Ignore
  }
  return record;
}
