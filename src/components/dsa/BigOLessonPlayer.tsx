"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  BIG_O_LESSON,
  BIG_O_PRESET_SIZES,
  buildSearchComparisonTrace,
  estimateOps,
  formatOpsCount,
  type ComplexityClassId,
} from "@/lib/dsa/bigOLesson";
import { useDsaLessonsProgress } from "@/lib/dsa/useDsaLessonsProgress";
import { getCatalogItemBySlug } from "@/lib/practice/catalog";
import { Badge, InlineCodeText } from "@/components/ui/primitives";

const RACE_ARRAY = [2, 5, 8, 12, 16, 23, 38, 45, 56, 72, 84, 91];
const RACE_TARGETS = [5, 23, 72, 91, 99] as const;

const CHART_CLASSES: Array<{
  id: ComplexityClassId;
  label: string;
  color: string;
}> = [
  { id: "O(1)", label: "O(1)", color: "#10b981" },
  { id: "O(log n)", label: "O(log n)", color: "#2dd4bf" },
  { id: "O(n)", label: "O(n)", color: "#60a5fa" },
  { id: "O(n log n)", label: "O(n log n)", color: "#fbbf24" },
  { id: "O(n^2)", label: "O(n²)", color: "#a78bfa" },
  { id: "O(2^n)", label: "O(2ⁿ)", color: "#fb7185" },
];

