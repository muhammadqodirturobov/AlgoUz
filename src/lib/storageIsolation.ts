import type { JudgeVerdict, PracticeProgressMap, ProblemProgressEntry } from "@/lib/practice/types";

export const LEGACY_PRACTICE_KEY = "algouz_practice_progress_v1";
export const LEGACY_SAVED_PROBLEMS_KEY = "algouz_saved_problems";
export const SYSTEM_DESIGN_PROGRESS_KEY = "algouz_system_design_progress_v1";
export const INTERVIEW_PROGRESS_KEY = "algouz_interview_progress_v1";

export interface SystemDesignProgressState {
  completedLessons: string[];
  completedCaseStudies: string[];
  lastVisitedId: string | null;
  updatedAt: string;
}

export const EMPTY_SYSTEM_DESIGN_PROGRESS: SystemDesignProgressState = {
  completedLessons: [],
  completedCaseStudies: [],
  lastVisitedId: null,
  updatedAt: "",
};

export interface InterviewProgressState {
  reviewedQuestionIds: string[];
  completedTracks: string[];
  mockInterviewsCompleted: number;
  lastVisitedTrack: string | null;
  updatedAt: string;
}

export const EMPTY_INTERVIEW_PROGRESS: InterviewProgressState = {
  reviewedQuestionIds: [],
  completedTracks: [],
  mockInterviewsCompleted: 0,
  lastVisitedTrack: null,
  updatedAt: "",
};

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface RemoteDraftRow {
  problem_slug: string;
  draft_code: string;
  client_reported_solved: boolean;
  client_attempts: number;
  client_last_verdict: JudgeVerdict | null;
  updated_at: string;
}

function defaultStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

const SAFE_USER_ID_RE = /^[A-Za-z0-9_-]{3,128}$/;

export function isValidUserId(userId: unknown): userId is string {
  return typeof userId === "string" && SAFE_USER_ID_RE.test(userId);
}

export function getPracticeProgressKey(userId: string | null): string {
  if (userId === null) {
    return `${LEGACY_PRACTICE_KEY}:guest`;
  }
  if (!isValidUserId(userId)) {
    throw new Error("Invalid authenticated user ID for scoped practice storage.");
  }
  return `${LEGACY_PRACTICE_KEY}:user:${userId}`;
}

export function getSavedProblemsKey(userId: string | null): string {
  if (userId === null) {
    return `${LEGACY_SAVED_PROBLEMS_KEY}:guest`;
  }
  if (!isValidUserId(userId)) {
    throw new Error("Invalid authenticated user ID for scoped saved-problems storage.");
  }
  return `${LEGACY_SAVED_PROBLEMS_KEY}:user:${userId}`;
}

export function getSystemDesignProgressKey(userId: string | null): string {
  if (userId === null) {
    return `${SYSTEM_DESIGN_PROGRESS_KEY}:guest`;
  }
  if (!isValidUserId(userId)) {
    throw new Error("Invalid authenticated user ID for scoped system-design storage.");
  }
  return `${SYSTEM_DESIGN_PROGRESS_KEY}:user:${userId}`;
}

export function readScopedSystemDesignProgress(
  userId: string | null,
  storage = defaultStorage()
): SystemDesignProgressState {
  const parsed = readJson<Partial<SystemDesignProgressState>>(
    getSystemDesignProgressKey(userId),
    {},
    storage
  );
  return {
    completedLessons: Array.isArray(parsed.completedLessons)
      ? parsed.completedLessons
      : [],
    completedCaseStudies: Array.isArray(parsed.completedCaseStudies)
      ? parsed.completedCaseStudies
      : [],
    lastVisitedId:
      typeof parsed.lastVisitedId === "string" ? parsed.lastVisitedId : null,
    updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
  };
}

export function writeScopedSystemDesignProgress(
  userId: string | null,
  state: SystemDesignProgressState,
  storage = defaultStorage()
): void {
  writeJson(getSystemDesignProgressKey(userId), state, storage);
}

export function getInterviewProgressKey(userId: string | null): string {
  if (userId === null) {
    return `${INTERVIEW_PROGRESS_KEY}:guest`;
  }
  if (!isValidUserId(userId)) {
    throw new Error("Invalid authenticated user ID for scoped interview storage.");
  }
  return `${INTERVIEW_PROGRESS_KEY}:user:${userId}`;
}

export function readScopedInterviewProgress(
  userId: string | null,
  storage = defaultStorage()
): InterviewProgressState {
  const parsed = readJson<Partial<InterviewProgressState>>(
    getInterviewProgressKey(userId),
    {},
    storage
  );
  return {
    reviewedQuestionIds: Array.isArray(parsed.reviewedQuestionIds)
      ? parsed.reviewedQuestionIds
      : [],
    completedTracks: Array.isArray(parsed.completedTracks)
      ? parsed.completedTracks
      : [],
    mockInterviewsCompleted:
      typeof parsed.mockInterviewsCompleted === "number" &&
      parsed.mockInterviewsCompleted >= 0
        ? parsed.mockInterviewsCompleted
        : 0,
    lastVisitedTrack:
      typeof parsed.lastVisitedTrack === "string"
        ? parsed.lastVisitedTrack
        : null,
    updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : "",
  };
}

