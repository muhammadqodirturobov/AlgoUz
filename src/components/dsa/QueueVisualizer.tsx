"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowLeftRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import {
  buildInitialQueueState,
  buildQueueOperationTrace,
  QUEUE_OPERATIONS,
  type QueueInitialState,
  type QueueMode,
  type QueueOperationId,
  type QueuePresetId,
} from "@/lib/dsa/queueVisualizerTraces";

const MODES: QueueMode[] = ["simple", "circular", "deque"];
const PRESETS: QueuePresetId[] = [
  "wraparound",
  "standard",
  "duplicatesNegs",
  "single",
  "empty",
];

export default function QueueVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [mode, setMode] = useState<QueueMode>("circular");
  const [preset, setPreset] = useState<QueuePresetId>("wraparound");
  const [liveState, setLiveState] = useState<QueueInitialState | null>(null);
  const [operation, setOperation] = useState<QueueOperationId>("enqueue");
  const [valueInput, setValueInput] = useState<string>("55");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const parsedValue = useMemo(() => {
    const n = Number.parseInt(valueInput.trim(), 10);
    return Number.isNaN(n) ? 55 : n;
  }, [valueInput]);

  const initialState = useMemo(() => {
    if (liveState) return liveState;
    return buildInitialQueueState(preset, mode);
  }, [liveState, preset, mode]);

  const steps = useMemo(
    () =>
      buildQueueOperationTrace(operation, mode, initialState, {
        value: parsedValue,
      }),
    [operation, mode, initialState, parsedValue]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx] ?? steps[0];
  const lastStep = steps[steps.length - 1] ?? step;
  const codeLines = QUEUE_OPERATIONS[operation].codeLinesByMode[mode];

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length]);

  const handleModeChange = (nextMode: QueueMode) => {
    setIsPlaying(false);
    setMode(nextMode);
    setLiveState(null);
    if (nextMode !== "deque" && (operation === "push-front" || operation === "pop-back")) {
      setOperation("enqueue");
    }
    setStepIdx(0);
  };

  const handlePresetChange = (nextPreset: QueuePresetId) => {
    setIsPlaying(false);
    setPreset(nextPreset);
    setLiveState(null);
    setStepIdx(0);
  };

  const handleOpChange = (nextOp: QueueOperationId) => {
    setIsPlaying(false);
    setOperation(nextOp);
    setStepIdx(0);
  };

  const handleCommitResult = () => {
    setIsPlaying(false);
    setLiveState({
      slots: [...lastStep.slots],
      front: lastStep.front,
      rear: lastStep.rear,
      size: lastStep.size,
      capacity: lastStep.capacity,
    });
    setStepIdx(0);
  };

  const visibleOps: QueueOperationId[] =
    mode === "deque"
      ? ["enqueue", "push-front", "dequeue", "pop-back", "peek"]
      : ["enqueue", "dequeue", "peek"];

  const needsValueInput = operation === "enqueue" || operation === "push-front";
  const quickValues = [-12, 0, 25, 55];

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#090c10] p-4 text-zinc-100 sm:p-5">
      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#252c37] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10b981]">
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("dsaHub.queuesLesson.visualizer.eyebrow")}</span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-white">
            {t("dsaHub.queuesLesson.visualizer.title")}
          </h3>
        </div>

        <div className="flex flex-wrap rounded-md border border-[#252c37] bg-[#141920] p-1 font-mono text-xs">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              className={`rounded px-2.5 py-1 font-semibold transition ${
                mode === m
                  ? "bg-[#10b981] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t(`dsaHub.queuesLesson.visualizer.modes.${m}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handlePresetChange(p)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                liveState === null && preset === p
                  ? "border-[#10b981]/60 bg-[#10b981]/15 font-semibold text-emerald-200"
                  : "border-[#252c37] bg-[#141920] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t(`dsaHub.queuesLesson.visualizer.presets.${p}`)}
            </button>
          ))}
        </div>

        {liveState !== null && (
          <span className="rounded border border-blue-500/40 bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] text-blue-200">
            {t("dsaHub.queuesLesson.visualizer.liveBadge")} (size {liveState.size})
          </span>
        )}
      </div>

      {/* Operation Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {visibleOps.map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => handleOpChange(op)}
            className={`rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition ${
              operation === op
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-600 hover:text-white"
            }`}
          >
            {t(`dsaHub.queuesLesson.visualizer.ops.${op}`)}
          </button>
        ))}
      </div>

      {/* Value Input */}
      {needsValueInput && (
        <div className="flex flex-wrap items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2.5">
          <label className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <span>{t("dsaHub.queuesLesson.visualizer.valueLabel")}:</span>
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
            {quickValues.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setValueInput(String(v));
                  setStepIdx(0);
                }}
                className={`rounded border px-2 py-0.5 font-mono text-[11px] transition ${
                  parsedValue === v
                    ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                    : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {v >= 0 ? `+${v}` : v}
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
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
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
              <span>{t("dsaHub.queuesLesson.visualizer.applyResult")}</span>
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

      {/* Main Synchronized Stage */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Slots View + Ring View (when Circular) */}
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                front={step.front}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                rear={step.rear}
              </span>
              <span className="text-zinc-300">
                size={step.size}
                {mode === "circular" ? `/${step.capacity}` : ""}
              </span>
            </div>

            {step.formulaNote && (
              <span className="rounded border border-[#252c37] bg-[#090c10] px-2 py-0.5 text-emerald-300">
                {step.formulaNote}
              </span>
            )}
          </div>

          {/* Slots Row */}
          <div className="rounded-md border border-[#252c37] bg-[#090c10] p-3">
            {step.slots.length === 0 ? (
              <div className="flex h-20 items-center justify-center font-mono text-xs text-zinc-500">
                q = deque([])
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {step.slots.map((val, idx) => {
                  const isFront =
                    mode === "circular"
                      ? idx === step.front
                      : step.size > 0 && idx === 0;
                  const isRear =
                    mode === "circular"
                      ? idx === step.rear
                      : step.size > 0 && idx === step.slots.length - 1;
                  const isActive = step.activeIdx === idx;
                  const isMatched = step.matchedIdx === idx;

                  let boxCls = "border-[#252c37] bg-[#141920] text-zinc-300";
                  if (step.statusTag === "full" && (isActive || isFront || isRear)) {
                    boxCls = "border-rose-400/70 bg-rose-500/15 text-rose-100";
                  } else if (isMatched) {
                    boxCls = "border-emerald-400 bg-emerald-500/20 text-emerald-100";
                  } else if (isActive) {
                    boxCls = "border-amber-400 bg-amber-500/20 text-amber-100";
                  } else if (val === null) {
                    boxCls = "border-[#252c37] bg-[#090c10] text-zinc-600";
                  } else if (isFront) {
                    boxCls = "border-blue-400/70 bg-blue-500/15 text-blue-100";
                  } else if (isRear) {
                    boxCls = "border-violet-400/70 bg-violet-500/15 text-violet-100";
                  }

                  return (
                    <div
                      key={`slot-${idx}`}
                      className={`flex min-w-[60px] flex-col items-center rounded-md border px-2.5 py-2 font-mono text-xs transition ${boxCls}`}
                    >
                      <span className="text-[10px] opacity-65">[{idx}]</span>
                      <span className="my-0.5 font-bold">
                        {val === null ? "None" : val}
                      </span>
                      <div className="flex flex-wrap justify-center gap-1 text-[9px] font-semibold">
                        {isFront && (
                          <span className="rounded bg-blue-500/25 px-1 text-blue-200">
                            FRONT
                          </span>
                        )}
                        {isRear && (
                          <span className="rounded bg-violet-500/25 px-1 text-violet-200">
                            {mode === "circular" ? "WRITE" : "REAR"}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Live Ring Buffer SVG when in Circular Mode */}
          {mode === "circular" && (
            <div className="rounded-md border border-[#252c37] bg-[#090c10] p-2">
              <svg
                viewBox="0 0 600 205"
                className="h-auto w-full"
                role="img"
                aria-label={t("dsaHub.queuesLesson.visualizer.modes.circular")}
              >
                <circle
                  cx="300"
                  cy="104"
                  r="68"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
                {step.slots.map((val, idx) => {
                  const angle = (-90 + idx * (360 / step.capacity)) * (Math.PI / 180);
                  const x = 300 + 68 * Math.cos(angle);
                  const y = 104 + 68 * Math.sin(angle);
                  const isFront = idx === step.front;
                  const isRear = idx === step.rear;
                  const isActive = step.activeIdx === idx;
                  const isMatched = step.matchedIdx === idx;

                  let fill = val === null ? "#090c10" : "#141920";
                  let stroke = val === null ? "#334155" : "#64748b";
                  if (step.statusTag === "full" && isFront) {
                    fill = "rgba(244, 63, 94, 0.22)";
                    stroke = "#fb7185";
                  } else if (isMatched) {
                    fill = "rgba(16, 185, 129, 0.25)";
                    stroke = "#10b981";
                  } else if (isActive) {
                    fill = "rgba(245, 158, 11, 0.25)";
                    stroke = "#f59e0b";
                  } else if (isFront) {
                    stroke = "#60a5fa";
                  } else if (isRear) {
                    stroke = "#a78bfa";
                  }

                  return (
                    <g key={`ring-${idx}`} transform={`translate(${x}, ${y})`}>
                      <circle r="22" fill={fill} stroke={stroke} strokeWidth="2.2" />
                      <text
                        y="4"
                        textAnchor="middle"
                        fill={val === null ? "#52525b" : "#f4f4f5"}
                        fontSize="12"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {val === null ? "·" : val}
                      </text>
                      <text
                        y="-26"
                        textAnchor="middle"
                        fill="#71717a"
                        fontSize="9.5"
                        fontFamily="monospace"
                      >
                        [{idx}]{isFront ? " F" : ""}{isRear ? " W" : ""}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {/* Status & Returned Value Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
            <span className="text-zinc-400">
              {t("dsaHub.queuesLesson.visualizer.statusLabel")}:{" "}
              <strong
                className={
                  step.statusTag === "full" || step.statusTag === "empty"
                    ? "text-rose-300"
                    : step.statusTag === "wrapped"
                    ? "text-amber-300"
                    : "text-emerald-300"
                }
              >
                {t(`dsaHub.queuesLesson.visualizer.tags.${step.statusTag}`)}
              </strong>
            </span>
            {step.returnValue !== null && (
              <span className="rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-200">
                return = {step.returnValue}
              </span>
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
