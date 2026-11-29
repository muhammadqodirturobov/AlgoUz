"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  CheckCircle2,
  Info,
  Loader2,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import PythonEditor from "@/components/codeViz/PythonEditor";
import { useI18n } from "@/lib/I18nProvider";
import { usePythonJudge } from "@/lib/practice/usePythonJudge";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import type {
  Difficulty,
  JudgeWorkerState,
  PracticeProblem,
} from "@/lib/practice/types";

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  hard: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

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
  const { progress, recordSubmission, saveDraftCode } = usePracticeProgress();
  const { workerState, initError, runResult, executeJudge, clearResult } =
    usePythonJudge();

  const [code, setCode] = useState(problem.starterCode);
  const hydratedSlugRef = useRef<string | null>(null);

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
  };

  const handleReset = () => {
    hydratedSlugRef.current = problem.slug;
    setCode(problem.starterCode);
    saveDraftCode(problem.slug, problem.starterCode);
    clearResult();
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
    executeJudge({
      mode: "submit",
      code,
      functionName: problem.functionName,
      sampleCases: problem.sampleCases,
      hiddenCases: problem.hiddenCases,
      onFinish: (result) => {
        recordSubmission(problem.slug, result.verdict, code, {
          passedCount: result.passedCount,
          totalCount: result.totalCount,
        });
      },
    });
  };

  const isRunning = workerState === "running";
  const isSolved = Boolean(progress[problem.slug]?.solved);
  const statusKey = mapWorkerStateKey(workerState);

  return (
    <div className="min-h-screen bg-slate-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/practice"
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-zinc-700 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t("practiceLab.workspace.backToCatalog")}</span>
            </Link>

            <h1 className="text-xl font-bold text-white sm:text-2xl">
              <span className="mr-2 font-mono text-zinc-500">#{problem.id}</span>
              {problem.title[lang]}
            </h1>

            <span
              className={`rounded-lg border px-2.5 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[problem.difficulty]}`}
            >
              {t(`practiceLab.filters.difficulty.${problem.difficulty}`)}
            </span>

            <span className="rounded-lg border border-zinc-700/80 bg-zinc-900 px-2.5 py-0.5 text-xs text-zinc-300">
              {t(`practiceLab.filters.category.${problem.category}`)}
            </span>

            {isSolved && (
              <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t("practiceLab.filters.status.solved")}
              </span>
            )}
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/90 px-3 py-1.5 text-xs text-zinc-300">
            <span
              className={`h-2 w-2 rounded-full ${
                workerState === "ready"
                  ? "bg-emerald-400"
                  : workerState === "initializing" || workerState === "running"
                  ? "animate-pulse bg-amber-400"
                  : workerState === "error"
                  ? "bg-rose-400"
                  : "bg-zinc-500"
              }`}
            />
            <span>{t(`practiceLab.workspace.workerStatus.${statusKey}`)}</span>
          </div>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Problem Description */}
          <div className="space-y-5 lg:col-span-5">
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-300">
                {t("practiceLab.workspace.statement")}
              </h2>
              <p className="whitespace-pre-line text-sm leading-relaxed text-zinc-200">
                {problem.statement[lang]}
              </p>

              <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {t("practiceLab.workspace.constraints")}
              </h3>
              <p className="whitespace-pre-line rounded-xl border border-zinc-800 bg-zinc-950/70 p-3 font-mono text-xs text-zinc-300">
                {problem.constraints[lang]}
              </p>
            </section>

            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-300">
                {t("practiceLab.workspace.examples")}
              </h2>
              <div className="space-y-3">
                {problem.sampleCases.map((sc, idx) => (
                  <div
                    key={sc.id}
                    className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3.5 text-xs"
                  >
                    <div className="mb-2 font-semibold text-zinc-400">
                      {t("practiceLab.workspace.caseLabel", { index: idx + 1 })}
                    </div>
                    <div className="space-y-1.5 font-mono">
                      <div>
                        <span className="text-zinc-500">
                          {t("practiceLab.workspace.input")}:{" "}
                        </span>
                        <span className="text-zinc-200">{sc.displayInput}</span>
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
                ))}
              </div>
            </section>

            {/* Client-Side Security & Limitation Notice */}
            <section className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-4 text-xs text-zinc-400">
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

          {/* Right Column: Editor & Judge Results */}
          <div className="space-y-5 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/70">
              {/* Editor Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900 px-4 py-3">
                <div className="text-xs text-zinc-400">
                  {t("practiceLab.workspace.starterNote")}:{" "}
                  <code className="rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-indigo-300">
                    {problem.functionName}(...)
                  </code>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800/80 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-zinc-700 disabled:opacity-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t("practiceLab.workspace.resetCode")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleRunSamples}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25 disabled:opacity-50"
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-50"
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
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
              {initError && (
                <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200">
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
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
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

                    <div className="rounded-lg bg-zinc-950/70 px-3 py-1.5 font-mono text-xs text-zinc-200">
                      {t("practiceLab.workspace.summary.passedCount", {
                        passed: runResult.passedCount,
                        total: runResult.totalCount,
                      })}
                    </div>
                  </div>

                  {runResult.errorMessage && (
                    <pre className="overflow-x-auto rounded-xl border border-rose-500/30 bg-zinc-950 p-3 font-mono text-xs text-rose-300">
                      {runResult.errorMessage}
                    </pre>
                  )}

                  {/* Per-case results */}
                  <div className="space-y-2.5">
                    {runResult.results.map((res, idx) => (
                      <div
                        key={res.id}
                        className={`rounded-xl border p-3.5 text-xs ${
                          res.passed
                            ? "border-emerald-500/20 bg-zinc-950/60"
                            : "border-rose-500/30 bg-zinc-950/80"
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
