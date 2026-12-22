import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  claimLegacyPracticeProgress,
  claimLegacySavedProblems,
  discardLegacySavedProblems,
  getPracticeProgressKey,
  getSavedProblemsKey,
  getSystemDesignProgressKey,
  getInterviewProgressKey,
  hasLegacyPracticeProgress,
  hasLegacySavedProblems,
  isValidUserId,
  LEGACY_PRACTICE_KEY,
  LEGACY_SAVED_PROBLEMS_KEY,
  mergeUserProgressMaps,
  readScopedPracticeProgress,
  readScopedSavedProblems,
  readScopedSystemDesignProgress,
  readScopedInterviewProgress,
  SyncGenerationGuard,
  writeScopedPracticeProgress,
  writeScopedSavedProblems,
  writeScopedSystemDesignProgress,
  writeScopedInterviewProgress,
  getDsaLessonsProgressKey,
  readScopedDsaLessonsProgress,
  writeScopedDsaLessonsProgress,
} from "../src/lib/storageIsolation.ts";
import {
  DSA_GUIDED_LESSONS,
  getAdjacentDsaLessons,
  getDsaLesson,
} from "../src/lib/dsa/lessons.ts";
import { INTERVIEW_QUESTIONS } from "../src/lib/interview/questions.ts";
import { CODING_INTERVIEW_SETS } from "../src/lib/interview/tracks.ts";
import { getCatalogItemBySlug } from "../src/lib/practice/catalog.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null;
    },
    setItem(key, value) {
      store.set(key, String(value));
    },
    removeItem(key) {
      store.delete(key);
    },
  };
}

test("Multi-user practice progress isolation: A saves -> signs out -> B signs in -> A recovers", () => {
  const storage = createMemoryStorage();
  const userA = "11111111-1111-1111-1111-111111111111";
  const userB = "22222222-2222-2222-2222-222222222222";

  writeScopedPracticeProgress(
    userA,
    {
      "two-sum-indices": {
        solved: true,
        attempts: 2,
        lastVerdict: "accepted",
        savedCode: "def two_sum(nums, target): return [0, 1]",
        updatedAt: "2026-11-29T10:00:00.000Z",
      },
    },
    storage
  );

  assert.deepEqual(readScopedPracticeProgress(null, storage), {});
  const userBLocal = readScopedPracticeProgress(userB, storage);
  assert.deepEqual(userBLocal, {});
  const { merged: userBMerged, rowsToUpsert: userBUpserts } = mergeUserProgressMaps(
    userBLocal,
    []
  );
  assert.deepEqual(userBMerged, {});
  assert.deepEqual(userBUpserts, []);

  const userARecovered = readScopedPracticeProgress(userA, storage);
  assert.equal(userARecovered["two-sum-indices"]?.solved, true);
  assert.equal(userARecovered["two-sum-indices"]?.attempts, 2);
});

test("Saved AI problems remain isolated across User A, Guest, and User B", () => {
  const storage = createMemoryStorage();
  const userA = "user-a";
  const userB = "user-b";

  writeScopedSavedProblems(
    userA,
    [{ id: "1", title: "User A Kadane", mode: "problem", createdAt: "2026-11-29T10:00:00Z" }],
    storage
  );

  assert.deepEqual(readScopedSavedProblems(null, storage), []);
  assert.deepEqual(readScopedSavedProblems(userB, storage), []);
  assert.equal(readScopedSavedProblems(userA, storage).length, 1);
  assert.equal(readScopedSavedProblems(userA, storage)[0].title, "User A Kadane");
});

test("Rapid account switching prevents stale async writes via SyncGenerationGuard", () => {
  const guard = new SyncGenerationGuard();
  const userA = "user-a";
  const userB = "user-b";

  const genA = guard.switchUser(userA);
  assert.equal(guard.isCurrent(genA, userA), true);

  guard.switchUser(null);
  const genB = guard.switchUser(userB);

  assert.equal(guard.isCurrent(genA, userA), false);
  assert.equal(guard.isCurrent(genA, userB), false);
  assert.equal(guard.isCurrent(genB, userB), true);
});

