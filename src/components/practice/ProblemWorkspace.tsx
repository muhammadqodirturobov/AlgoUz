"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  BookOpen,
  Bot,
  Bug,
  CheckCircle2,
  CloudAlert,
  CloudCheck,
  Code2,
  FileText,
  Info,
  Loader2,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  XCircle,
} from "lucide-react";
import PythonEditor from "@/components/codeViz/PythonEditor";
import AlgorithmAnimationPlayer, {
  type ActiveStepSnapshot,
} from "@/components/practice/AlgorithmAnimationPlayer";
import ProblemLearningGuide from "@/components/practice/ProblemLearningGuide";
import ProblemStudyGuideView from "@/components/practice/ProblemStudyGuideView";
import ProgressiveHintsPanel from "@/components/practice/ProgressiveHintsPanel";
import AiProblemTutor from "@/components/practice/AiProblemTutor";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import { getDsaLesson } from "@/lib/dsa/lessons";
import { getProblemGuide } from "@/lib/practice/guides";
import { loadHintsForProblem } from "@/lib/practice/hints/loader";
import {
  hasStudyGuideCategory,
  loadStudyGuideForProblem,
} from "@/lib/practice/studyGuides/loader";
import type { ProblemStudyGuide } from "@/lib/practice/studyGuides/types";
import { usePythonJudge } from "@/lib/practice/usePythonJudge";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import { PRACTICE_CATALOG } from "@/lib/practice/catalog";
import FirstSolveSignupModal from "@/components/practice/FirstSolveSignupModal";
import {
  buildPracticeAuthHref,
  FREE_PRACTICE_PROBLEM_ID,
  FREE_PRACTICE_PROBLEM_SLUG,
  savePendingFirstSolve,
} from "@/lib/practice/accessGate";
import type {
  Difficulty,
  JudgeWorkerState,
  LocalizedText,
  PracticeProblem,
} from "@/lib/practice/types";

const FIRST_SOLVE_DISMISSED_SESSION_KEY =
  "algouz_first_solve_modal_dismissed_v1";

function isFirstSolveDismissedForSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(FIRST_SOLVE_DISMISSED_SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markFirstSolveDismissedForSession(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(FIRST_SOLVE_DISMISSED_SESSION_KEY, "1");
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
}

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  hard: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

type LeftTab = "problem" | "learn" | "tutor";
type WorkspaceMode = "learning" | "solving";

function mapWorkerStateKey(state: JudgeWorkerState): string {
  switch (state) {
    case "initializing":
      return "loading";
    case "ready":
      return "ready";
    case "running":
      return "running";
    case "error":
      return "error";
    default:
      return "idle";
  }
}

export default function ProblemWorkspace({
  problem,
}: {
  problem: PracticeProblem;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const {
    progress,
    user,
    authResolved,
    syncStatus,
    recordSubmission,
    saveDraftCode,
    clearDraftCode,
    retrySync,
  } = usePracticeProgress();
  const { workerState, initError, runResult, executeJudge, clearResult } =
    usePythonJudge();

  const guide = getProblemGuide(problem.slug);
  const dsaLesson = getDsaLesson(problem.slug);
  const supportsStudyGuide = !guide && hasStudyGuideCategory(problem.category);
  const hasLearnTab = Boolean(guide || supportsStudyGuide);

  const [code, setCode] = useState(problem.starterCode);
  const [activeTab, setActiveTab] = useState<LeftTab>("problem");
  const [studyGuideState, setStudyGuideState] = useState<{
    status: "idle" | "loading" | "loaded" | "error";
    slug: string;
    guide: ProblemStudyGuide | null;
  }>({ status: "idle", slug: "", guide: null });
  const [guideRetryTick, setGuideRetryTick] = useState(0);
  const [hintsState, setHintsState] = useState<{
    slug: string;
    hints: LocalizedText[];
  }>({ slug: "", hints: [] });
  const [revealedHintsState, setRevealedHintsState] = useState<{
    slug: string;
    count: number;
  }>({ slug: problem.slug, count: 0 });
  const [draftSavedNotice, setDraftSavedNotice] = useState(false);
  const [firstSolveModalOpen, setFirstSolveModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState<ActiveStepSnapshot | null>(null);
  const hydratedSlugRef = useRef<string | null>(null);
  const userRef = useRef(user);
  userRef.current = user;
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const firstSolveDismissedRef = useRef(false);

  const handleCloseFirstSolveModal = () => {
    firstSolveDismissedRef.current = true;
    markFirstSolveDismissedForSession();
    setFirstSolveModalOpen(false);
  };

  useEffect(() => {
    if (user && firstSolveModalOpen) {
      setFirstSolveModalOpen(false);
    }
  }, [user, firstSolveModalOpen]);

  const currentHints =
    hintsState.slug === problem.slug ? hintsState.hints : [];
  const revealedHintsCount =
    revealedHintsState.slug === problem.slug ? revealedHintsState.count : 0;
  const handleRevealHintsChange = (next: number) => {
    setRevealedHintsState({ slug: problem.slug, count: next });
  };
  const activeStudyGuide =
    studyGuideState.slug === problem.slug ? studyGuideState.guide : null;
  const studyGuideStatus =
    studyGuideState.slug === problem.slug ? studyGuideState.status : "idle";

  useEffect(() => {
    let cancelled = false;
    loadHintsForProblem(problem.category, problem.slug)
      .then((loaded) => {
        if (!cancelled) {
          setHintsState({ slug: problem.slug, hints: loaded });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setHintsState({ slug: problem.slug, hints: [] });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [problem.category, problem.slug]);

  useEffect(() => {
    if (!supportsStudyGuide || activeTab !== "learn") return;
    let cancelled = false;
    setStudyGuideState((prev) =>
      prev.slug === problem.slug && prev.status === "loaded" && guideRetryTick === 0
        ? prev
        : { status: "loading", slug: problem.slug, guide: null }
    );
    loadStudyGuideForProblem(problem.category, problem.slug)
      .then((loaded) => {
        if (!cancelled) {
          setStudyGuideState({
            status: loaded ? "loaded" : "error",
            slug: problem.slug,
            guide: loaded ?? null,
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStudyGuideState({
            status: "error",
            slug: problem.slug,
            guide: null,
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [supportsStudyGuide, activeTab, problem.category, problem.slug, guideRetryTick]);

  useEffect(() => {
    if (hydratedSlugRef.current === problem.slug) return;
    const saved = progress[problem.slug]?.savedCode;
    if (saved) {
      setCode(saved);
      hydratedSlugRef.current = problem.slug;
    } else if (Object.keys(progress).length > 0) {
      hydratedSlugRef.current = problem.slug;
    }
  }, [progress, problem.slug]);

  const handleCodeChange = (nextCode: string) => {
    hydratedSlugRef.current = problem.slug;
    setCode(nextCode);
    saveDraftCode(problem.slug, nextCode);
    setDraftSavedNotice(true);
  };

  const handleLoadCodeIntoEditor = (nextCode: string) => {
    handleCodeChange(nextCode);
    setActiveTab("problem");
  };

  const handleReset = () => {
    hydratedSlugRef.current = problem.slug;
    setCode(problem.starterCode);
    clearDraftCode(problem.slug);
    clearResult();
    setDraftSavedNotice(false);
  };

  const handleRunSamples = () => {
    executeJudge({
      mode: "sample",
      code,
      functionName: problem.functionName,
      sampleCases: problem.sampleCases,
    });
  };

  const handleSubmit = () => {
    const submittedCode = code;
    executeJudge({
      mode: "submit",
      code: submittedCode,
      functionName: problem.functionName,
      sampleCases: problem.sampleCases,
      hiddenCases: problem.hiddenCases,
      onFinish: (result) => {
        recordSubmission(problem.slug, result.verdict, submittedCode, {
          passedCount: result.passedCount,
          totalCount: result.totalCount,
        });
        if (
          !userRef.current &&
          problem.id === FREE_PRACTICE_PROBLEM_ID &&
          result.mode === "submit" &&
          result.verdict === "accepted"
        ) {
          const prev = progressRef.current[problem.slug];
          savePendingFirstSolve({
            attempts: (prev?.attempts ?? 0) + 1,
            savedCode: submittedCode,
            updatedAt: new Date().toISOString(),
          });
          if (
            !firstSolveDismissedRef.current &&
            !isFirstSolveDismissedForSession()
          ) {
            setFirstSolveModalOpen(true);
          }
        }
      },
    });
  };

  const isRunning = workerState === "running";
  const isSolved = Boolean(progress[problem.slug]?.solved);
  const statusKey = mapWorkerStateKey(workerState);

  const savedCode = progress[problem.slug]?.savedCode;
  const hasSavedDraft =
    draftSavedNotice ||
    Boolean(savedCode && savedCode !== problem.starterCode);

  const leftColSpan =
    activeTab === "learn" ? "lg:col-span-7" : "lg:col-span-5";
  const rightColSpan =
    activeTab === "learn" ? "lg:col-span-5" : "lg:col-span-7";

  const categoryLabel = t(`practiceLab.filters.category.${problem.category}`);
  const extraTopics = (guide?.topics ?? []).filter(
    (topic) => topic[lang].toLowerCase() !== categoryLabel.toLowerCase()
  );

  const isGatedProblem = problem.id > FREE_PRACTICE_PROBLEM_ID;
  const remainingProblemsCount = Math.max(0, PRACTICE_CATALOG.length - 1);

  if (isGatedProblem && !authResolved) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-zinc-400">
        <div className="inline-flex items-center gap-2 rounded-lg border border-[#252c37] bg-[#141920] px-4 py-3 text-xs">
          <Loader2 className="h-4 w-4 animate-spin text-[#10b981]" aria-hidden="true" />
          <span>{t("practiceLab.gate.checkingAccess")}</span>
        </div>
      </div>
    );
  }

  if (isGatedProblem && authResolved && !user) {
    const targetPath = `/practice/${problem.slug}`;
    return (
      <div className="mx-auto max-w-lg py-12 text-zinc-100 sm:py-16">
        <div className="rounded-xl border border-[#252c37] bg-[#141920] p-6 sm:p-8">
          <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
            {t("practiceLab.gate.lockedEyebrow")}
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-white">
            #{problem.id} {problem.title[lang]}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            {t("practiceLab.gate.lockedSubtitle", {
              count: PRACTICE_CATALOG.length,
            })}
          </p>
          <ul className="mt-5 space-y-2 border-y border-[#252c37] py-4 text-xs text-zinc-300">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{t("practiceLab.gate.benefits.unlock", { count: remainingProblemsCount })}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{t("practiceLab.gate.benefits.saved")}</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{t("practiceLab.gate.benefits.continue")}</span>
            </li>
          </ul>
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Link
              href={buildPracticeAuthHref("signup", targetPath, "unlock_practice")}
              className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-md bg-[#10b981] px-4 text-sm font-semibold text-[#062016] transition-colors hover:bg-[#34d399]"
            >
              {t("practiceLab.gate.createFreeAccount")}
            </Link>
            <Link
              href={buildPracticeAuthHref("signin", targetPath, "unlock_practice")}
              className="inline-flex min-h-[42px] items-center justify-center rounded-md border border-[#252c37] bg-[#0d1015] px-4 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:text-emerald-300"
            >
              {t("practiceLab.gate.logIn")}
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
            <Link
              href={`/practice/${FREE_PRACTICE_PROBLEM_SLUG}`}
              className="font-medium text-emerald-400 hover:underline"
            >
              {t("practiceLab.gate.tryFirstFree")}
            </Link>
            <Link
              href="/practice"
              className="text-zinc-400 hover:text-zinc-200"
            >
              {t("practiceLab.workspace.backToCatalog")}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 pb-8 text-zinc-100">
      <FirstSolveSignupModal
        open={firstSolveModalOpen && !user}
        mode="celebration"
        remainingCount={remainingProblemsCount}
        onClose={handleCloseFirstSolveModal}
      />
      <div>
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#252c37] pb-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#252c37] bg-[#141920] px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-[#252c37] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t("practiceLab.workspace.backToCatalog")}</span>
            </Link>

            <h1 className="text-xl font-bold text-white sm:text-2xl">
              <span className="mr-2 font-mono text-zinc-500">
                #{problem.id}
              </span>
              {problem.title[lang]}
            </h1>

            <span
              className={`rounded-lg border px-2.5 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[problem.difficulty]}`}
            >
              {t(`practiceLab.filters.difficulty.${problem.difficulty}`)}
            </span>

            <span className="rounded-lg border border-[#252c37] bg-[#141920] px-2.5 py-0.5 text-xs text-zinc-300">
              {categoryLabel}
            </span>

            {extraTopics.map((topic, idx) => (
              <span
                key={idx}
                className="rounded-lg border border-[#10b981]/25 bg-[#10b981]/10 px-2.5 py-0.5 text-xs text-emerald-200"
              >
                {topic[lang]}
              </span>
            ))}

            {isSolved && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t("practiceLab.filters.status.solved")}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {dsaLesson && (
              <Link
                href={`/dsa/lessons/${dsaLesson.slug}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-blue-500/35 bg-blue-500/10 px-3 py-1.5 font-mono text-xs font-medium text-blue-300 transition hover:bg-blue-500/20"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>{t("dsaHub.guidedPath.guidedLessonLink")}</span>
              </Link>
            )}

            {/* Cloud Sync Status (signed-in users) */}
            {user && syncStatus !== "local" && (
              <div
                role="status"
                aria-live="polite"
                className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] px-3 py-1.5 text-xs"
              >
                <span
                  className={`inline-flex items-center gap-1.5 font-medium ${
                    syncStatus === "offline_error"
                      ? "text-rose-300"
                      : syncStatus === "syncing"
                        ? "text-amber-300"
                        : "text-emerald-300"
                  }`}
                >
                  {syncStatus === "syncing" ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : syncStatus === "offline_error" ? (
                    <CloudAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <CloudCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {t(
                      syncStatus === "offline_error"
                        ? "practiceLab.sync.offlineError"
                        : syncStatus === "syncing"
                          ? "practiceLab.sync.syncing"
                          : "practiceLab.sync.synced"
                    )}
                  </span>
                </span>
                {syncStatus === "offline_error" && (
                  <button
                    type="button"
                    onClick={retrySync}
                    className="inline-flex items-center gap-1 rounded border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 font-medium text-rose-200 transition hover:bg-rose-500/25"
                  >
                    <RefreshCw className="h-3 w-3" aria-hidden="true" />
                    <span>{t("practiceLab.sync.retry")}</span>
                  </button>
                )}
              </div>
            )}

            {/* Worker Status */}
            <div className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] px-3 py-1.5 text-xs text-zinc-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  workerState === "ready"
                    ? "bg-emerald-400"
                    : workerState === "initializing" ||
                      workerState === "running"
                    ? "animate-pulse bg-amber-400"
                    : workerState === "error"
                    ? "bg-rose-400"
                    : "bg-slate-500"
                }`}
              />
              <span>{t(`practiceLab.workspace.workerStatus.${statusKey}`)}</span>
            </div>

            <a
              href="#practice-editor-panel"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#10b981]/40 bg-[#10b981]/15 px-3 py-1.5 font-mono text-xs font-medium text-emerald-200 transition hover:bg-[#10b981]/25 lg:hidden"
            >
              <span>{problem.functionName}(...)</span>
            </a>
          </div>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Problem / Learn & Animate / AI Tutor */}
          <div className={`space-y-4 ${leftColSpan}`}>
            {/* Section Tabs */}
            <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap border-b border-[#252c37]">
              <button
                type="button"
                onClick={() => setActiveTab("problem")}
                className={`relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium transition-colors ${
                  activeTab === "problem"
                    ? "text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#10b981]"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span>{t("practiceLab.flagship.tabs.problem")}</span>
              </button>

              {hasLearnTab && (
                <button
                  type="button"
                  onClick={() => setActiveTab("learn")}
                  className={`relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium transition-colors ${
                    activeTab === "learn"
                      ? "text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#10b981]"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>{t("practiceLab.flagship.tabs.learnAnimate")}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setActiveTab("tutor")}
                className={`relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-3.5 py-2.5 text-xs font-medium transition-colors ${
                  activeTab === "tutor"
                    ? "text-white after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[#10b981]"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                <Bot className="h-3.5 w-3.5 shrink-0" />
                <span>{t("practiceLab.flagship.tabs.aiTutor")}</span>
              </button>
            </div>

            {/* Tab 1: Problem Statement, Visual Examples & Constraints */}
            {activeTab === "problem" && (
              <div className="space-y-5">
                <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
                  <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-emerald-300">
                    {t("practiceLab.workspace.statement")}
                  </h2>
                  <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                    <InlineCodeText text={problem.statement[lang]} />
                  </p>

                  {guide && (
                    <div className="mt-4 rounded-md border border-[#10b981]/20 bg-[#10b981]/5 p-3.5">
                      <div className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                        {t("practiceLab.flagship.ioTitle")}
                      </div>
                      <p className="text-xs leading-relaxed text-zinc-300">
                        <InlineCodeText text={guide.ioExplanation[lang]} />
                      </p>
                    </div>
                  )}

                  <h3 className="mb-2 mt-5 text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400">
                    {t("practiceLab.workspace.constraints")}
                  </h3>
                  <p className="whitespace-pre-line rounded-md border border-[#252c37] bg-[#090c10] p-3 font-mono text-xs text-zinc-300">
                    {problem.constraints[lang]}
                  </p>
                </section>

                <ProgressiveHintsPanel
                  key={problem.slug}
                  hints={currentHints}
                  revealedCount={revealedHintsCount}
                  onRevealCountChange={handleRevealHintsChange}
                />

                <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
                  <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-cyan-300">
                    {t("practiceLab.workspace.examples")}
                  </h2>
                  <div className="space-y-3.5">
                    {problem.sampleCases.map((sc, idx) => {
                      const visual = guide?.visualExamples.find(
                        (v) => v.id === sc.id
                      );

  return (
                        <div
                          key={sc.id}
                          className="rounded-md border border-[#252c37] bg-[#090c10] p-3.5 text-xs"
                        >
                          <div className="mb-2 flex items-center justify-between font-semibold text-zinc-400">
                            <span>
                              {t("practiceLab.workspace.caseLabel", {
                                index: idx + 1,
                              })}
                            </span>
                            {visual && (
                              <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] text-amber-300">
                                {t("practiceLab.flagship.visualExampleTarget")}:{" "}
                                {visual.target}
                              </span>
                            )}
                          </div>

                          {/* Visual Array Representation */}
                          {visual && (
                            <div className="mb-3 rounded-lg border border-[#252c37] bg-[#141920] p-2.5">
                              <div className="flex flex-wrap gap-1.5">
                                {visual.nums.map((val, cellIdx) => {
                                  const isMatch =
                                    visual.highlightIndices.includes(cellIdx);

  return (
                                    <div
                                      key={cellIdx}
                                      className={`flex min-w-[42px] flex-col items-center rounded-lg border px-2 py-1 font-mono ${
                                        isMatch
                                          ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-200"
                                          : "border-[#252c37] bg-[#090c10] text-zinc-300"
                                      }`}
                                    >
                                      <span className="text-[10px] text-zinc-500">
                                        [{cellIdx}]
                                      </span>
                                      <span className="text-sm font-bold">
                                        {val}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>
                              <p className="mt-2 font-mono text-[11px] text-emerald-300">
                                {visual.caption[lang]}
                              </p>
                            </div>
                          )}

                          <div className="space-y-1.5 font-mono">
                            <div>
                              <span className="text-zinc-500">
                                {t("practiceLab.workspace.input")}:{" "}
                              </span>
                              <span className="text-zinc-200">
                                {sc.displayInput}
                              </span>
                            </div>
                            <div>
                              <span className="text-zinc-500">
                                {t("practiceLab.workspace.expectedOutput")}:{" "}
                              </span>
                              <span className="text-emerald-300">
                                {sc.displayExpected}
                              </span>
                            </div>
                          </div>
                          {sc.explanation && (
                            <p className="mt-2 text-xs text-zinc-400">
                              {sc.explanation[lang]}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Client-Side Security & Limitation Notice */}
                <section className="rounded-lg border border-[#252c37] bg-[#141920] p-4 text-xs text-zinc-400">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <div>
                      <div className="font-semibold text-zinc-300">
                        {t("practiceLab.workspace.securityNoticeTitle")}
                      </div>
                      <p className="mt-1 leading-relaxed">
                        {t("practiceLab.workspace.securityNoticeBody")}
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* Tab 2: Learn & Animate / Modular Study Guide */}
            {activeTab === "learn" && guide && (
              <div className="space-y-5">
                <AlgorithmAnimationPlayer
                  config={guide.animation}
                  onLoadCode={handleLoadCodeIntoEditor}
                  onStepChange={setActiveStep}
                />
                <ProblemLearningGuide
                  guide={guide}
                  revealedHintsCount={revealedHintsCount}
                  onRevealHintsChange={handleRevealHintsChange}
                  onLoadCode={handleLoadCodeIntoEditor}
                />
              </div>
            )}
            {activeTab === "learn" && !guide && activeStudyGuide && (
              <ProblemStudyGuideView
                guide={activeStudyGuide}
                hints={currentHints}
                revealedHintsCount={revealedHintsCount}
                onRevealHintsChange={handleRevealHintsChange}
                onLoadCode={handleLoadCodeIntoEditor}
              />
            )}
            {activeTab === "learn" && !guide && !activeStudyGuide && supportsStudyGuide && studyGuideStatus === "error" && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-5 text-xs text-rose-200"
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{t("practiceLab.flagship.learning.loadError")}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setGuideRetryTick((n) => n + 1)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 font-medium text-rose-100 transition hover:bg-rose-500/25"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t("practiceLab.flagship.learning.retryLoad")}</span>
                </button>
              </div>
            )}
            {activeTab === "learn" && !guide && !activeStudyGuide && supportsStudyGuide && studyGuideStatus !== "error" && (
              <div className="flex items-center gap-2 rounded-lg border border-[#252c37] bg-[#141920] p-5 text-xs text-zinc-400">
                <Loader2 className="h-4 w-4 animate-spin text-[#10b981]" />
                <span>{t("practiceLab.flagship.learning.loadingGuide")}</span>
              </div>
            )}

            {/* Tab 3: Contextual AI Tutor */}
            {activeTab === "tutor" && (
              <AiProblemTutor
                problem={problem}
                studentCode={code}
                activeStep={activeStep}
              />
            )}
          </div>

          {/* Right Column: Editor & Judge Results */}
          <div id="practice-editor-panel" className={`space-y-5 scroll-mt-20 ${rightColSpan}`}>
            <div className="overflow-hidden rounded-lg border border-[#252c37] bg-[#141920]">
              {/* Editor Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252c37] bg-[#141920] px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span>{t("practiceLab.workspace.starterNote")}:</span>
                  <code className="rounded bg-[#242933] px-1.5 py-0.5 font-mono text-emerald-300">
                    {problem.functionName}(...)
                  </code>
                  {hasSavedDraft && (
                    <span className="rounded-md border border-[#252c37] bg-[#090c10] px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                      {t("practiceLab.flagship.draftSaved")}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isRunning}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#252c37] bg-[#1b1f26] px-3 py-2 text-xs font-medium text-zinc-300 transition hover:bg-[#252c37] disabled:opacity-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t("practiceLab.workspace.resetCode")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunSamples}
                    disabled={isRunning}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-teal-500/40 bg-teal-500/15 px-3.5 py-2 text-xs font-semibold text-teal-200 transition hover:bg-teal-500/25 disabled:opacity-50"
                  >
                    {isRunning ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Play className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {isRunning
                        ? t("practiceLab.workspace.running")
                        : t("practiceLab.workspace.runSamples")}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isRunning}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-[#10b981] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#059669] disabled:opacity-50"
                  >
                    {isRunning ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Send className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {isRunning
                        ? t("practiceLab.workspace.running")
                        : t("practiceLab.workspace.submit")}
                    </span>
                  </button>
                </div>
              </div>

              {/* CodeMirror 6 Editor */}
              <div className="min-h-[300px]">
                <PythonEditor
                  code={code}
                  onChange={handleCodeChange}
                  activeLine={null}
                />
              </div>
            </div>

            {/* Judge Output Panel */}
            <div className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
              {initError && (
                <div className="mb-4 flex items-start gap-2.5 rounded-md border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{initError}</span>
                </div>
              )}

              {!runResult ? (
                <div className="py-6 text-center text-sm text-zinc-500">
                  {t("practiceLab.workspace.noRunYet")}
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Verdict Banner */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-md border p-4 ${
                      runResult.verdict === "accepted"
                        ? "border-emerald-500/30 bg-emerald-500/10"
                        : "border-rose-500/30 bg-rose-500/10"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {runResult.verdict === "accepted" ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                      ) : (
                        <XCircle className="h-5 w-5 text-rose-400" />
                      )}
                      <div>
                        <div className="text-xs text-zinc-400">
                          {t("practiceLab.workspace.verdictLabel")} •{" "}
                          {runResult.mode === "submit"
                            ? t("practiceLab.workspace.summary.fullSuite")
                            : t("practiceLab.workspace.summary.sampleOnly")}
                        </div>
                        <div
                          className={`text-base font-bold ${
                            runResult.verdict === "accepted"
                              ? "text-emerald-300"
                              : "text-rose-300"
                          }`}
                        >
                          {t(
                            `practiceLab.workspace.verdicts.${runResult.verdict}`
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {runResult.verdict !== "accepted" && (
                        <button
                          type="button"
                          onClick={() => setActiveTab("tutor")}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#10b981]/40 bg-[#10b981]/12 px-2.5 py-1.5 text-xs font-medium text-emerald-200 transition hover:bg-[#059669]/25"
                        >
                          <Bug className="h-3.5 w-3.5" />
                          <span>{t("practiceLab.flagship.askTutorDebug")}</span>
                        </button>
                      )}
                      <div className="rounded-lg bg-[#090c10] px-3 py-1.5 font-mono text-xs text-zinc-200">
                        {t("practiceLab.workspace.summary.passedCount", {
                          passed: runResult.passedCount,
                          total: runResult.totalCount,
                        })}
                      </div>
                    </div>
                  </div>

                  {runResult.errorMessage && (
                    <pre className="overflow-x-auto rounded-md border border-rose-500/30 bg-[#090c10] p-3 font-mono text-xs text-rose-300">
                      {runResult.errorMessage}
                    </pre>
                  )}

                  {/* Per-case results */}
                  <div className="space-y-2.5">
                    {runResult.results.map((res, idx) => (
                      <div
                        key={res.id}
                        className={`rounded-md border p-3.5 text-xs ${
                          res.passed
                            ? "border-emerald-500/20 bg-[#090c10]"
                            : "border-rose-500/30 bg-[#090c10]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-zinc-200">
                            {res.isHidden
                              ? t("practiceLab.workspace.hiddenCaseLabel", {
                                  index: idx + 1,
                                })
                              : t("practiceLab.workspace.caseLabel", {
                                  index: idx + 1,
                                })}
                          </span>
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-zinc-500">
                              {res.durationMs} ms
                            </span>
                            <span
                              className={`rounded-md px-2 py-0.5 font-medium ${
                                res.passed
                                  ? "bg-emerald-500/15 text-emerald-300"
                                  : "bg-rose-500/15 text-rose-300"
                              }`}
                            >
                              {res.passed
                                ? t("practiceLab.workspace.passed")
                                : t("practiceLab.workspace.failed")}
                            </span>
                          </div>
                        </div>

                        {(!res.isHidden || !res.passed) && (
                          <div className="mt-2 space-y-1 font-mono">
                            <div>
                              <span className="text-zinc-500">
                                {t("practiceLab.workspace.input")}:{" "}
                              </span>
                              <span className="text-zinc-300">
                                {res.displayInput}
                              </span>
                            </div>
                            <div>
                              <span className="text-zinc-500">
                                {t("practiceLab.workspace.expectedOutput")}:{" "}
                              </span>
                              <span className="text-emerald-300">
                                {res.displayExpected}
                              </span>
                            </div>
                            {res.actual !== undefined && (
                              <div>
                                <span className="text-zinc-500">
                                  {t("practiceLab.workspace.actualOutput")}:{" "}
                                </span>
                                <span
                                  className={
                                    res.passed
                                      ? "text-emerald-300"
                                      : "text-rose-300"
                                  }
                                >
                                  {res.actual}
                                </span>
                              </div>
                            )}
                            {res.error && (
                              <div className="text-rose-300">
                                <span className="text-zinc-500">
                                  {t("practiceLab.workspace.errorLabel")}:{" "}
                                </span>
                                {res.error}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
