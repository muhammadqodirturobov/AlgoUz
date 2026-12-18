"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  buildActivityTrace,
  buildKnapsackTrace,
  getActivityPreset,
  getKnapsackPreset,
  GREEDY_VIS_CODE,
  type ActivityPresetId,
  type GreedyVisMode,
  type KnapsackPresetId,
} from "@/lib/dsa/greedyVisualizerTraces";
import { InlineCodeText } from "@/components/ui/primitives";

export default function GreedyVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [mode, setMode] = useState<GreedyVisMode>("activity");
  const [actPreset, setActPreset] = useState<ActivityPresetId>("standard");
  const [knapPreset, setKnapPreset] = useState<KnapsackPresetId>("cap-50");
  const [capacity, setCapacity] = useState<number>(50);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const actSteps = useMemo(
    () => buildActivityTrace(getActivityPreset(actPreset)),
    [actPreset]
  );

  const knapSteps = useMemo(() => {
    const presetData = getKnapsackPreset(knapPreset);
    return buildKnapsackTrace(capacity, presetData.items);
  }, [knapPreset, capacity]);

  const totalSteps = mode === "activity" ? actSteps.length : knapSteps.length;
  const safeIdx = Math.min(stepIdx, Math.max(0, totalSteps - 1));
  const codeLines = GREEDY_VIS_CODE[mode];

  const actStep = actSteps[Math.min(safeIdx, actSteps.length - 1)];
  const knapStep = knapSteps[Math.min(safeIdx, knapSteps.length - 1)];
  const activeLine = mode === "activity" ? actStep.codeLine : knapStep.codeLine;
  const statusNote = mode === "activity" ? actStep.statusNote : knapStep.statusNote;
  const explanation = mode === "activity" ? actStep.explanation : knapStep.explanation;

  useEffect(() => {
    if (!isPlaying) return;
    if (safeIdx >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeIdx, totalSteps]);

  const maxTimelineEnd = useMemo(() => {
    const maxEnd = Math.max(10, ...actStep.intervals.map((i) => i.end));
    return maxEnd;
  }, [actStep.intervals]);

  return (
    <div className="theme-dark min-w-0 space-y-4 overflow-hidden rounded-xl border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252c37] pb-3.5">
        <div className="flex min-w-0 items-center gap-2">
          <Layers className="h-4 w-4 shrink-0 text-emerald-400" />
          <div className="min-w-0">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("dsaHub.greedyLesson.visualizer.eyebrow")}
            </div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              {t("dsaHub.greedyLesson.visualizer.title")}
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["activity", "knapsack"] as GreedyVisMode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setMode(m);
                setStepIdx(0);
              }}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition ${
                mode === m
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                  : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {t(`dsaHub.greedyLesson.visualizer.modes.${m}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Presets / Capacity Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {mode === "activity" ? (
          <div className="flex flex-wrap gap-1.5">
            {(["standard", "overlap-trap"] as ActivityPresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActPreset(id);
                  setStepIdx(0);
                }}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                  actPreset === id
                    ? "border-blue-400/50 bg-blue-500/15 text-blue-200"
                    : "border-[#252c37] bg-[#141920] text-zinc-400 hover:border-zinc-600 hover:text-white"
                }`}
              >
                {t(`dsaHub.greedyLesson.visualizer.actPresets.${id}`)}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            {(["cap-50", "cap-35"] as KnapsackPresetId[]).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setKnapPreset(id);
                  setCapacity(getKnapsackPreset(id).capacity);
                  setStepIdx(0);
                }}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                  knapPreset === id
                    ? "border-blue-400/50 bg-blue-500/15 text-blue-200"
                    : "border-[#252c37] bg-[#141920] text-zinc-400 hover:border-zinc-600 hover:text-white"
                }`}
              >
                {t(`dsaHub.greedyLesson.visualizer.knapPresets.${id}`)}
              </button>
            ))}
            <label className="flex items-center gap-1.5 rounded border border-[#252c37] bg-[#141920] px-2.5 py-1 font-mono text-xs text-zinc-300">
              <span>{t("dsaHub.greedyLesson.visualizer.capacityLabel")}:</span>
              <input
                type="number"
                min={0}
                max={100}
                value={capacity}
                onChange={(e) => {
                  setIsPlaying(false);
                  setCapacity(Math.max(0, Math.min(100, Number(e.target.value) || 0)));
                  setStepIdx(0);
                }}
                className="w-14 rounded border border-[#252c37] bg-[#090c10] px-1.5 py-0.5 text-xs text-amber-300"
              />
            </label>
          </div>
        )}

        <span className="rounded border border-[#252c37] bg-[#141920] px-2 py-1 font-mono text-[11px] text-emerald-300">
          {statusNote[lang]}
        </span>
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#252c37] bg-[#141920]/70 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safeIdx === 0}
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
            disabled={totalSteps <= 1}
            onClick={() => {
              if (safeIdx >= totalSteps - 1) setStepIdx(0);
              setIsPlaying((p) => !p);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-3 font-mono text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-40"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>
              {isPlaying
                ? t("dsaHub.binaryTreesLesson.visualizer.pause")
                : t("dsaHub.binaryTreesLesson.visualizer.play")}
            </span>
          </button>

          <button
            type="button"
            disabled={safeIdx >= totalSteps - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(totalSteps - 1, p + 1));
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
        </div>

        <span className="font-mono text-xs text-zinc-400">
          {t("practiceLab.flagship.animation.stepCounter", {
            current: safeIdx + 1,
            total: totalSteps,
          })}
        </span>
      </div>

      {/* Main Split: Visual Stage + Synchronized Python Code */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="min-w-0 space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          {mode === "activity" ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                <span>
                  {t("dsaHub.greedyLesson.visualizer.lastEndLabel")}:{" "}
                  <strong className="text-emerald-300">
                    {actStep.lastEnd === null ? "— (-∞)" : actStep.lastEnd}
                  </strong>
                </span>
                <span>
                  {t("dsaHub.greedyLesson.visualizer.selectedLabel")}:{" "}
                  <strong className="text-sky-300">
                    [{actStep.selectedIds.join(", ") || "—"}]
                  </strong>
                </span>
              </div>

              {/* Interval Timeline */}
              <div className="space-y-2 rounded-md border border-[#252c37] bg-[#090c10] p-3">
                {actStep.intervals.map((iv) => {
                  const isAccepted = actStep.selectedIds.includes(iv.id);
                  const isRejected = actStep.rejectedIds.includes(iv.id);
                  const isActive = actStep.activeId === iv.id;
                  const leftPct = (iv.start / maxTimelineEnd) * 100;
                  const widthPct = Math.max(8, ((iv.end - iv.start) / maxTimelineEnd) * 100);

                  const barColor = isAccepted
                    ? "border-emerald-400 bg-emerald-500/30 text-emerald-100"
                    : isRejected
                    ? "border-rose-500/50 bg-rose-500/20 text-rose-200 line-through"
                    : isActive
                    ? "border-amber-400 bg-amber-500/30 text-amber-100"
                    : "border-zinc-600 bg-zinc-800/80 text-zinc-300";

                  return (
                    <div key={iv.id} className="flex items-center gap-2 font-mono text-xs">
                      <span className="w-16 shrink-0 text-[11px] text-zinc-300">
                        {iv.id} [{iv.start},{iv.end}]
                      </span>
                      <div className="relative h-6 flex-1 rounded bg-[#141920]">
                        <div
                          style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                          className={`absolute top-0.5 flex h-5 items-center justify-center rounded border px-1 text-[10px] font-semibold transition-all ${barColor}`}
                        >
                          {iv.start}-{iv.end}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                <span>
                  {t("dsaHub.greedyLesson.visualizer.usedCapLabel")}:{" "}
                  <strong className="text-amber-300">
                    {knapStep.usedWeight} / {knapStep.capacity}
                  </strong>
                </span>
                <span>
                  {t("dsaHub.greedyLesson.visualizer.totalValLabel")}:{" "}
                  <strong className="text-emerald-300">{knapStep.totalValue}</strong>
                </span>
              </div>

              {/* Capacity Progress Bar */}
              <div className="h-4 w-full overflow-hidden rounded-full border border-[#252c37] bg-[#090c10]">
                <div
                  style={{
                    width: `${
                      knapStep.capacity > 0
                        ? Math.min(100, (knapStep.usedWeight / knapStep.capacity) * 100)
                        : 0
                    }%`,
                  }}
                  className="h-full bg-emerald-500 transition-all"
                />
              </div>

              {/* Ranked Item Rows */}
              <div className="space-y-2 rounded-md border border-[#252c37] bg-[#090c10] p-3">
                {knapStep.items.map((item) => {
                  const pick = knapStep.picks.find((p) => p.id === item.id);
                  const isSkipped = knapStep.skippedIds.includes(item.id);
                  const isActive = knapStep.activeId === item.id;
                  const pct = pick ? Math.round(pick.fraction * 100) : 0;

                  return (
                    <div
                      key={item.id}
                      className={`flex flex-wrap items-center justify-between gap-2 rounded border px-2.5 py-2 font-mono text-xs ${
                        pick
                          ? "border-emerald-500/45 bg-emerald-500/12 text-emerald-100"
                          : isSkipped
                          ? "border-rose-500/35 bg-rose-500/10 text-rose-200"
                          : isActive
                          ? "border-amber-500/45 bg-amber-500/12 text-amber-100"
                          : "border-[#252c37] bg-[#141920] text-zinc-300"
                      }`}
                    >
                      <span>
                        {item.id}: w={item.weight}, v={item.value} (ratio {(item.value / item.weight).toFixed(1)})
                      </span>
                      <span className="font-semibold">
                        {pick
                          ? `${pct}% (+${pick.gainedValue})`
                          : isSkipped
                          ? "0% (Full)"
                          : "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Synchronized Code & Explanation */}
        <div className="flex min-w-0 flex-col justify-between space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t("dsaHub.binaryTreesLesson.visualizer.codeTitle")}
            </div>
            <div className="overflow-x-auto rounded-md border border-[#252c37] bg-[#090c10] py-2 font-mono text-xs">
              {codeLines.map((line, idx) => {
                const active = activeLine === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 px-3 py-0.5 ${
                      active
                        ? "border-l-2 border-emerald-400 bg-emerald-500/15 text-emerald-100"
                        : "border-l-2 border-transparent text-zinc-400"
                    }`}
                  >
                    <span className="w-4 shrink-0 select-none text-right text-[11px] text-zinc-600">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs leading-relaxed text-emerald-100">
            <InlineCodeText text={explanation[lang]} />
          </div>
        </div>
      </div>
    </div>
  );
}
