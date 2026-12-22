export const JUDGE_INIT_TIMEOUT_MS = 30_000;
export const JUDGE_EXEC_TIMEOUT_MS = 5_000;

export type Difficulty = "easy" | "medium" | "hard";

export type ProblemCategory =
  | "arrays"
  | "strings"
  | "twoPointers"
  | "slidingWindow"
  | "binarySearch"
  | "stack"
  | "linkedList"
  | "hashing"
  | "trees"
  | "heaps"
  | "graphs"
  | "greedyBacktracking"
  | "dp"
  | "math";

export interface EditorialMetadata {
  /** Core algorithmic pattern identifier for internal tracking (e.g. "prefix-sum"). */
  patternTag: string;
  /** High-level conceptual inspirations (no copied statements/tests/editorials). */
  inspiredConcepts?: string[];
  /** ISO date when reference solution and tests were verified. */
  authorVerifiedAt?: string;
}

export interface PracticeProblemSummary {
  id: number;
  slug: string;
  difficulty: Difficulty;
  category: ProblemCategory;
  title: LocalizedText;
  patternTag?: string;
}

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface ProblemTestCase {
  id: string;
  /** JSON-encoded array of positional arguments passed to the Python function */
  argsJson: string;
  /** JSON-encoded expected return value */
  expectedJson: string;
  /** Human-readable input display */
  displayInput: string;
  /** Human-readable expected display */
  displayExpected: string;
  explanation?: LocalizedText;
}

export interface PracticeProblem {
  id: number;
  slug: string;
  difficulty: Difficulty;
  category: ProblemCategory;
  functionName: string;
  title: LocalizedText;
  statement: LocalizedText;
  constraints: LocalizedText;
  starterCode: string;
  hints?: LocalizedText[];
  sampleCases: ProblemTestCase[];
  hiddenCases: ProblemTestCase[];
  editorialMeta?: EditorialMetadata;
}

export type JudgeVerdict =
  | "idle"
  | "accepted"
  | "wrong_answer"
  | "runtime_error"
  | "syntax_error"
  | "timeout";

export type JudgeWorkerState =
  | "uninitialized"
  | "initializing"
  | "ready"
  | "running"
  | "terminated"
  | "error";

export interface JudgeCaseResult {
  id: string;
  isHidden: boolean;
  passed: boolean;
  displayInput: string;
  displayExpected: string;
  actual?: string;
  stdout?: string;
  error?: string;
  durationMs: number;
}

export interface JudgeRunResult {
  runId: number;
  mode: "sample" | "submit";
  verdict: JudgeVerdict;
  passedCount: number;
  totalCount: number;
  results: JudgeCaseResult[];
  errorMessage?: string;
}

export interface ProblemProgressEntry {
  solved: boolean;
  attempts: number;
  lastVerdict?: JudgeVerdict;
  savedCode?: string;
  updatedAt: string;
}

export type PracticeProgressMap = Record<string, ProblemProgressEntry>;