export function writeScopedInterviewProgress(
  userId: string | null,
  state: InterviewProgressState,
  storage = defaultStorage()
): void {
  writeJson(getInterviewProgressKey(userId), state, storage);
}

export const DSA_LESSONS_PROGRESS_KEY = "algouz_dsa_lessons_v1";

export interface DsaLessonsProgressState {
  completedSlugs: string[];
  lastLessonSlug: string | null;
}

export const EMPTY_DSA_LESSONS_PROGRESS: DsaLessonsProgressState = {
  completedSlugs: [],
  lastLessonSlug: null,
};

export function getDsaLessonsProgressKey(userId: string | null): string {
  if (userId === null) return `${DSA_LESSONS_PROGRESS_KEY}:guest`;
  if (!isValidUserId(userId)) {
    throw new Error(`Invalid authenticated user ID: ${String(userId)}`);
  }
  return `${DSA_LESSONS_PROGRESS_KEY}:user:${userId}`;
}

export function readScopedDsaLessonsProgress(
  userId: string | null,
  storage = defaultStorage()
): DsaLessonsProgressState {
  const parsed = readJson<Partial<DsaLessonsProgressState>>(
    getDsaLessonsProgressKey(userId),
    {},
    storage
  );
  return {
    completedSlugs: Array.isArray(parsed.completedSlugs)
      ? parsed.completedSlugs.filter((s): s is string => typeof s === "string")
      : [],
    lastLessonSlug:
      typeof parsed.lastLessonSlug === "string" ? parsed.lastLessonSlug : null,
  };
}

export function writeScopedDsaLessonsProgress(
  userId: string | null,
  state: DsaLessonsProgressState,
  storage = defaultStorage()
): void {
  writeJson(getDsaLessonsProgressKey(userId), state, storage);
}

function readJson<T>(key: string, fallback: T, storage = defaultStorage()): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T, storage = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export function readScopedPracticeProgress(
  userId: string | null,
  storage = defaultStorage()
): PracticeProgressMap {
  return readJson<PracticeProgressMap>(
    getPracticeProgressKey(userId),
    {},
    storage
  );
}

export function writeScopedPracticeProgress(
  userId: string | null,
  next: PracticeProgressMap,
  storage = defaultStorage()
): void {
  writeJson(getPracticeProgressKey(userId), next, storage);
}

export function readScopedSavedProblems<T>(
  userId: string | null,
  storage = defaultStorage()
): T[] {
  const data = readJson<T[]>(getSavedProblemsKey(userId), [], storage);
  return Array.isArray(data) ? data : [];
}

export function writeScopedSavedProblems<T>(
  userId: string | null,
  items: T[],
  storage = defaultStorage()
): void {
  writeJson(getSavedProblemsKey(userId), items, storage);
}

export function hasLegacyPracticeProgress(storage = defaultStorage()): boolean {
  if (!storage) return false;
  try {
    const raw = storage.getItem(LEGACY_PRACTICE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as PracticeProgressMap;
    return Boolean(parsed && typeof parsed === "object" && Object.keys(parsed).length > 0);
  } catch {
    return false;
  }
}

export function claimLegacyPracticeProgress(
  userId: string,
  storage = defaultStorage()
): PracticeProgressMap {
  if (!isValidUserId(userId)) {
    throw new Error("Invalid authenticated user ID for claiming legacy practice progress.");
  }
  if (!storage) {
    return readScopedPracticeProgress(userId, storage);
  }
  const legacy = readJson<PracticeProgressMap>(LEGACY_PRACTICE_KEY, {}, storage);
  const current = readScopedPracticeProgress(userId, storage);
  const merged: PracticeProgressMap = { ...current };

  for (const [slug, entry] of Object.entries(legacy)) {
    const existing = merged[slug];
    if (!existing) {
      merged[slug] = entry;
      continue;
    }
    const existingTs = Date.parse(existing.updatedAt || "0") || 0;
    const legacyTs = Date.parse(entry.updatedAt || "0") || 0;
    const preferExisting = existingTs >= legacyTs;
    merged[slug] = {
      solved: Boolean(existing.solved || entry.solved),
      attempts: Math.max(existing.attempts ?? 0, entry.attempts ?? 0),
      lastVerdict:
        existing.solved || entry.solved
          ? "accepted"
          : preferExisting
          ? existing.lastVerdict ?? entry.lastVerdict
          : entry.lastVerdict ?? existing.lastVerdict,
      savedCode: preferExisting
        ? existing.savedCode ?? entry.savedCode
        : entry.savedCode ?? existing.savedCode,
      updatedAt: preferExisting ? existing.updatedAt : entry.updatedAt,
    };
  }

  writeScopedPracticeProgress(userId, merged, storage);
  try {
    storage.removeItem(LEGACY_PRACTICE_KEY);
  } catch {
    // Ignore
  }
  return merged;
}

export function discardLegacyPracticeProgress(storage = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(LEGACY_PRACTICE_KEY);
  } catch {
    // Ignore
  }
}