export default function BigOLessonPlayer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const {
    progress: lessonProgress,
    isLoaded: lessonLoaded,
    toggleLessonCompleted,
    markLessonVisited,
  } = useDsaLessonsProgress();

  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive Growth Chart state
  const [inputSize, setInputSize] = useState<number>(128);
  const [visibleClasses, setVisibleClasses] = useState<ComplexityClassId[]>([
    "O(1)",
    "O(log n)",
    "O(n)",
    "O(n log n)",
    "O(n^2)",
    "O(2^n)",
  ]);

  // Search Race state
  const [raceTarget, setRaceTarget] = useState<number>(72);
  const [raceStepIdx, setRaceStepIdx] = useState<number>(0);
  const [racePlaying, setRacePlaying] = useState<boolean>(false);

  // Code Analysis Exercises state
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, number>>({});

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!lessonLoaded) return;
    markLessonVisited(BIG_O_LESSON.slug);
  }, [lessonLoaded, markLessonVisited]);

  const isCompleted = lessonProgress.completedSlugs.includes(BIG_O_LESSON.slug);
  const twoSumProblem = getCatalogItemBySlug("two-sum-indices");

  const raceSteps = useMemo(
    () => buildSearchComparisonTrace(RACE_ARRAY, raceTarget),
    [raceTarget]
  );
  const safeRaceIdx = Math.min(raceStepIdx, Math.max(0, raceSteps.length - 1));
  const currentRaceStep = raceSteps[safeRaceIdx] ?? raceSteps[0];

  useEffect(() => {
    if (!racePlaying) return;
    if (safeRaceIdx >= raceSteps.length - 1) {
      setRacePlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setRaceStepIdx((prev) => Math.min(prev + 1, raceSteps.length - 1));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [racePlaying, safeRaceIdx, raceSteps.length]);

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const toggleClassVisibility = (id: ComplexityClassId) => {
    setVisibleClasses((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  // Build SVG polyline points using a smooth log10 scale so O(1)..O(n^2)..O(2^n) stay readable
  const chartPlot = useMemo(() => {
    const width = 560;
    const height = 220;
    const padLeft = 44;
    const padRight = 18;
    const padTop = 16;
    const padBottom = 28;
    const innerW = width - padLeft - padRight;
    const innerH = height - padTop - padBottom;
    const samples = 24;

    // Max log value across visible curves at inputSize (capped at 10^9 so chart remains legible)
    const maxCap = Math.max(100, inputSize * inputSize);
    const maxLog = Math.log10(maxCap + 1);

    const series = CHART_CLASSES.filter((c) => visibleClasses.includes(c.id)).map(
      (cls) => {
        const pts: string[] = [];
        for (let i = 0; i <= samples; i++) {
          const frac = i / samples;
          const xVal = Math.max(1, Math.round(1 + frac * (inputSize - 1)));
          const rawOps = estimateOps(cls.id, xVal);
          const clamped = Number.isFinite(rawOps)
            ? Math.min(rawOps, maxCap)
            : maxCap;
          const yNorm = Math.log10(clamped + 1) / maxLog;
          const px = padLeft + frac * innerW;
          const py = padTop + innerH - yNorm * innerH;
          pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        }
        return {
          ...cls,
          points: pts.join(" "),
        };
      }
    );

    return { width, height, padLeft, padRight, padTop, padBottom, innerW, innerH, series };
  }, [inputSize, visibleClasses]);

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header & Learning Objectives ─────────────────────────────── */}
      <header className="space-y-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/dsa"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t("dsaHub.guidedPath.backToHub")}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="blue">
              {t("dsaHub.bigOLesson.foundationalBadge")}
            </Badge>
            <Badge tone="easy">{t("dsaHub.difficulty.beginner")}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t("dsaHub.actions.minutes", {
                min: BIG_O_LESSON.estimatedMinutes,
              })}
            </span>
            {isCompleted && (
              <Badge tone="easy">
                <CheckCircle2 className="h-3 w-3" />
                {t("dsaHub.status.completed")}
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {BIG_O_LESSON.title[lang]}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={BIG_O_LESSON.subtitle[lang]} />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-8">
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                <Target className="h-3.5 w-3.5" />
                <span>{t("dsaHub.bigOLesson.objectivesLabel")}</span>
              </div>
              <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                {BIG_O_LESSON.objectives[lang].map((obj, idx) => (
                  <li key={idx}>
                    <InlineCodeText text={obj} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-2.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600">
                <Compass className="h-3.5 w-3.5" />
                <span>{t("dsaHub.guidedPath.whyItMattersLabel")}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={BIG_O_LESSON.whyItMatters[lang]} />
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-4">
            <div>
              <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                {t("dsaHub.guidedPath.prerequisitesLabel")}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {t("dsaHub.guidedPath.noPrerequisites")}
              </p>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-3">
              <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                {t("dsaHub.bigOLesson.nextGuidedTitle")}
              </div>
              <Link
                href="/dsa/lessons/two-sum-indices"
                className="inline-flex w-full items-center justify-between gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 font-mono text-xs font-semibold text-[var(--accent-text)] transition hover:opacity-90"
              >
                <span>
                  {twoSumProblem ? twoSumProblem.title[lang] : "Two Sum"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── 1. What Complexity & Big-O Mean ──────────────────────────── */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
          {BIG_O_LESSON.intro.heading[lang]}
        </h2>
        <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {BIG_O_LESSON.intro.paragraphs[lang].map((p, idx) => (
            <p key={idx}>
              <InlineCodeText text={p} />
            </p>
          ))}
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            {BIG_O_LESSON.intro.rulesHeading[lang]}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {BIG_O_LESSON.intro.simplificationRules.map((item, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {item.rule[lang]}
                  </span>
                  <code className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700">
                    {item.example}
                  </code>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  <InlineCodeText text={item.explanation[lang]} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Complexity Growth Chart ──────────────────────── */}
      <section className="space-y-3 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {t("dsaHub.bigOLesson.chart.title")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {t("dsaHub.bigOLesson.chart.subtitle")}
          </p>
        </div>

        <div className="theme-dark space-y-4 rounded-lg border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
          {/* Controls: Presets + Slider */}
          <div className="flex flex-col gap-4 border-b border-[#252c37] pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-zinc-400">
                {t("dsaHub.bigOLesson.chart.inputSizeLabel")}:{" "}
                <strong className="text-emerald-300">
                  n = {inputSize.toLocaleString("en-US")}
                </strong>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {BIG_O_PRESET_SIZES.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setInputSize(preset)}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                      inputSize === preset
                        ? "border-[#10b981]/60 bg-[#10b981]/15 font-semibold text-emerald-200"
                        : "border-[#252c37] bg-[#141920] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    n={preset}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label
                htmlFor="big-o-size-slider"
                className="font-mono text-xs text-zinc-400"
              >
                {t("dsaHub.bigOLesson.chart.adjustLabel")}
              </label>
              <input
                id="big-o-size-slider"
                type="range"
                min={4}
                max={2000}
                step={4}
                value={Math.min(2000, inputSize)}
                onChange={(e) => setInputSize(Number(e.target.value))}
                className="w-40 accent-[#10b981] sm:w-52"
              />
            </div>
          </div>

          {/* Toggleable Curves */}
          <div className="flex flex-wrap items-center gap-2">
            {CHART_CLASSES.map((cls) => {
              const active = visibleClasses.includes(cls.id);
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => toggleClassVisibility(cls.id)}
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                    active
                      ? "border-zinc-600 bg-[#141920] text-zinc-100"
                      : "border-[#252c37] bg-[#090c10] text-zinc-500 opacity-60"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: cls.color }}
                  />
                  <span>{cls.label}</span>
                </button>
              );
            })}
          </div>

          {/* Chart SVG + Live Readout */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="rounded-md border border-[#252c37] bg-[#090c10] p-3 lg:col-span-7">
              <svg
                viewBox={`0 0 ${chartPlot.width} ${chartPlot.height}`}
                className="h-auto w-full"
                role="img"
                aria-label={t("dsaHub.bigOLesson.chart.title")}
              >
                {/* Grid lines */}
                {[0.25, 0.5, 0.75, 1].map((g) => {
                  const y = chartPlot.padTop + chartPlot.innerH * (1 - g);
                  return (
                    <line
                      key={g}
                      x1={chartPlot.padLeft}
                      y1={y}
                      x2={chartPlot.width - chartPlot.padRight}
                      y2={y}
                      stroke="#252c37"
                      strokeDasharray="3 3"
                    />
                  );
                })}
                {/* Axes */}
                <line
                  x1={chartPlot.padLeft}
                  y1={chartPlot.padTop}
                  x2={chartPlot.padLeft}
                  y2={chartPlot.height - chartPlot.padBottom}
                  stroke="#52525b"
                  strokeWidth="1.2"
                />
                <line
                  x1={chartPlot.padLeft}
                  y1={chartPlot.height - chartPlot.padBottom}
                  x2={chartPlot.width - chartPlot.padRight}
                  y2={chartPlot.height - chartPlot.padBottom}
                  stroke="#52525b"
                  strokeWidth="1.2"
                />
                <text
                  x={chartPlot.padLeft}
                  y={chartPlot.height - 8}
                  fill="#a1a1aa"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  1
                </text>
                <text
                  x={chartPlot.width - chartPlot.padRight}
                  y={chartPlot.height - 8}
                  textAnchor="end"
                  fill="#a1a1aa"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  n = {inputSize}
                </text>
                <text
                  x="8"
                  y="24"
                  fill="#a1a1aa"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  ops
                </text>

                {chartPlot.series.map((s) => (
                  <polyline
                    key={s.id}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={s.points}
                  />
                ))}
              </svg>
              <p className="mt-1.5 font-mono text-[11px] text-zinc-400">
                {t("dsaHub.bigOLesson.chart.logScaleNote")}
              </p>
            </div>

            <div className="space-y-2 rounded-md border border-[#252c37] bg-[#141920] p-3.5 lg:col-span-5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                {t("dsaHub.bigOLesson.chart.opsAtN", { n: inputSize })}
              </div>
              <div className="divide-y divide-[#252c37]">
                {CHART_CLASSES.map((cls) => {
                  const ops = estimateOps(cls.id, inputSize);
                  const active = visibleClasses.includes(cls.id);
                  return (
                    <div
                      key={cls.id}
                      className={`flex items-center justify-between py-2 font-mono text-xs ${
                        active ? "opacity-100" : "opacity-40"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: cls.color }}
                        />
                        <span className="font-semibold text-zinc-200">
                          {cls.label}
                        </span>
                      </span>
                      <span className="text-zinc-300">
                        {formatOpsCount(ops)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Core Complexity Classes Reference ─────────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {BIG_O_LESSON.classesSection.heading[lang]}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {BIG_O_LESSON.classesSection.subtitle[lang]}
          </p>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {BIG_O_LESSON.classesSection.classes.map((cls) => (
            <div
              key={cls.id}
              className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-12"
            >
              <div className="space-y-1.5 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge
                    tone={
                      cls.badgeTone === "emerald"
                        ? "easy"
                        : cls.badgeTone === "coral"
                        ? "hard"
                        : cls.badgeTone
                    }
                  >
                    {cls.label}
                  </Badge>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {cls.name[lang]}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  <InlineCodeText text={cls.intuition[lang]} />
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  <InlineCodeText text={cls.exampleCaption[lang]} />
                </p>
              </div>

              <div className="space-y-1.5 lg:col-span-6">
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleCopy(cls.pythonSnippet, cls.id)}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    {copiedId === cls.id ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>{t("practiceLab.flagship.learning.copied")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>{t("practiceLab.flagship.learning.copy")}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3 font-mono text-xs leading-relaxed text-zinc-100">
                  <pre>
                    <code>{cls.pythonSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Practical Comparison: Linear Search vs Binary Search ──── */}
      <section className="space-y-3 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {t("dsaHub.bigOLesson.searchRace.title")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {t("dsaHub.bigOLesson.searchRace.subtitle")}
          </p>
        </div>

        <div className="theme-dark space-y-4 rounded-lg border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
          {/* Target Selector & Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252c37] pb-3.5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-zinc-400">target =</span>
              {RACE_TARGETS.map((tgt) => (
                <button
                  key={tgt}
                  type="button"
                  onClick={() => {
                    setRacePlaying(false);
                    setRaceTarget(tgt);
                    setRaceStepIdx(0);
                  }}
                  className={`rounded-md border px-2.5 py-1 text-xs transition ${
                    raceTarget === tgt
                      ? "border-amber-400 bg-amber-500/15 font-semibold text-amber-200"
                      : "border-[#252c37] bg-[#141920] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tgt}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setRacePlaying(false);
                  setRaceStepIdx((prev) => Math.max(0, prev - 1));
                }}
                disabled={safeRaceIdx === 0}
                aria-label={t("practiceLab.flagship.animation.prev")}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 text-xs text-zinc-200 hover:bg-[#1b1f26] disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {t("dsaHub.linkedListsLesson.visualizer.prevBtn")}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (safeRaceIdx >= raceSteps.length - 1) {
                    setRaceStepIdx(0);
                    setRacePlaying(true);
                  } else {
                    setRacePlaying((p) => !p);
                  }
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#10b981] px-3 text-xs font-semibold text-white hover:bg-[#059669]"
              >
                {racePlaying ? (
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
                  setRacePlaying(false);
                  setRaceStepIdx((prev) =>
                    Math.min(raceSteps.length - 1, prev + 1)
                  );
                }}
                disabled={safeRaceIdx >= raceSteps.length - 1}
                aria-label={t("practiceLab.flagship.animation.next")}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 text-xs text-zinc-200 hover:bg-[#1b1f26] disabled:opacity-40"
              >
                <span className="hidden sm:inline">
                  {t("dsaHub.linkedListsLesson.visualizer.nextBtn")}
                </span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setRacePlaying(false);
                  setRaceStepIdx(0);
                }}
                aria-label={t("practiceLab.flagship.animation.reset")}
                className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 text-xs text-zinc-300 hover:bg-[#1b1f26]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {t("practiceLab.flagship.animation.reset")}
                </span>
              </button>

              <span className="ml-2 font-mono text-xs text-zinc-400">
                {t("practiceLab.flagship.animation.stepCounter", {
                  current: safeRaceIdx + 1,
                  total: raceSteps.length,
                })}
              </span>
            </div>
          </div>

          {/* Two Tracks */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {/* Track 1: Linear Search */}
            <div className="space-y-3 rounded-md border border-[#252c37] bg-[#141920] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="font-semibold text-blue-300">
                  {t("dsaHub.bigOLesson.searchRace.linearLabel")} — O(n)
                </span>
                <span className="rounded border border-blue-500/35 bg-blue-500/10 px-2 py-0.5 text-blue-200">
                  {t("dsaHub.bigOLesson.searchRace.checksCount", {
                    count: currentRaceStep.linearComparisons,
                  })}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
                {RACE_ARRAY.map((val, idx) => {
                  const isCurr = currentRaceStep.linearIndex === idx;
                  const isFound =
                    isCurr && currentRaceStep.linearStatus === "found";
                  const isPast =
                    currentRaceStep.linearIndex !== null &&
                    idx < currentRaceStep.linearIndex;
                  return (
                    <div
                      key={`lin-${idx}`}
                      className={`flex flex-col items-center rounded border py-1.5 font-mono text-xs ${
                        isFound
                          ? "border-emerald-400 bg-emerald-500/20 text-white"
                          : isCurr
                          ? "border-amber-400 bg-amber-500/15 text-white"
                          : isPast
                          ? "border-[#252c37] bg-[#090c10] text-zinc-500"
                          : "border-[#252c37] bg-[#090c10] text-zinc-300"
                      }`}
                    >
                      <span className="text-[9px] text-zinc-500">[{idx}]</span>
                      <span className="font-bold">{val}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Track 2: Binary Search */}
            <div className="space-y-3 rounded-md border border-[#252c37] bg-[#141920] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="font-semibold text-emerald-300">
                  {t("dsaHub.bigOLesson.searchRace.binaryLabel")} — O(log n)
                </span>
                <span className="rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-emerald-200">
                  {t("dsaHub.bigOLesson.searchRace.checksCount", {
                    count: currentRaceStep.binaryComparisons,
                  })}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
                {RACE_ARRAY.map((val, idx) => {
                  const inRange =
                    currentRaceStep.binaryStatus !== "not_found" &&
                    idx >= currentRaceStep.binaryLo &&
                    idx <= currentRaceStep.binaryHi;
                  const isMid = currentRaceStep.binaryMid === idx;
                  const isFound =
                    isMid && currentRaceStep.binaryStatus === "found";
                  return (
                    <div
                      key={`bin-${idx}`}
                      className={`flex flex-col items-center rounded border py-1.5 font-mono text-xs ${
                        isFound
                          ? "border-emerald-400 bg-emerald-500/20 text-white"
                          : isMid
                          ? "border-amber-400 bg-amber-500/15 text-white"
                          : inRange
                          ? "border-blue-500/45 bg-[#090c10] text-zinc-200"
                          : "border-[#252c37] bg-[#090c10]/40 text-zinc-600 opacity-35"
                      }`}
                    >
                      <span className="text-[9px] text-zinc-500">[{idx}]</span>
                      <span className="font-bold">{val}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-md border border-[#10b981]/25 bg-[#10b981]/5 p-3.5">
            <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
              <InlineCodeText text={currentRaceStep.explanation[lang]} />
            </p>
          </div>
        </div>
      </section>

      {/* ── 4. Best, Average & Worst Cases ───────────────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {BIG_O_LESSON.casesSection.heading[lang]}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {BIG_O_LESSON.casesSection.subtitle[lang]}
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-4 py-3">
                    {t("dsaHub.bigOLesson.tables.algorithm")}
                  </th>
                  <th className="px-4 py-3 text-emerald-700">
                    {t("dsaHub.bigOLesson.tables.best")}
                  </th>
                  <th className="px-4 py-3 text-blue-700">
                    {t("dsaHub.bigOLesson.tables.average")}
                  </th>
                  <th className="px-4 py-3 text-rose-700">
                    {t("dsaHub.bigOLesson.tables.worst")}
                  </th>
                  <th className="px-4 py-3">
                    {t("dsaHub.bigOLesson.tables.why")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {BIG_O_LESSON.casesSection.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                      <InlineCodeText text={row.algorithm[lang]} />
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-emerald-700">
                      {row.best}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-blue-700">
                      {row.average}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-rose-700">
                      {row.worst}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      <InlineCodeText text={row.explanation[lang]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 5. Time Complexity vs Space Complexity ───────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {BIG_O_LESSON.timeVsSpace.heading[lang]}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={BIG_O_LESSON.timeVsSpace.summary[lang]} />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {BIG_O_LESSON.timeVsSpace.examples.map((ex, idx) => (
            <div
              key={idx}
              className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {ex.title[lang]}
                </h3>
                <div className="flex gap-1.5">
                  <Badge tone="blue">Time: {ex.time}</Badge>
                  <Badge tone="violet">Space: {ex.space}</Badge>
                </div>
              </div>
              <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3 font-mono text-xs leading-relaxed text-zinc-100">
                <pre>
                  <code>{ex.code}</code>
                </pre>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={ex.note[lang]} />
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 6. Loops, Conditionals & Python Operations ───────────────── */}
      <section className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {BIG_O_LESSON.loopAnalysis.heading[lang]}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {BIG_O_LESSON.loopAnalysis.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {BIG_O_LESSON.loopAnalysis.patterns.map((pat, idx) => (
            <div
              key={idx}
              className="space-y-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {pat.title[lang]}
                </h3>
                <Badge tone="amber">{pat.complexity}</Badge>
              </div>
              <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3 font-mono text-xs leading-relaxed text-zinc-100">
                <pre>
                  <code>{pat.code}</code>
                </pre>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={pat.explanation[lang]} />
              </p>
            </div>
          ))}
        </div>

        {/* Python Operations Cheat Sheet */}
        <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {BIG_O_LESSON.loopAnalysis.pythonOpsTitle[lang]}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-4 py-2.5">
                    {t("dsaHub.bigOLesson.tables.operation")}
                  </th>
                  <th className="px-4 py-2.5">
                    {t("dsaHub.bigOLesson.tables.complexity")}
                  </th>
                  <th className="px-4 py-2.5">
                    {t("dsaHub.bigOLesson.tables.why")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {BIG_O_LESSON.loopAnalysis.pythonOps.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-[var(--text-primary)]">
                      {row.operation}
                    </td>
                    <td className="px-4 py-2.5 font-mono font-semibold text-teal-700">
                      {row.complexity}
                    </td>
                    <td className="px-4 py-2.5 text-[var(--text-secondary)]">
                      <InlineCodeText text={row.why[lang]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── Step-by-Step Code Analysis Exercise ──────────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t("dsaHub.bigOLesson.exercises.eyebrow")}</span>
          </div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {t("dsaHub.bigOLesson.exercises.title")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {t("dsaHub.bigOLesson.exercises.subtitle")}
          </p>
        </div>

        <div className="space-y-4">
          {BIG_O_LESSON.exercises.map((ex) => {
            const shownCount = revealedSteps[ex.id] ?? 0;
            const totalSteps = ex.reasoningSteps[lang].length;
            const chosen = exerciseAnswers[ex.id];
            const isCorrect = chosen === ex.correctTimeIndex;

            return (
              <div
                key={ex.id}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="space-y-2.5 lg:col-span-6">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      <InlineCodeText text={ex.title[lang]} />
                    </h3>
                    <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3.5 font-mono text-xs leading-relaxed text-zinc-100">
                      <pre>
                        <code>{ex.code}</code>
                      </pre>
                    </div>
                  </div>

                  <div className="space-y-3 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                        {t("dsaHub.bigOLesson.exercises.pickTime")}
                      </span>
                      <button
                        type="button"
                        disabled={shownCount >= totalSteps}
                        onClick={() =>
                          setRevealedSteps((prev) => ({
                            ...prev,
                            [ex.id]: Math.min(totalSteps, (prev[ex.id] ?? 0) + 1),
                          }))
                        }
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-border)] disabled:opacity-45"
                      >
                        <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
                        <span>
                          {shownCount >= totalSteps
                            ? t("dsaHub.bigOLesson.exercises.allStepsShown")
                            : t("dsaHub.bigOLesson.exercises.revealStep", {
                                next: shownCount + 1,
                                total: totalSteps,
                              })}
                        </span>
                      </button>
                    </div>

                    {shownCount > 0 && (
                      <ol className="space-y-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                        {ex.reasoningSteps[lang]
                          .slice(0, shownCount)
                          .map((stepText, sIdx) => (
                            <li key={sIdx}>
                              <InlineCodeText text={stepText} />
                            </li>
                          ))}
                      </ol>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {ex.options.map((opt, oIdx) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            setExerciseAnswers((prev) => ({
                              ...prev,
                              [ex.id]: oIdx,
                            }))
                          }
                          className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                            chosen === oIdx
                              ? oIdx === ex.correctTimeIndex
                                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-900"
                                : "border-rose-500/50 bg-rose-500/15 text-rose-900"
                              : "border-[var(--border-hairline)] bg-[var(--bg-sunken)] text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>

                    {chosen !== undefined && (
                      <div
                        className={`rounded-md border p-3 text-xs leading-relaxed ${
                          isCorrect
                            ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-900"
                            : "border-amber-500/35 bg-amber-500/10 text-amber-900"
                        }`}
                      >
                        <p>
                          <strong>
                            {isCorrect
                              ? t("dsaHub.linkedListsLesson.quizCorrect")
                              : t("dsaHub.linkedListsLesson.quizIncorrect")}
                          </strong>{" "}
                          <InlineCodeText text={ex.explanation[lang]} />
                        </p>
                        <p className="mt-1 font-mono text-[11px]">
                          {t("practiceLab.flagship.learning.spaceLabel")}:{" "}
                          {ex.spaceComplexity}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Knowledge Check Quiz ─────────────────────────────────────── */}
      <section className="space-y-4 rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          <HelpCircle className="h-4 w-4" />
          <span>{t("dsaHub.linkedListsLesson.quizTitle")}</span>
        </div>

        <div className="space-y-4">
          {BIG_O_LESSON.quiz.map((q, qIdx) => {
            const chosen = quizAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="space-y-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4"
              >
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  <span className="mr-1.5 font-mono text-xs text-[var(--accent-text)]">
                    Q{qIdx + 1}.
                  </span>
                  <InlineCodeText text={q.prompt[lang]} />
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`block w-full rounded-md border px-3 py-2 text-left text-xs transition ${
                        chosen === idx
                          ? idx === q.correctIndex
                            ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-900"
                            : "border-rose-500/50 bg-rose-500/15 text-rose-900"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <InlineCodeText text={opt[lang]} />
                    </button>
                  ))}
                </div>
                {chosen !== undefined && (
                  <p
                    className={`text-xs leading-relaxed ${
                      isCorrect ? "text-emerald-800" : "text-amber-800"
                    }`}
                  >
                    <strong>
                      {isCorrect
                        ? t("dsaHub.linkedListsLesson.quizCorrect")
                        : t("dsaHub.linkedListsLesson.quizIncorrect")}
                    </strong>{" "}
                    <InlineCodeText text={q.explanation[lang]} />
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Footer: Completion & Previous/Next Navigation ────────────── */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
        <button
          type="button"
          disabled={!lessonLoaded}
          onClick={() => toggleLessonCompleted(BIG_O_LESSON.slug)}
          className={`inline-flex h-10 items-center gap-2 rounded-md border px-4 font-mono text-xs font-semibold transition-colors disabled:opacity-50 ${
            isCompleted
              ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700"
              : "border-[var(--accent)] bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>
            {isCompleted
              ? t("dsaHub.guidedPath.completedBtn")
              : t("dsaHub.guidedPath.markComplete")}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/dsa"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{t("dsaHub.guidedPath.returnToCourse")}</span>
          </Link>
          <Link
            href="/dsa/lessons/two-sum-indices"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:opacity-90"
          >
            <span>
              {t("dsaHub.guidedPath.nextLesson")}:{" "}
              {twoSumProblem ? twoSumProblem.title[lang] : "Two Sum"}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
