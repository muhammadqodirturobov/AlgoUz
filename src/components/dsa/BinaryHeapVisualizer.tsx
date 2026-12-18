"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowDownUp,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import {
  buildHeapOperationTrace,
  buildValidHeapArray,
  computeHeapTreeLayout,
  HEAP_OPERATIONS,
  HEAP_PRESET_ARRAYS,
  type HeapMode,
  type HeapOperationId,
  type HeapPresetId,
} from "@/lib/dsa/heapVisualizerTraces";

const PRESETS: HeapPresetId[] = [
  "unsorted",
  "duplicates",
  "negatives",
  "single",
  "empty",
];

const OPERATIONS: HeapOperationId[] = [
  "build-heap",
  "insert",
  "extract",
  "peek",
];

export default function BinaryHeapVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [mode, setMode] = useState<HeapMode>("min");
  const [preset, setPreset] = useState<HeapPresetId>("unsorted");
  const [customHeap, setCustomHeap] = useState<number[] | null>(null);
  const [operation, setOperation] = useState<HeapOperationId>("build-heap");
  const [valueInput, setValueInput] = useState<string>("5");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const parsedValue = useMemo(() => {
    const n = Number.parseInt(valueInput.trim(), 10);
    return Number.isNaN(n) ? (mode === "min" ? 5 : 52) : n;
  }, [valueInput, mode]);

  const inputArray = useMemo(() => {
    if (customHeap !== null) return customHeap;
    return HEAP_PRESET_ARRAYS[preset];
  }, [customHeap, preset]);

  const steps = useMemo(
    () =>
      buildHeapOperationTrace(operation, mode, inputArray, {
        value: parsedValue,
      }),
    [operation, mode, inputArray, parsedValue]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx] ?? steps[0];
  const lastStep = steps[steps.length - 1] ?? step;
  const codeLines = HEAP_OPERATIONS[operation].codeLines;
  const treeNodes = useMemo(
    () => computeHeapTreeLayout(step.array),
    [step.array]
  );

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 900);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length]);

  const handleModeChange = (nextMode: HeapMode) => {
    setIsPlaying(false);
    setMode(nextMode);
    if (customHeap !== null) {
      setCustomHeap(buildValidHeapArray(customHeap, nextMode));
    }
    setValueInput(nextMode === "min" ? "5" : "52");
    setStepIdx(0);
  };

  const handleSelectPreset = (nextPreset: HeapPresetId) => {
    setIsPlaying(false);
    setPreset(nextPreset);
    setCustomHeap(null);
    setStepIdx(0);
  };

  const handleSelectOperation = (nextOp: HeapOperationId) => {
    setIsPlaying(false);
    setOperation(nextOp);
    setStepIdx(0);
  };

  const handleCommitResult = () => {
    setIsPlaying(false);
    setCustomHeap([...lastStep.array]);
    setStepIdx(0);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIdx(0);
  };

  const isSwapIndex = (idx: number) =>
    step.swapIndices !== null &&
    (step.swapIndices[0] === idx || step.swapIndices[1] === idx);

  const isSwapEdge = (parentIdx: number | null, childIdx: number) =>
    parentIdx !== null &&
    step.swapIndices !== null &&
    ((step.swapIndices[0] === parentIdx && step.swapIndices[1] === childIdx) ||
      (step.swapIndices[1] === parentIdx && step.swapIndices[0] === childIdx));

  const getRoleStyle = (idx: number) => {
    if (isSwapIndex(idx)) {
      return {
        svgFill: "rgba(244, 63, 94, 0.24)",
        svgStroke: "#fb7185",
        svgText: "#ffe4e6",
        cellClass: "border-rose-400 bg-rose-500/20 text-rose-100",
      };
    }
    if (step.matchedIndex === idx) {
      return {
        svgFill: "rgba(16, 185, 129, 0.25)",
        svgStroke: "#10b981",
        svgText: "#ecfdf5",
        cellClass: "border-emerald-400 bg-emerald-500/20 text-emerald-100",
      };
    }
    if (step.activeIndex === idx) {
      return {
        svgFill: "rgba(245, 158, 11, 0.24)",
        svgStroke: "#f59e0b",
        svgText: "#fffbeb",
        cellClass: "border-amber-400 bg-amber-500/20 text-amber-100",
      };
    }
    if (step.parentIndex === idx) {
      return {
        svgFill: "rgba(59, 130, 246, 0.22)",
        svgStroke: "#60a5fa",
        svgText: "#dbeafe",
        cellClass: "border-blue-400 bg-blue-500/20 text-blue-100",
      };
    }
    if (step.childIndices.includes(idx)) {
      return {
        svgFill: "rgba(139, 92, 246, 0.22)",
        svgStroke: "#a78bfa",
        svgText: "#ede9fe",
        cellClass: "border-violet-400 bg-violet-500/20 text-violet-100",
      };
    }
    return {
      svgFill: "#141920",
      svgStroke: "#475569",
      svgText: "#e4e4e7",
      cellClass: "border-[#252c37] bg-[#090c10] text-zinc-200",
    };
  };

  const quickInsertChips = mode === "min" ? [-15, 0, 5, 22] : [-5, 15, 52, 90];

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#090c10] p-4 text-zinc-100 sm:p-5">
      {/* Header & Min/Max Mode Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#252c37] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10b981]">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("dsaHub.heapsLesson.visualizer.eyebrow")}</span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-white">
            {t("dsaHub.heapsLesson.visualizer.title")}
          </h3>
        </div>

        {/* Min-Heap / Max-Heap Toggle */}
        <div className="inline-flex rounded-md border border-[#252c37] bg-[#141920] p-1 font-mono text-xs">
          {(["min", "max"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              className={`rounded px-3 py-1 font-semibold transition ${
                mode === m
                  ? "bg-[#10b981] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t(`dsaHub.heapsLesson.visualizer.modes.${m}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Presets Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handleSelectPreset(p)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                customHeap === null && preset === p
                  ? "border-[#10b981]/60 bg-[#10b981]/15 font-semibold text-emerald-200"
                  : "border-[#252c37] bg-[#141920] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t(`dsaHub.heapsLesson.visualizer.presets.${p}`)}
            </button>
          ))}
        </div>

        {customHeap !== null && (
          <span className="rounded border border-blue-500/40 bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] text-blue-200">
            {t("dsaHub.heapsLesson.visualizer.liveHeapBadge")} [{customHeap.join(", ")}]
          </span>
        )}
      </div>

      {/* Operation Tabs */}
      <div className="flex flex-wrap gap-1.5">
        {OPERATIONS.map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => handleSelectOperation(op)}
            className={`rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition ${
              operation === op
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-600 hover:text-white"
            }`}
          >
            {t(`dsaHub.heapsLesson.visualizer.ops.${op}`)}
          </button>
        ))}
      </div>

      {/* Numeric Value Input Bar for Insert */}
      {operation === "insert" && (
        <div className="flex flex-wrap items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2.5">
          <label className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <span>{t("dsaHub.heapsLesson.visualizer.insertLabel")}:</span>
            <input
              type="number"
              value={valueInput}
              onChange={(e) => {
                setIsPlaying(false);
                setValueInput(e.target.value);
                setStepIdx(0);
              }}
              className="w-20 rounded border border-[#252c37] bg-[#090c10] px-2 py-1 font-mono text-xs text-white focus:border-[#10b981] focus:outline-none"
            />
          </label>
          <div className="flex flex-wrap items-center gap-1.5">
            {quickInsertChips.map((chipVal) => (
              <button
                key={chipVal}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setValueInput(String(chipVal));
                  setStepIdx(0);
                }}
                className={`rounded border px-2 py-0.5 font-mono text-[11px] transition ${
                  parsedValue === chipVal
                    ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                    : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {chipVal >= 0 ? `+${chipVal}` : chipVal}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safeStepIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-200 transition hover:bg-[#1f2631] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{t("dsaHub.binaryTreesLesson.visualizer.prev")}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (safeStepIdx >= steps.length - 1) {
                setStepIdx(0);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#10b981] px-3 font-mono text-xs font-semibold text-white transition hover:bg-[#059669]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>{t("dsaHub.binaryTreesLesson.visualizer.pause")}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>{t("dsaHub.binaryTreesLesson.visualizer.play")}</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={safeStepIdx >= steps.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-200 transition hover:bg-[#1f2631] disabled:opacity-40"
          >
            <span>{t("dsaHub.binaryTreesLesson.visualizer.next")}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-300 transition hover:bg-[#1f2631]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("dsaHub.binaryTreesLesson.visualizer.reset")}</span>
          </button>

          {safeStepIdx === steps.length - 1 && operation !== "peek" && (
            <button
              type="button"
              onClick={handleCommitResult}
              className="inline-flex h-8 items-center gap-1 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2.5 font-mono text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25"
            >
              <Check className="h-3.5 w-3.5" />
              <span>{t("dsaHub.heapsLesson.visualizer.applyResult")}</span>
            </button>
          )}
        </div>

        <span className="font-mono text-xs text-zinc-400">
          {t("practiceLab.flagship.animation.stepCounter", {
            current: safeStepIdx + 1,
            total: steps.length,
          })}
        </span>
      </div>

      {/* Synchronized Workspace: Tree SVG + Array Bar + Python Code */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Complete Binary Tree + Synchronized Array */}
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          {/* Legend + Live Comparison */}
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t("dsaHub.heapsLesson.visualizer.legendActive")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                {t("dsaHub.heapsLesson.visualizer.legendParent")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                {t("dsaHub.heapsLesson.visualizer.legendChild")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                {t("dsaHub.heapsLesson.visualizer.legendSwap")}
              </span>
            </div>

            {step.comparisonText && (
              <span className="rounded border border-[#252c37] bg-[#090c10] px-2 py-0.5 text-emerald-300">
                {step.comparisonText}
              </span>
            )}
          </div>

          {/* Tree Canvas */}
          <div className="rounded-md border border-[#252c37] bg-[#090c10] p-2">
            {treeNodes.length === 0 ? (
              <div className="flex h-48 items-center justify-center font-mono text-xs text-zinc-500">
                heap = []
              </div>
            ) : (
              <svg
                viewBox="0 0 600 265"
                className="h-auto w-full"
                role="img"
                aria-label={t("dsaHub.heapsLesson.visualizer.title")}
              >
                {/* Edges */}
                {treeNodes.map((node) => {
                  if (node.parentIndex === null) return null;
                  const parent = treeNodes[node.parentIndex];
                  const swapEdge = isSwapEdge(node.parentIndex, node.index);
                  return (
                    <line
                      key={`edge-${node.index}`}
                      x1={parent.x}
                      y1={parent.y}
                      x2={node.x}
                      y2={node.y}
                      stroke={swapEdge ? "#fb7185" : "#334155"}
                      strokeWidth={swapEdge ? 3 : 2}
                      strokeDasharray={swapEdge ? "5 4" : undefined}
                    />
                  );
                })}

                {/* Nodes */}
                {treeNodes.map((node) => {
                  const style = getRoleStyle(node.index);
                  return (
                    <g key={`tn-${node.index}`} transform={`translate(${node.x}, ${node.y})`}>
                      <circle
                        r="19"
                        fill={style.svgFill}
                        stroke={style.svgStroke}
                        strokeWidth={
                          step.activeIndex === node.index ||
                          isSwapIndex(node.index) ||
                          step.matchedIndex === node.index
                            ? 2.5
                            : 1.8
                        }
                      />
                      <text
                        y="5"
                        textAnchor="middle"
                        fill={style.svgText}
                        fontSize="13"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {node.val}
                      </text>
                      <text
                        y="-24"
                        textAnchor="middle"
                        fill="#71717a"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        [{node.index}]
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* Synchronized Array View */}
          <div className="space-y-1.5 rounded-md border border-[#252c37] bg-[#090c10] p-3 font-mono text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                {t("dsaHub.heapsLesson.visualizer.arrayLabel")}
              </span>
              {step.extractedValue !== null && (
                <span className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-[11px] text-emerald-200">
                  <ArrowDownUp className="h-3 w-3" />
                  {operation === "peek" ? "peek" : "pop"} = {step.extractedValue}
                </span>
              )}
            </div>

            {step.array.length === 0 ? (
              <div className="text-zinc-500">[]</div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {step.array.map((val, idx) => {
                  const { cellClass } = getRoleStyle(idx);
                  return (
                    <div
                      key={`arr-${idx}`}
                      className={`flex min-w-[46px] flex-col items-center rounded border px-2 py-1 ${cellClass}`}
                    >
                      <span className="text-[10px] opacity-65">[{idx}]</span>
                      <span className="font-bold">{val}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right: Synchronized Code & Explanation */}
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            {t("dsaHub.binaryTreesLesson.visualizer.codeTitle")}
          </div>

          <div className="overflow-x-auto rounded-md border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-xs leading-relaxed">
            {codeLines.map((line, idx) => {
              const lineNum = idx + 1;
              const active = step.activeLine === lineNum;
              return (
                <div
                  key={lineNum}
                  className={`flex items-start gap-2.5 rounded px-2 py-0.5 ${
                    active
                      ? "bg-[#10b981]/18 text-emerald-100"
                      : "text-zinc-400"
                  }`}
                >
                  <span className="w-4 shrink-0 select-none text-right text-[10px] text-zinc-600">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </div>

          <div className="rounded-md border border-[#10b981]/30 bg-[#10b981]/8 p-3">
            <p className="text-xs leading-relaxed text-zinc-100">
              <InlineCodeText text={step.explanation[lang]} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