test("Invalid user IDs are rejected and never silently fall back to guest storage", () => {
  assert.equal(isValidUserId("11111111-1111-1111-1111-111111111111"), true);
  assert.equal(isValidUserId("user-a"), true);
  assert.equal(isValidUserId(""), false);
  assert.equal(isValidUserId("   "), false);
  assert.equal(isValidUserId("../guest"), false);
  assert.equal(isValidUserId("user id"), false);

  for (const badId of ["", "   ", "../guest", "user id"]) {
    assert.throws(() => getPracticeProgressKey(badId), /Invalid authenticated user ID/);
    assert.throws(() => getSavedProblemsKey(badId), /Invalid authenticated user ID/);
    assert.throws(() => claimLegacyPracticeProgress(badId, createMemoryStorage()), /Invalid authenticated user ID/);
    assert.throws(() => claimLegacySavedProblems(badId, createMemoryStorage()), /Invalid authenticated user ID/);
  }
});

test("Legacy saved problems require explicit import/discard and never transfer automatically", () => {
  const storage = createMemoryStorage();
  const userA = "user-a";
  const userB = "user-b";

  storage.setItem(
    LEGACY_SAVED_PROBLEMS_KEY,
    JSON.stringify([{ id: "legacy-1", title: "Legacy Analysis", mode: "problem" }])
  );

  assert.equal(hasLegacySavedProblems(storage), true);
  assert.deepEqual(readScopedSavedProblems(userA, storage), []);
  assert.deepEqual(readScopedSavedProblems(userB, storage), []);

  // Explicit claim by User A transfers only to User A; User B still sees nothing
  const claimedA = claimLegacySavedProblems(userA, storage);
  assert.equal(claimedA.length, 1);
  assert.equal(hasLegacySavedProblems(storage), false);
  assert.deepEqual(readScopedSavedProblems(userB, storage), []);

  // Explicit discard removes legacy data without touching User A
  storage.setItem(
    LEGACY_SAVED_PROBLEMS_KEY,
    JSON.stringify([{ id: "legacy-2", title: "Another Legacy", mode: "problem" }])
  );
  discardLegacySavedProblems(storage);
  assert.equal(hasLegacySavedProblems(storage), false);
  assert.equal(readScopedSavedProblems(userA, storage).length, 1);
});

test("usePracticeProgress checks Supabase error on legacy import and preserves local data on failure", () => {
  const storage = createMemoryStorage();
  const userA = "11111111-1111-1111-1111-111111111111";

  storage.setItem(
    LEGACY_PRACTICE_KEY,
    JSON.stringify({
      "count-vowels": {
        solved: true,
        attempts: 1,
        lastVerdict: "accepted",
        savedCode: "def count_vowels(s): return 0",
        updatedAt: "2026-11-28T10:00:00.000Z",
      },
    })
  );

  assert.equal(hasLegacyPracticeProgress(storage), true);
  const claimed = claimLegacyPracticeProgress(userA, storage);
  assert.equal(claimed["count-vowels"]?.solved, true);
  assert.equal(readScopedPracticeProgress(userA, storage)["count-vowels"]?.solved, true);

  // Verify hook implementation explicitly checks `if (error)` before reporting synced and exposes retrySync
  const hookSrc = fs.readFileSync(
    path.join(ROOT, "src/lib/practice/usePracticeProgress.ts"),
    "utf8"
  );
  assert.match(hookSrc, /const \{ error \} = await supabase[\s\S]*?\.from\("practice_drafts"\)/);
  assert.match(hookSrc, /if \(error\) \{\s*setSyncStatus\("offline_error"\);\s*return false;\s*\}/);
  assert.match(hookSrc, /retrySync/);
});

