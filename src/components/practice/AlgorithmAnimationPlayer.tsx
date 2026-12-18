"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code2,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import {
  buildTwoSumTrace,
  type AnimationConfig,
  type TwoSumTraceStep,
} from "@/lib/practice/guides";
import {
  buildBinarySearchTrace,
  buildClimbingStairsTrace,
  buildMergeIntervalsTrace,
  buildReverseLinkedListTrace,
  buildValidBracketsTrace,
} from "@/lib/practice/traces";
import { buildWalkthroughTrace } from "@/lib/practice/walkthroughTraces";
import {
  BinarySearchStage,
  ClimbingStairsStage,
  MergeIntervalsStage,
  ReverseLinkedListStage,
  StepWalkthroughStage,
  ValidBracketsStage,
} from "@/components/practice/AlgorithmVisualStages";

const SPEED_OPTIONS = [
  { label: "0.5x", ms: 2000 },
  { label: "1x", ms: 1200 },
  { label: "1.5x", ms: 800 },
  { label: "2x", ms: 500 },
] as const;

export interface ActiveStepSnapshot {
  stepNumber: number;
  activeLine: number;
  explanation: string;
  variables: Record<string, string>;
}

interface AlgorithmAnimationPlayerProps {
  config: AnimationConfig;
  onLoadCode?: (code: string) => void;
  onStepChange?: (snapshot: ActiveStepSnapshot) => void;
}

function getDefaultCustomText(config: AnimationConfig): string {
  const first = config.presets[0];
  switch (config.kind) {
    case "two-sum-hashmap":
    case "binary-search": {
      const p = first as { nums: number[]; target: number };
      return `${p.nums.join(", ")} | ${p.target}`;
    }
    case "valid-parentheses":
      return (first as { input: string }).input;
    case "reverse-linked-list":
      return (first as { nodes: number[] }).nodes.join(", ");
    case "merge-intervals":
      return JSON.stringify((first as { intervals: Array<[number, number]> }).intervals);
    case "climbing-stairs":
      return String((first as { n: number }).n);
    case "step-walkthrough":
      return "";
  }
}