export function hasLegacySavedProblems(storage = defaultStorage()): boolean {
  if (!storage) return false;
  try {
    const raw = storage.getItem(LEGACY_SAVED_PROBLEMS_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0;
  } catch {
    return false;
  }
}

export function claimLegacySavedProblems<T extends { title: string }>(
  userId: string,
  storage = defaultStorage()
): T[] {
  if (!isValidUserId(userId)) {
    throw new Error("Invalid authenticated user ID for claiming legacy saved problems.");
  }
  if (!storage) {
    return readScopedSavedProblems<T>(userId, storage);
  }
  const legacy = readJson<T[]>(LEGACY_SAVED_PROBLEMS_KEY, [], storage);
  const current = readScopedSavedProblems<T>(userId, storage);
  const merged = [
    ...current,
    ...(Array.isArray(legacy)
      ? legacy.filter((item) => !current.some((c) => c.title === item.title))
      : []),
  ].slice(0, 20);

  writeScopedSavedProblems(userId, merged, storage);
  try {
    storage.removeItem(LEGACY_SAVED_PROBLEMS_KEY);
  } catch {
    // Ignore
  }
  return merged;
}

export function discardLegacySavedProblems(storage = defaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(LEGACY_SAVED_PROBLEMS_KEY);
  } catch {
    // Ignore
  }
}

export function mergePracticeEntry(
  local: ProblemProgressEntry | undefined,
  remote: RemoteDraftRow | undefined
): ProblemProgressEntry | null {
  if (!local && !remote) return null;
  if (!remote) return local!;
  if (!local) {
    return {
      solved: remote.client_reported_solved,
      attempts: remote.client_attempts,
      lastVerdict: remote.client_last_verdict ?? undefined,
      savedCode: remote.draft_code || undefined,
      updatedAt: remote.updated_at,
    };
  }

  const localTs = Date.parse(local.updatedAt || "0") || 0;
  const remoteTs = Date.parse(remote.updated_at || "0") || 0;
  const preferLocal = localTs >= remoteTs;

  const solved = Boolean(local.solved || remote.client_reported_solved);
  const attempts = Math.max(local.attempts ?? 0, remote.client_attempts ?? 0);
  const savedCode = preferLocal
    ? local.savedCode ?? (remote.draft_code || undefined)
    : (remote.draft_code || undefined) ?? local.savedCode;
  const lastVerdict = solved
    ? "accepted"
    : preferLocal
    ? local.lastVerdict ?? remote.client_last_verdict ?? undefined
    : remote.client_last_verdict ?? local.lastVerdict;

  return {
    solved,
    attempts,
    lastVerdict,
    savedCode,
    updatedAt: preferLocal ? local.updatedAt : remote.updated_at,
  };
}

export function mergeUserProgressMaps(
  localMap: PracticeProgressMap,
  remoteRows: RemoteDraftRow[]
): {
  merged: PracticeProgressMap;
  rowsToUpsert: Array<{
    problem_slug: string;
    draft_code: string;
    client_reported_solved: boolean;
    client_attempts: number;
    client_last_verdict: JudgeVerdict | null;
    is_server_verified: false;
  }>;
} {
  const remoteMap = new Map<string, RemoteDraftRow>(
    remoteRows.map((row) => [row.problem_slug, row])
  );
  const allSlugs = new Set([...Object.keys(localMap), ...remoteMap.keys()]);

  const merged: PracticeProgressMap = {};
  const rowsToUpsert: Array<{
    problem_slug: string;
    draft_code: string;
    client_reported_solved: boolean;
    client_attempts: number;
    client_last_verdict: JudgeVerdict | null;
    is_server_verified: false;
  }> = [];

  for (const slug of allSlugs) {
    const local = localMap[slug];
    const remote = remoteMap.get(slug);
    const combined = mergePracticeEntry(local, remote);
    if (!combined) continue;
    merged[slug] = combined;

    const needsRemotePush =
      !remote ||
      combined.solved !== remote.client_reported_solved ||
      combined.attempts > remote.client_attempts ||
      (combined.savedCode ?? "") !== (remote.draft_code ?? "");

    if (needsRemotePush) {
      rowsToUpsert.push({
        problem_slug: slug,
        draft_code: combined.savedCode ?? "",
        client_reported_solved: combined.solved,
        client_attempts: combined.attempts,
        client_last_verdict: combined.lastVerdict ?? null,
        is_server_verified: false,
      });
    }
  }

  return { merged, rowsToUpsert };
}

export class SyncGenerationGuard {
  private generation = 0;
  private activeUserId: string | null = null;

  switchUser(userId: string | null): number {
    this.generation += 1;
    this.activeUserId = userId;
    return this.generation;
  }

  get currentGeneration(): number {
    return this.generation;
  }

  get currentUserId(): string | null {
    return this.activeUserId;
  }

  isCurrent(gen: number, expectedUserId: string | null): boolean {
    return this.generation === gen && this.activeUserId === expectedUserId;
  }
}
