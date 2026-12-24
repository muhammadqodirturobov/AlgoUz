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
import {
  buildPracticeAuthHref,
  consumePendingFirstSolve,
  FREE_PRACTICE_PROBLEM_SLUG,
  isFreePracticeSlug,
  isGatedPracticePath,
  NEXT_AFTER_FIRST_PROBLEM_PATH,
  readPendingFirstSolve,
  savePendingFirstSolve,
} from "../src/lib/practice/accessGate.ts";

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

test("Regression: usePracticeProgress cancels pending draft debounce on submit, preserves solved/attempts on reset, and uses collision-resistant attempt IDs", () => {
  const hookSrc = fs.readFileSync(
    path.join(ROOT, "src/lib/practice/usePracticeProgress.ts"),
    "utf8"
  );

  // #2: recordSubmission must cancel pending debounced draft timer before upserting
  const recStart = hookSrc.indexOf("const recordSubmission = useCallback(");
  const saveStart = hookSrc.indexOf("const saveDraftCode = useCallback(");
  assert.ok(recStart > 0 && saveStart > recStart);
  const recordBody = hookSrc.slice(recStart, saveStart);
  assert.match(recordBody, /clearTimeout\(draftTimersRef\.current\[slug\]\)/);
  assert.match(recordBody, /delete draftTimersRef\.current\[slug\]/);

  // #7: clearDraftCode cancels debounce and deletes savedCode while keeping solved/attempts
  const clearStart = hookSrc.indexOf("const clearDraftCode = useCallback(");
  assert.ok(clearStart > saveStart);
  const clearBody = hookSrc.slice(clearStart, hookSrc.indexOf("const syncDraftMapToSupabase ="));
  assert.match(clearBody, /clearTimeout\(draftTimersRef\.current\[slug\]\)/);
  assert.match(clearBody, /savedCode:\s*undefined/);
  assert.match(clearBody, /existing\.solved \|\| existing\.attempts > 0/);
  assert.match(clearBody, /client_reported_solved:\s*existing\.solved/);
  assert.match(clearBody, /client_attempts:\s*existing\.attempts/);

  // #13: collision-resistant attempt ID helper (not bare millisecond timestamp)
  assert.match(hookSrc, /export function createClientAttemptId\(slug: string\)/);
  assert.match(hookSrc, /crypto\?\.randomUUID\?\.\(\)/);
  assert.match(recordBody, /createClientAttemptId\(slug\)/);

  // #5: PracticeCatalog & ProblemWorkspace surface syncStatus and retrySync
  const catalogSrc = fs.readFileSync(
    path.join(ROOT, "src/components/practice/PracticeCatalog.tsx"),
    "utf8"
  );
  const wsSrc = fs.readFileSync(
    path.join(ROOT, "src/components/practice/ProblemWorkspace.tsx"),
    "utf8"
  );
  assert.match(catalogSrc, /syncStatus === "offline_error"/);
  assert.match(catalogSrc, /onClick=\{retrySync\}/);
  assert.match(catalogSrc, /divide-\[var\(--border-hairline\)\]/);
  assert.doesNotMatch(catalogSrc, /divide-\[#242933\]/);
  assert.doesNotMatch(catalogSrc, /text-amber-100/);

  assert.match(wsSrc, /syncStatus === "offline_error"/);
  assert.match(wsSrc, /onClick=\{retrySync\}/);
  // #1: failure colors must use rose, never emerald
  assert.doesNotMatch(wsSrc, /"text-emerald-300"\s*\n\s*:\s*"text-emerald-300"/);
  assert.match(wsSrc, /res\.error && \(\s*<div className="text-rose-300">/);
  // #6: study guide lazy-load catch + dedicated loading label + retry
  assert.match(wsSrc, /loadStudyGuideForProblem\(problem\.category, problem\.slug\)[\s\S]*?\.catch\(/);
  assert.match(wsSrc, /practiceLab\.flagship\.learning\.loadingGuide/);
  assert.match(wsSrc, /practiceLab\.flagship\.learning\.retryLoad/);
  // #7: reset clears draft badge when starter code is active
  assert.match(wsSrc, /clearDraftCode\(problem\.slug\)/);
  assert.match(wsSrc, /savedCode !== problem\.starterCode/);
  // #10: lifted revealed hint count passed to Problem, legacy ProblemLearningGuide, and ProblemStudyGuideView
  assert.match(wsSrc, /<ProgressiveHintsPanel[\s\S]*?revealedCount=\{revealedHintsCount\}[\s\S]*?onRevealCountChange=\{handleRevealHintsChange\}/);
  assert.match(wsSrc, /<ProblemLearningGuide[\s\S]*?revealedHintsCount=\{revealedHintsCount\}[\s\S]*?onRevealHintsChange=\{handleRevealHintsChange\}/);
  assert.match(wsSrc, /<ProblemStudyGuideView[\s\S]*?revealedHintsCount=\{revealedHintsCount\}[\s\S]*?onRevealHintsChange=\{handleRevealHintsChange\}/);
  const legacyGuideSrc = fs.readFileSync(
    path.join(ROOT, "src/components/practice/ProblemLearningGuide.tsx"),
    "utf8"
  );
  assert.match(legacyGuideSrc, /revealedHintsCount\?:\s*number/);
  assert.match(legacyGuideSrc, /onRevealHintsChange\?:\s*\(next:\s*number\)\s*=>\s*void/);
  assert.match(
    legacyGuideSrc,
    /<ProgressiveHintsPanel[\s\S]*?revealedCount=\{revealedHintsCount\}[\s\S]*?onRevealCountChange=\{onRevealHintsChange\}/
  );
  // #9: no shadowed duplicate extraTopics inside sampleCases.map
  assert.equal((wsSrc.match(/const extraTopics =/g) || []).length, 1);
});

test("First-problem access gate allows only #1 publicly and hands off accepted solve once", () => {
  assert.equal(isFreePracticeSlug(FREE_PRACTICE_PROBLEM_SLUG), true);
  assert.equal(isFreePracticeSlug("count-vowels"), false);

  assert.equal(isGatedPracticePath("/practice"), false);
  assert.equal(isGatedPracticePath("/practice/"), false);
  assert.equal(isGatedPracticePath("/practice/sum-of-positives"), false);
  assert.equal(isGatedPracticePath("/practice/sum-of-positives/"), false);
  assert.equal(isGatedPracticePath("/practice/count-vowels"), true);
  assert.equal(isGatedPracticePath("/practice/knapsack-max-value"), true);

  assert.equal(
    buildPracticeAuthHref("signup", NEXT_AFTER_FIRST_PROBLEM_PATH, "first_solve"),
    "/login?mode=signup&next=%2Fpractice%2Fcount-vowels&reason=first_solve"
  );
  assert.equal(
    buildPracticeAuthHref("signin", "/practice/two-sum-indices", "unlock_practice"),
    "/login?next=%2Fpractice%2Ftwo-sum-indices&reason=unlock_practice"
  );

  // One-shot handoff: saved once, consumed once, never leaked to next user
  const storage = createMemoryStorage();
  savePendingFirstSolve(
    {
      attempts: 2,
      savedCode: "def sum_positives(nums): return sum(x for x in nums if x > 0)",
      updatedAt: "2026-12-24T04:00:00.000Z",
    },
    storage
  );
  assert.equal(readPendingFirstSolve(storage)?.solved, true);
  assert.equal(readPendingFirstSolve(storage)?.attempts, 2);

  const consumed = consumePendingFirstSolve(storage);
  assert.equal(consumed?.slug, "sum-of-positives");
  assert.equal(consumed?.solved, true);
  assert.equal(consumePendingFirstSolve(storage), null);

  // Locale parity for common.json authFlow banners across uz, ru, en
  for (const lang of ["uz", "ru", "en"]) {
    const common = JSON.parse(
      fs.readFileSync(path.join(ROOT, `src/locales/${lang}/common.json`), "utf8")
    );
    assert.ok(common.authFlow.firstSolveBanner?.trim());
    assert.ok(common.authFlow.unlockPracticeBanner?.trim());
  }

  // Verify ProblemWorkspace triggers gate strictly on !user && id === 1 && submit && accepted
  const wsSrc = fs.readFileSync(
    path.join(ROOT, "src/components/practice/ProblemWorkspace.tsx"),
    "utf8"
  );
  assert.match(wsSrc, /!userRef\.current\s*&&\s*problem\.id === FREE_PRACTICE_PROBLEM_ID\s*&&\s*result\.mode === "submit"\s*&&\s*result\.verdict === "accepted"/);
  assert.match(wsSrc, /savePendingFirstSolve\(/);
  assert.match(wsSrc, /sessionStorage\.setItem\(FIRST_SOLVE_DISMISSED_SESSION_KEY,\s*"1"\)/);
  assert.match(wsSrc, /!firstSolveDismissedRef\.current\s*&&\s*!isFirstSolveDismissedForSession\(\)/);

  // Verify proxy gates /practice/<slug> except #1
  const proxySrc = fs.readFileSync(path.join(ROOT, "src/proxy.ts"), "utf8");
  assert.match(proxySrc, /isGatedPracticePath\(pathname\)/);

  // Verify FirstSolveSignupModal manages focus (initial, Tab/Shift+Tab trap, restore on close)
  const modalSrc = fs.readFileSync(
    path.join(ROOT, "src/components/practice/FirstSolveSignupModal.tsx"),
    "utf8"
  );
  assert.match(modalSrc, /previousFocusRef\.current\s*=\s*document\.activeElement instanceof HTMLElement/);
  assert.match(modalSrc, /const initialTarget = primaryCtaRef\.current \?\? getFocusable\(\)\[0\]/);
  assert.match(modalSrc, /initialTarget\?\.focus\(\)/);
  assert.match(modalSrc, /if \(e\.key !== "Tab"\) return;/);
  assert.match(modalSrc, /if \(e\.shiftKey\)[\s\S]*?last\.focus\(\)/);
  assert.match(modalSrc, /first\.focus\(\)/);
  assert.match(modalSrc, /if \(prev && prev\.isConnected\) \{\s*prev\.focus\(\);\s*\}/);
  assert.match(modalSrc, /ref=\{primaryCtaRef\}/);
});