export default function AlgorithmAnimationPlayer({
  config,
  onLoadCode,
  onStepChange,
}: AlgorithmAnimationPlayerProps) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [presetId, setPresetId] = useState(config.presets[0]?.id ?? "");
  const [customOpen, setCustomOpen] = useState(false);
  const [customText, setCustomText] = useState(() => getDefaultCustomText(config));
  const [customActive, setCustomActive] = useState(false);
  const [customError, setCustomError] = useState<string | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState<number>(1200);

  // Reset when switching between problems
  useEffect(() => {
    setPresetId(config.presets[0]?.id ?? "");
    setCustomText(getDefaultCustomText(config));
    setCustomActive(false);
    setCustomError(null);
    setStepIndex(0);
    setIsPlaying(false);
  }, [config]);

  const parsedCustom = useMemo(() => {
    if (!customActive) return null;
    try {
      if (config.kind === "two-sum-hashmap" || config.kind === "binary-search") {
        const [arrPart, targetPart] = customText.split("|");
        const nums = (arrPart ?? "")
          .split(",")
          .map((s) => Number(s.trim()))
          .filter((n) => Number.isFinite(n))
          .slice(0, 8);
        const target = Number((targetPart ?? "").trim());
        if (nums.length < 2 || !Number.isFinite(target)) return null;
        if (config.kind === "binary-search") nums.sort((a, b) => a - b);
        return { nums, target };
      }
      if (config.kind === "valid-parentheses") {
        const cleaned = customText.replace(/[^()[\]{}]/g, "").slice(0, 12);
        return cleaned.length > 0 ? { input: cleaned } : null;
      }
      if (config.kind === "reverse-linked-list") {
        const nodes = customText
          .split(",")
          .map((s) => Number(s.trim()))
          .filter((n) => Number.isFinite(n))
          .slice(0, 7);
        return nodes.length > 0 ? { nodes } : null;
      }
      if (config.kind === "merge-intervals") {
        const parsed = JSON.parse(customText);
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed.every(
            (item) =>
              Array.isArray(item) &&
              item.length === 2 &&
              typeof item[0] === "number" &&
              typeof item[1] === "number"
          )
        ) {
          return { intervals: parsed.slice(0, 6) as Array<[number, number]> };
        }
        return null;
      }
      if (config.kind === "climbing-stairs") {
        const n = Math.max(1, Math.min(8, Math.round(Number(customText.trim()))));
        return Number.isFinite(n) ? { n } : null;
      }
    } catch {
      return null;
    }
    return null;
  }, [customActive, customText, config.kind]);

  const steps = useMemo(() => {
    switch (config.kind) {
      case "two-sum-hashmap": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        const data = (parsedCustom as { nums: number[]; target: number } | null) ?? preset;
        return buildTwoSumTrace(data.nums, data.target).map((s) => ({
          kind: "two-sum-hashmap" as const,
          stepNumber: s.stepNumber,
          activeLine: s.activeLine,
          variables: s.variables,
          explanation: s.explanation,
          raw: s,
          nums: data.nums,
          target: data.target,
        }));
      }
      case "binary-search": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        const data = (parsedCustom as { nums: number[]; target: number } | null) ?? preset;
        return buildBinarySearchTrace(data.nums, data.target).map((s) => ({
          kind: "binary-search" as const,
          ...s,
        }));
      }
      case "valid-parentheses": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        const data = (parsedCustom as { input: string } | null) ?? preset;
        return buildValidBracketsTrace(data.input).map((s) => ({
          kind: "valid-parentheses" as const,
          ...s,
        }));
      }
      case "reverse-linked-list": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        const data = (parsedCustom as { nodes: number[] } | null) ?? preset;
        return buildReverseLinkedListTrace(data.nodes).map((s) => ({
          kind: "reverse-linked-list" as const,
          ...s,
        }));
      }
      case "merge-intervals": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        const data =
          (parsedCustom as { intervals: Array<[number, number]> } | null) ?? preset;
        return buildMergeIntervalsTrace(data.intervals).map((s) => ({
          kind: "merge-intervals" as const,
          ...s,
        }));
      }
      case "climbing-stairs": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        const data = (parsedCustom as { n: number } | null) ?? preset;
        return buildClimbingStairsTrace(data.n).map((s) => ({
          kind: "climbing-stairs" as const,
          ...s,
        }));
      }
      case "step-walkthrough": {
        const preset =
          config.presets.find((p) => p.id === presetId) ?? config.presets[0];
        return buildWalkthroughTrace(preset).map((s) => ({
          kind: "step-walkthrough" as const,
          ...s,
        }));
      }
    }
  }, [config, presetId, parsedCustom]);

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] ?? steps[0];

  useEffect(() => {
    if (!currentStep || !onStepChange) return;
    onStepChange({
      stepNumber: currentStep.stepNumber,
      activeLine: currentStep.activeLine,
      explanation: currentStep.explanation[lang],
      variables: currentStep.variables,
    });
  }, [currentStep, lang, onStepChange]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, steps.length, speedMs]);

  const handleSelectPreset = (nextId: string) => {
    setIsPlaying(false);
    setCustomActive(false);
    setCustomError(null);
    setPresetId(nextId);
    setStepIndex(0);
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomActive(true);
    setStepIndex(0);
    setIsPlaying(false);
    setCustomError(null);
  };

  const handleTogglePlay = () => {
    if (stepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <div className="space-y-4 rounded-lg border border-[#252c37] bg-[#090c10] p-4 sm:p-5">
      {/* Header & Presets */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#252c37] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10b981]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              <InlineCodeText text={config.title[lang]} />
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
            <InlineCodeText text={config.subtitle[lang]} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {config.presets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => handleSelectPreset(preset.id)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                !customActive && preset.id === presetId
                  ? "border-[#10b981]/50 bg-[#10b981]/12 font-semibold text-emerald-200"
                  : "border-[#252c37] bg-[#141920] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
              }`}
            >
              {preset.label}
            </button>
          ))}
          {config.kind !== "step-walkthrough" && (
            <button
              type="button"
              onClick={() => setCustomOpen((o) => !o)}
              className="inline-flex items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-[#10b981]/50 hover:text-white"
            >
              <SlidersHorizontal className="h-3 w-3" />
              <span>{t("practiceLab.flagship.animation.customInput")}</span>
            </button>
          )}
        </div>
      </div>

      {/* Custom Input Form */}
      {customOpen && config.kind !== "step-walkthrough" && (
        <form
          onSubmit={handleApplyCustom}
          className="flex flex-wrap items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] p-2.5"
        >
          <input
            type="text"
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            aria-label={t("practiceLab.flagship.animation.customInput")}
            className="min-w-[200px] flex-1 rounded border border-[#252c37] bg-[#090c10] px-2.5 py-1.5 font-mono text-xs text-zinc-100 focus:border-[#10b981] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded bg-[#10b981] px-3 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#059669]"
          >
            {t("practiceLab.flagship.animation.applyInput")}
          </button>
          {customError && (
            <span className="text-xs text-rose-300">{customError}</span>
          )}
        </form>
      )}

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex((prev) => Math.max(0, prev - 1));
            }}
            disabled={stepIndex === 0}
            aria-label={t("practiceLab.flagship.animation.prev")}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#252c37] bg-[#141920] text-zinc-200 transition hover:bg-[#1b1f26] disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#10b981] px-3 text-xs font-semibold text-white transition hover:bg-[#059669]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>{t("practiceLab.flagship.animation.pause")}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{t("practiceLab.flagship.animation.play")}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
            }}
            disabled={stepIndex >= steps.length - 1}
            aria-label={t("practiceLab.flagship.animation.next")}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#252c37] bg-[#141920] text-zinc-200 transition hover:bg-[#1b1f26] disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            aria-label={t("practiceLab.flagship.animation.reset")}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 text-xs text-zinc-300 transition hover:bg-[#1b1f26]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {t("practiceLab.flagship.animation.reset")}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-md border border-[#252c37] bg-[#090c10] p-0.5">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSpeedMs(opt.ms)}
                className={`rounded-md px-2 py-1 font-mono text-[11px] transition ${
                  speedMs === opt.ms
                    ? "bg-[#10b981] font-semibold text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-zinc-400">
            {t("practiceLab.flagship.animation.stepCounter", {
              current: stepIndex + 1,
              total: steps.length,
            })}
          </span>
        </div>
      </div>

      {/* Algorithm-Specific Visual Stage */}
      {currentStep.kind === "two-sum-hashmap" && (
        <TwoSumStage
          step={currentStep.raw}
          nums={currentStep.nums}
          target={currentStep.target}
        />
      )}
      {currentStep.kind === "binary-search" && (
        <BinarySearchStage state={currentStep.state} />
      )}
      {currentStep.kind === "valid-parentheses" && (
        <ValidBracketsStage state={currentStep.state} />
      )}
      {currentStep.kind === "reverse-linked-list" && (
        <ReverseLinkedListStage state={currentStep.state} />
      )}
      {currentStep.kind === "merge-intervals" && (
        <MergeIntervalsStage state={currentStep.state} />
      )}
      {currentStep.kind === "climbing-stairs" && (
        <ClimbingStairsStage state={currentStep.state} />
      )}
      {currentStep.kind === "step-walkthrough" && (
        <StepWalkthroughStage state={currentStep.state} />
      )}

      {/* Variables & Memory Inspection */}
      <div className="rounded-md border border-[#252c37] bg-[#141920] p-3.5">
        <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-300">
          {t("practiceLab.flagship.animation.variablesTitle")}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(currentStep.variables).map(([k, v]) => (
            <div
              key={k}
              className="rounded-md border border-violet-500/25 bg-[#090c10] px-2.5 py-1 font-mono text-[11px]"
            >
              <span className="text-zinc-400">{k}: </span>
              <span className="text-violet-300">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Synchronized Code + Step Explanation */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-md border border-[#252c37] bg-[#090c10] p-3.5 lg:col-span-6">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t("practiceLab.flagship.animation.codeSyncTitle")}
            </span>
            {onLoadCode && (
              <button
                type="button"
                onClick={() =>
                  onLoadCode(config.editorCode ?? config.codeLines.join("\n"))
                }
                className="inline-flex items-center gap-1 rounded-md border border-[#10b981]/40 bg-[#10b981]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-200 transition hover:bg-[#10b981]/20"
              >
                <Code2 className="h-3 w-3" />
                <span>{t("practiceLab.flagship.loadIntoEditor")}</span>
              </button>
            )}
          </div>
          <div className="overflow-x-auto font-mono text-xs">
            {config.codeLines.map((line, idx) => {
              const lineNum = idx + 1;
              const isActive = currentStep.activeLine === lineNum;
              return (
                <div
                  key={lineNum}
                  className={`flex items-center gap-3 rounded px-2 py-0.5 transition-colors motion-reduce:transition-none ${
                    isActive
                      ? "border-l-2 border-[#10b981] bg-[#10b981]/14 text-white"
                      : "text-zinc-400"
                  }`}
                >
                  <span className="w-4 select-none text-right text-[11px] text-zinc-600">
                    {lineNum}
                  </span>
                  <code className="whitespace-pre">{line}</code>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-md border border-[#10b981]/25 bg-[#10b981]/5 p-4 lg:col-span-6">
          <div>
            <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              {t("practiceLab.flagship.animation.explanationTitle")}
            </div>
            <p className="text-sm leading-relaxed text-zinc-200">
              <InlineCodeText text={currentStep.explanation[lang]} />
            </p>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#242933]">
            <div
              className="h-full rounded-full bg-[#10b981] transition-all duration-300 motion-reduce:transition-none"
              style={{
                width: `${((stepIndex + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function TwoSumStage({
  step,
  nums,
  target,
}: {
  step: TwoSumTraceStep;
  nums: number[];
  target: number;
}) {
  const { t } = useTranslation("modules");
  const n = nums.length;
  const matchedPair = step.resultIndices;

  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <div className="space-y-4 rounded-md border border-[#252c37] bg-[#141920] p-4 xl:col-span-7">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono font-semibold uppercase tracking-wider text-zinc-400">
            {t("practiceLab.flagship.animation.inputArrayLabel")}
          </span>
          <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-amber-300">
            target = {target}
          </span>
        </div>

        {matchedPair && (
          <div className="overflow-hidden">
            <svg viewBox={`0 0 ${n * 100} 36`} className="h-8 w-full" aria-hidden="true">
              {(() => {
                const x1 = matchedPair[0] * 100 + 50;
                const x2 = matchedPair[1] * 100 + 50;
                const mid = (x1 + x2) / 2;
                return (
                  <>
                    <path
                      d={`M ${x1} 34 Q ${mid} 4 ${x2} 34`}
                      fill="none"
                      stroke="#34d399"
                      strokeWidth="2.5"
                      strokeDasharray="4 3"
                    />
                    <circle cx={x1} cy="32" r="3.5" fill="#34d399" />
                    <circle cx={x2} cy="32" r="3.5" fill="#34d399" />
                  </>
                );
              })()}
            </svg>
          </div>
        )}

        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {nums.map((val, idx) => {
            const isCurrent = step.currentIndex === idx;
            const isResult =
              matchedPair !== null &&
              (matchedPair[0] === idx || matchedPair[1] === idx);
            const isEarlierMatch = step.matchedIndex === idx;

            return (
              <div
                key={`${idx}-${val}`}
                className={`relative flex flex-col items-center rounded-md border p-2.5 transition-all motion-reduce:transition-none ${
                  isResult
                    ? "border-emerald-400 bg-emerald-500/15"
                    : isEarlierMatch
                    ? "border-blue-400 bg-blue-500/15"
                    : isCurrent
                    ? "border-amber-400 bg-amber-500/12"
                    : "border-[#252c37] bg-[#090c10]"
                }`}
              >
                <span className="font-mono text-[10px] text-blue-400/80">[{idx}]</span>
                <span className="mt-1 font-mono text-base font-bold text-white sm:text-lg">
                  {val}
                </span>
                {isCurrent && (
                  <span className="mt-1 rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
                    i = {idx}
                  </span>
                )}
                {!isCurrent && isEarlierMatch && (
                  <span className="mt-1 rounded bg-blue-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-blue-300">
                    seen[{step.complement}]
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-md border border-[#252c37] bg-[#090c10] p-3 font-mono text-xs">
          {step.currentValue !== null && step.complement !== null ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-zinc-300">
                <span className="text-zinc-500">need = </span>
                <span className="text-amber-300">{target}</span>
                <span className="text-zinc-500"> - </span>
                <span className="text-emerald-300">{step.currentValue}</span>
                <span className="text-zinc-500"> = </span>
                <span className="font-bold text-white">{step.complement}</span>
              </div>
              <span
                className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${
                  step.complementExists
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "border-[#252c37] bg-[#141920] text-zinc-300"
                }`}
              >
                {step.complementExists
                  ? t("practiceLab.flagship.animation.complementFound", {
                      need: step.complement,
                      idx: step.matchedIndex,
                    })
                  : t("practiceLab.flagship.animation.complementMissing", {
                      need: step.complement,
                    })}
              </span>
            </div>
          ) : (
            <div className="text-zinc-500">
              {t("practiceLab.flagship.animation.waitingPointer")}
            </div>
          )}
        </div>

        {matchedPair && (
          <div className="flex items-center justify-between rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2.5 text-xs">
            <div className="flex items-center gap-2 font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>{t("practiceLab.flagship.animation.answerFound")}</span>
            </div>
            <span className="rounded-md bg-[#090c10] px-2.5 py-1 font-mono font-bold text-emerald-300">
              [{matchedPair[0]}, {matchedPair[1]}]
            </span>
          </div>
        )}
      </div>

      <div className="rounded-md border border-[#252c37] bg-[#141920] p-4 xl:col-span-5">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-teal-300">
            {t("practiceLab.flagship.animation.hashMapTitle")}
          </span>
          <span className="font-mono text-[11px] text-zinc-500">
            {t("practiceLab.flagship.animation.entriesCount", {
              count: step.hashMap.length,
            })}
          </span>
        </div>

        {step.hashMap.length === 0 ? (
          <div className="rounded-md border border-dashed border-[#252c37] bg-[#090c10] p-4 text-center font-mono text-xs text-zinc-500">
            seen = {"{}"}
          </div>
        ) : (
          <div className="space-y-2">
            <div className="grid grid-cols-2 px-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              <span>{t("practiceLab.flagship.animation.mapKey")}</span>
              <span>{t("practiceLab.flagship.animation.mapValue")}</span>
            </div>
            {step.hashMap.map((entry) => (
              <div
                key={entry.key}
                className={`grid grid-cols-2 items-center rounded-md border px-3 py-2 font-mono text-xs ${
                  entry.isMatched
                    ? "border-emerald-400 bg-emerald-500/15 text-emerald-200"
                    : entry.isNew
                    ? "border-teal-400 bg-teal-500/12 text-teal-200"
                    : "border-[#252c37] bg-[#090c10] text-zinc-200"
                }`}
              >
                <span className="font-semibold">{entry.key}</span>
                <div className="flex items-center justify-between">
                  <span>{entry.value}</span>
                  {entry.isNew && (
                    <span className="rounded bg-teal-500/20 px-1.5 py-0.5 text-[10px] text-teal-300">
                      +new
                    </span>
                  )}
                  {entry.isMatched && (
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
                      match
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
