"use client";

import React from "react";
import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useTranslation } from "react-i18next";

export const SPEED_OPTIONS = [
  { label: "0.5×", delayMs: 900 },
  { label: "1×", delayMs: 450 },
  { label: "2×", delayMs: 220 },
  { label: "4×", delayMs: 100 },
] as const;

interface TraceControlsProps {
  totalSteps: number;
  stepIdx: number;
  isPlaying: boolean;
  speedIdx: number;
  onPlayPause: () => void;
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  onSeek: (index: number) => void;
  onSpeedChange: (speedIdx: number) => void;
}

export default function TraceControls({
  totalSteps,
  stepIdx,
  isPlaying,
  speedIdx,
  onPlayPause,
  onPrev,
  onNext,
  onReset,
  onSeek,
  onSpeedChange,
}: TraceControlsProps) {
  const { t } = useTranslation("modules");
  const hasSteps = totalSteps > 0;
  const isFirst = stepIdx <= 0;
  const isLast = !hasSteps || stepIdx >= totalSteps - 1;

  return (
    <div className="flex flex-col gap-3 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
      {/* Timeline Scrubber */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>
            {hasSteps
              ? t("codeVizLab.controls.stepCounter", {
                  current: stepIdx + 1,
                  total: totalSteps,
                })
              : t("codeVizLab.controls.stepCounter", { current: 0, total: 0 })}
          </span>
          <span className="text-indigo-300 font-semibold tabular-nums">
            {hasSteps
              ? `${Math.round(((stepIdx + 1) / totalSteps) * 100)}%`
              : "0%"}
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={hasSteps ? stepIdx : 0}
          disabled={!hasSteps}
          aria-label={t("codeVizLab.controls.sliderAria")}
          onChange={(e) => onSeek(Number(e.target.value))}
          className="w-full h-2 rounded-lg bg-zinc-800 accent-indigo-500 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        />
      </div>

      {/* Buttons & Speed Control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasSteps || (isFirst && !isPlaying)}
            title={t("codeVizLab.controls.reset")}
            className="p-2 rounded-xl border border-zinc-700 bg-zinc-800/80 text-slate-300 hover:text-white hover:border-zinc-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onPrev}
            disabled={!hasSteps || isFirst || isPlaying}
            title={t("codeVizLab.controls.prev")}
            className="flex items-center gap-1 px-3 py-2 rounded-xl border border-zinc-700 bg-zinc-800/80 text-xs font-mono text-slate-300 hover:text-white hover:border-zinc-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <SkipBack className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t("codeVizLab.controls.prev")}</span>
          </button>

          <button
            type="button"
            onClick={onPlayPause}
            disabled={!hasSteps}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>{t("codeVizLab.controls.pause")}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>{t("codeVizLab.controls.play")}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasSteps || isLast || isPlaying}
            title={t("codeVizLab.controls.next")}
            className="flex items-center gap-1 px-3 py-2 rounded-xl border border-zinc-700 bg-zinc-800/80 text-xs font-mono text-slate-300 hover:text-white hover:border-zinc-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">{t("codeVizLab.controls.next")}</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-slate-400">
            {t("codeVizLab.controls.speed")}
          </span>
          <div className="inline-flex rounded-lg bg-zinc-950 border border-zinc-800 p-0.5">
            {SPEED_OPTIONS.map((opt, idx) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onSpeedChange(idx)}
                className={`px-2 py-1 rounded text-[11px] font-mono transition-colors ${
                  speedIdx === idx
                    ? "bg-indigo-600 text-white font-semibold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