test("System Design progress remains isolated across User A, Guest, and User B", () => {
  const storage = createMemoryStorage();
  const userA = "11111111-1111-1111-1111-111111111111";
  const userB = "22222222-2222-2222-2222-222222222222";

  writeScopedSystemDesignProgress(
    userA,
    {
      completedLessons: ["what-is-system-design", "scalability"],
      completedCaseStudies: ["url-shortener"],
      lastVisitedId: "url-shortener",
      updatedAt: "2026-11-29T12:00:00.000Z",
    },
    storage
  );

  assert.deepEqual(readScopedSystemDesignProgress(null, storage).completedLessons, []);
  assert.deepEqual(readScopedSystemDesignProgress(userB, storage).completedLessons, []);
  assert.equal(readScopedSystemDesignProgress(userA, storage).completedLessons.length, 2);
  assert.equal(readScopedSystemDesignProgress(userA, storage).completedCaseStudies[0], "url-shortener");
  assert.throws(() => getSystemDesignProgressKey("   "), /Invalid authenticated user ID/);
});

test("Interview progress isolation and question/coding-set integrity", () => {
  const storage = createMemoryStorage();
  const userA = "11111111-1111-1111-1111-111111111111";
  const userB = "22222222-2222-2222-2222-222222222222";

  writeScopedInterviewProgress(
    userA,
    {
      reviewedQuestionIds: ["pf-value-vs-reference"],
      completedTracks: ["fundamentals"],
      mockInterviewsCompleted: 1,
      lastVisitedTrack: "fundamentals",
      updatedAt: "2026-11-29T12:00:00.000Z",
    },
    storage
  );

  assert.deepEqual(readScopedInterviewProgress(null, storage).reviewedQuestionIds, []);
  assert.deepEqual(readScopedInterviewProgress(userB, storage).reviewedQuestionIds, []);
  assert.equal(readScopedInterviewProgress(userA, storage).mockInterviewsCompleted, 1);
  assert.throws(() => getInterviewProgressKey("   "), /Invalid authenticated user ID/);

  assert.ok(INTERVIEW_QUESTIONS.length >= 30, "Expected at least 30 interview questions");
  for (const set of CODING_INTERVIEW_SETS) {
    for (const slug of set.slugs) {
      assert.ok(getCatalogItemBySlug(slug), `Missing practice problem for slug: ${slug}`);
    }
  }
});

test("Guided DSA 6-lesson progression and account-scoped lesson completion persistence", () => {
  assert.equal(DSA_GUIDED_LESSONS.length, 6);
  for (let i = 0; i < DSA_GUIDED_LESSONS.length; i++) {
    const lesson = DSA_GUIDED_LESSONS[i];
    assert.equal(lesson.order, i + 1);
    assert.ok(getDsaLesson(lesson.slug));
    assert.ok(getCatalogItemBySlug(lesson.slug));
    for (const pre of lesson.prerequisites) {
      assert.ok(getDsaLesson(pre), `Unknown prerequisite ${pre}`);
    }
  }

  const firstAdj = getAdjacentDsaLessons("two-sum-indices");
  assert.equal(firstAdj.prev, null);
  assert.equal(firstAdj.next?.slug, "binary-search-index");

  const lastAdj = getAdjacentDsaLessons("climbing-stairs-ways");
  assert.equal(lastAdj.prev?.slug, "merge-overlapping-intervals");
  assert.equal(lastAdj.next, null);

  // Scoped storage isolation across User A, Guest, and User B
  const storage = createMemoryStorage();
  const userA = "user-aaa-111";
  const userB = "user-bbb-222";

  writeScopedDsaLessonsProgress(
    userA,
    {
      completedSlugs: ["two-sum-indices", "binary-search-index"],
      lastLessonSlug: "binary-search-index",
    },
    storage
  );

  assert.deepEqual(readScopedDsaLessonsProgress(null, storage).completedSlugs, []);
  assert.deepEqual(readScopedDsaLessonsProgress(userB, storage).completedSlugs, []);
  const loadedA = readScopedDsaLessonsProgress(userA, storage);
  assert.deepEqual(loadedA.completedSlugs, ["two-sum-indices", "binary-search-index"]);
  assert.equal(loadedA.lastLessonSlug, "binary-search-index");
  assert.throws(() => getDsaLessonsProgressKey("   "), /Invalid authenticated user ID/);
});
