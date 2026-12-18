"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ChevronDown,
  Code2,
  Cpu,
  Play,
  Terminal,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { MAX_STEPS } from "@/lib/codeViz/types";
import { usePythonTracer } from "@/lib/codeViz/usePythonTracer";
import { BEGINNER_EXAMPLES, type ExampleId } from "@/lib/codeViz/examples";
import PythonEditor from "@/components/codeViz/PythonEditor";
import TraceControls, {
  SPEED_OPTIONS,
} from "@/components/codeViz/TraceControls";
import CallStackPanel from "@/components/codeViz/CallStackPanel";
import MemoryHeapPanel from "@/components/codeViz/MemoryHeapPanel";
import StepExplanationPanel from "@/components/codeViz/StepExplanationPanel";

export default function CodeExecutionVisualizer() {
  const { t } = useTranslation("modules");
  const { runtimeState, initError, traceResult, runTrace } = usePythonTracer();

  const [selectedExample, setSelectedExample] =
    useState<ExampleId>("functions");
  const [code, setCode] = useState<string>(
    () =>
      BEGINNER_EXAMPLES.find((ex) => ex.id === "functions")?.code ??
      BEGINNER_EXAMPLES[0].code
  );
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedIdx, setSpeedIdx] = useState<number>(1);

  useEffect(() => {
    try {
      const preloaded = window.sessionStorage.getItem("algouz:codeviz:preload");
      if (preloaded && preloaded.trim().length > 0) {
        setCode(preloaded);
        setStepIdx(0);
        setIsPlaying(false);
        window.sessionStorage.removeItem("algouz:codeviz:preload");
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const steps = traceResult.steps;
  const totalSteps = steps.length;
  const currentStep = totalSteps > 0 ? steps[stepIdx] ?? steps[0] : null;

  // Clamp stepIdx when a new run resets or delivers steps
  useEffect(() => {
    if (totalSteps === 0) {
      setStepIdx(0);
      setIsPlaying(false);
    } else if (stepIdx >= totalSteps) {
      setStepIdx(totalSteps - 1);
    }
  }, [totalSteps, stepIdx]);

  // Playback interval
  useEffect(() => {
    if (!isPlaying || totalSteps === 0) return;

    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, SPEED_OPTIONS[speedIdx].delayMs);

    return () => clearInterval(timer);
  }, [isPlaying, speedIdx, totalSteps]);

  const handleSelectExample = (id: ExampleId) => {
    const found = BEGINNER_EXAMPLES.find((ex) => ex.id === id);
    if (!found) return;
    setIsPlaying(false);
    setStepIdx(0);
    setSelectedExample(id);
    setCode(found.code);
  };

  const handleRunTrace = useCallback(() => {
    setIsPlaying(false);
    setStepIdx(0);
    runTrace(code);
  }, [code, runTrace]);

  const handlePlayPause = useCallback(() => {
    if (totalSteps === 0) return;
    if (stepIdx >= totalSteps - 1) {
      setStepIdx(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((p) => !p);
  }, [stepIdx, totalSteps]);

  const handlePrev = useCallback(() => {
    setIsPlaying(false);
    setStepIdx((p) => Math.max(0, p - 1));
  }, []);

  const handleNext = useCallback(() => {
    setIsPlaying(false);
    setStepIdx((p) => Math.min(Math.max(0, totalSteps - 1), p + 1));
  }, [totalSteps]);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setStepIdx(0);
  }, []);

  const handleSeek = useCallback((idx: number) => {
    setIsPlaying(false);
    setStepIdx(idx);
  }, []);

  const isBusy =
    runtimeState === "initializing" || runtimeState === "tracing";

  const activeLine =
    currentStep?.line ??
    (traceResult.status === "syntax_error"
      ? traceResult.error?.line ?? null
      : null);

  const isErrorLine =
    traceResult.status === "syntax_error" ||
    currentStep?.event === "exception";

  const runtimeBadgeColor =
    runtimeState === "ready"
      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
      : runtimeState === "initializing" || runtimeState === "tracing"
      ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
      : runtimeState === "terminated" || runtimeState === "error"
      ? "bg-rose-500/10 text-rose-300 border-rose-500/30"
      : "bg-zinc-800 text-zinc-300 border-[#252c37]";

  const activeExampleMeta = BEGINNER_EXAMPLES.find(
    (ex) => ex.id === selectedExample
  );

  return (
    <div className="w-full flex flex-col gap-6">
      {/* ── Top Header & Controls Bar ────────────────────────────────────── */}
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-[#252c37] pb-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100">
              {t("codeVizLab.title")}
            </h1>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#10b981]/12 text-emerald-300 border border-[#10b981]/30">
              {t("codeVizLab.badge")}
            </span>
            <span
              className={`text-[11px] font-mono px-2 py-0.5 rounded border ${runtimeBadgeColor}`}
            >
              {t(`codeVizLab.runtime.${runtimeState}`)}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            {t("codeVizLab.subtitle")}
          </p>
        </div>

        {/* Example Selector & Run Button */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2">
            <label
              htmlFor="codeviz-example-select"
              className="text-xs font-mono text-zinc-400"
            >
              {t("codeVizLab.examplesLabel")}
            </label>
            <div className="relative">
              <select
                id="codeviz-example-select"
                value={selectedExample}
                onChange={(e) =>
                  handleSelectExample(e.target.value as ExampleId)
                }
                className="block appearance-none pl-3 pr-8 py-2 rounded-md bg-[#090c10] border border-[#252c37] text-xs font-mono text-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#10b981]/50 cursor-pointer"
              >
                {BEGINNER_EXAMPLES.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {t(`codeVizLab.examples.${ex.id}.title`)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400"
                aria-hidden="true"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleRunTrace}
            disabled={isBusy}
            className="flex items-center gap-2 px-4 py-2 rounded-md bg-[#10b981] hover:bg-[#059669] text-white text-xs font-mono font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Play className="w-3.5 h-3.5" />
            <span>
              {runtimeState === "initializing"
                ? t("codeVizLab.warmingUp")
                : runtimeState === "tracing"
                ? t("codeVizLab.running")
                : t("codeVizLab.runAndTrace")}
            </span>
          </button>
        </div>
      </div>

      {/* Selected Example Description */}
      {activeExampleMeta && (
        <div className="px-4 py-2.5 rounded-md border border-[#252c37]/80 bg-[#141920] text-xs text-zinc-300 font-mono">
          {t(`codeVizLab.examples.${activeExampleMeta.id}.description`)}
        </div>
      )}

      {/* ── Main Two-Column Engineering Workspace ─────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Editor, Controls, Console (lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {/* Code Editor Panel */}
          <div className="rounded-lg border border-[#252c37] bg-[#090c10] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#141920]/90 border-b border-[#252c37]">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#10b981]" />
                <span className="text-xs font-mono text-zinc-300 font-semibold">
                  {t("codeVizLab.editorTitle")}
                </span>
              </div>
              {activeLine !== null && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#10b981]/20 text-emerald-300 border border-[#10b981]/30">
                  {t("codeVizLab.activeLineBadge", { line: activeLine })}
                </span>
              )}
            </div>

            <PythonEditor
              code={code}
              onChange={setCode}
              activeLine={activeLine}
              isErrorLine={isErrorLine}
              readOnly={isPlaying}
            />
          </div>

          {/* Playback Controls */}
          <TraceControls
            totalSteps={totalSteps}
            stepIdx={stepIdx}
            isPlaying={isPlaying}
            speedIdx={speedIdx}
            onPlayPause={handlePlayPause}
            onPrev={handlePrev}
            onNext={handleNext}
            onReset={handleReset}
            onSeek={handleSeek}
            onSpeedChange={setSpeedIdx}
          />

          {totalSteps === 0 && traceResult.status === "idle" && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-blue-500/30 bg-blue-500/10 px-4 py-2.5 text-xs text-blue-200">
              <span>{t("codeVizLab.controls.idlePrompt")}</span>
              <button
                type="button"
                onClick={handleRunTrace}
                disabled={isBusy}
                className="shrink-0 rounded bg-[#10b981] px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#059669] disabled:opacity-50"
              >
                {t("codeVizLab.runAndTrace")}
              </button>
            </div>
          )}

          {/* Status & Warning Banners */}
          {initError && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-md border border-rose-500/40 bg-rose-950/40 text-xs font-mono text-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{initError}</span>
            </div>
          )}

          {traceResult.status === "timeout" && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-md border border-amber-500/40 bg-amber-950/40 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-mono font-semibold">
                  {t("codeVizLab.console.timeoutTitle")}
                </p>
                <p className="text-amber-200/80">
                  {t("codeVizLab.console.timeoutDesc")}
                </p>
              </div>
            </div>
          )}

          {traceResult.status === "truncated" && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-md border border-amber-500/40 bg-amber-950/40 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-mono font-semibold">
                  {t("codeVizLab.console.truncatedTitle", {
                    maxSteps: MAX_STEPS,
                  })}
                </p>
                <p className="text-amber-200/80">
                  {t("codeVizLab.console.truncatedDesc", {
                    maxSteps: MAX_STEPS,
                  })}
                </p>
              </div>
            </div>
          )}

          {(traceResult.status === "syntax_error" ||
            traceResult.status === "runtime_error") &&
            traceResult.error && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-md border border-rose-500/40 bg-rose-950/40 text-xs font-mono text-rose-200">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-semibold">
                    {traceResult.status === "syntax_error"
                      ? t("codeVizLab.console.syntaxErrorTitle")
                      : t("codeVizLab.console.runtimeErrorTitle")}{" "}
                    ({traceResult.error.type})
                    {traceResult.error.line
                      ? ` · ${t("codeVizLab.console.lineRef", {
                          line: traceResult.error.line,
                        })}`
                      : ""}
                  </p>
                  <p className="text-rose-300/90">{traceResult.error.message}</p>
                </div>
              </div>
            )}

          {/* Output Console (stdout) */}
          <div className="rounded-lg border border-[#252c37] bg-[#090c10] overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-[#141920] border-b border-[#252c37]">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-mono font-semibold uppercase text-zinc-300">
                {t("codeVizLab.console.title")}
              </span>
            </div>
            <pre className="p-4 font-mono text-xs text-zinc-200 min-h-[96px] max-h-[180px] overflow-y-auto whitespace-pre-wrap">
              {currentStep?.stdout
                ? currentStep.stdout
                : t("codeVizLab.console.emptyOutput")}
            </pre>
          </div>
        </div>

        {/* RIGHT COLUMN: Step Explanation, Call Stack, Heap (lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <StepExplanationPanel step={currentStep} />
          <CallStackPanel frames={currentStep?.callStack ?? []} />
          <MemoryHeapPanel heap={currentStep?.heap ?? {}} />
        </div>
      </div>
    </div>
  );
}
