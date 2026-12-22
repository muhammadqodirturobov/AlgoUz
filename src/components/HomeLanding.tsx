"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Cpu,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { SUPPORTED_LANGS, type Lang } from "@/lib/i18n/config";
import {
  buildTwoSumTrace,
  TWO_SUM_OPTIMAL_CODE,
} from "@/lib/practice/guides";
import { getCatalogItemBySlug, PRACTICE_CATALOG } from "@/lib/practice/catalog";
import { Badge, Button, InlineCodeText } from "@/components/ui/primitives";
import TwoSumConceptIllustration from "@/components/practice/TwoSumConceptIllustration";

type PreviewTab = "concept" | "trace";

const CURRICULUM_STAGES = [
  {
    num: "01",
    key: "learn",
    links: [
      { key: "dsa", href: "/dsa" },
      { key: "codeViz", href: "/code-viz" },
    ],
  },
  {
    num: "02",
    key: "practice",
    links: [{ key: "practice", href: "/practice" }],
  },
  {
    num: "03",
    key: "interview",
    links: [
      { key: "systemDesign", href: "/system-design" },
      { key: "interview", href: "/interview" },
    ],
  },
] as const;

const FOOTER_MODULE_LINKS = [
  { key: "dsa", href: "/dsa" },
  { key: "codeViz", href: "/code-viz" },
  { key: "practice", href: "/practice" },
  { key: "systemDesign", href: "/system-design" },
  { key: "interview", href: "/interview" },
  { key: "dashboard", href: "/dashboard" },
] as const;

const HIGHLIGHT_KEYS = [
  "pythonViz",
  "algoExplore",
  "localPractice",
  "multilingual",
] as const;

const FEATURED_PROBLEM_SLUGS = [
  "sum-of-positives",
  "count-vowels",
  "two-sum-indices",
  "binary-search-index",
  "valid-brackets",
] as const;

const PREVIEW_NUMS = [2, 7, 11, 15];
const PREVIEW_TARGET = 9;
const PREVIEW_CODE_LINES = TWO_SUM_OPTIMAL_CODE.split("\n");

export default function HomeLanding() {
  const { t } = useTranslation("modules");
  const { t: tc } = useTranslation("common");
  const { lang, setLang } = useI18n();

  const [previewTab, setPreviewTab] = useState<PreviewTab>("trace");

  const traceSteps = useMemo(
    () => buildTwoSumTrace(PREVIEW_NUMS, PREVIEW_TARGET),
    []
  );
  const [stepIdx, setStepIdx] = useState(2);
  const currentStep = traceSteps[stepIdx] ?? traceSteps[0];

  const featuredProblems = useMemo(
    () =>
      FEATURED_PROBLEM_SLUGS.map((slug) => getCatalogItemBySlug(slug)).filter(
        (p): p is NonNullable<typeof p> => Boolean(p)
      ),
    []
  );

  const scopeItems = [
    t("home.scope.dsa"),
    t("home.scope.practice", { count: PRACTICE_CATALOG.length }),
    t("home.scope.systemDesign"),
    t("home.scope.languages"),
  ];

  return (
    <div className="space-y-14 pb-10 sm:space-y-16">
      {/* ── 1. Light Editorial Hero + Unified Tabbed Interactive Preview ──── */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-[var(--border-hairline)] pb-10 pt-3 sm:pb-12 sm:pt-7"
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Product Explanation, CTAs & Factual Scope Strip */}
          <div className="space-y-5 lg:col-span-6 lg:pt-1">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{t("home.badge")}</span>
            </div>

            <h1
              id="hero-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[40px] lg:leading-[1.14]"
            >
              {t("home.heroTitle")}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              {t("home.heroSubtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/dsa"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>{t("home.primaryCta")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/practice"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
              >
                <span>{t("home.secondaryCta")}</span>
              </Link>
            </div>

            {/* Compact Factual Scope Strip */}
            <ul
              aria-label={t("home.scope.ariaLabel")}
              className="grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-secondary)] sm:gap-x-6"
            >
              {scopeItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: One Cohesive Tabbed Interactive Preview */}
          <div className="space-y-3 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={t("home.preview.label")}
                className="inline-flex rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  id="preview-tab-concept"
                  aria-selected={previewTab === "concept"}
                  aria-controls="preview-panel-concept"
                  onClick={() => setPreviewTab("concept")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    previewTab === "concept"
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {t("home.preview.tabConcept")}
                </button>
                <button
                  type="button"
                  role="tab"
                  id="preview-tab-trace"
                  aria-selected={previewTab === "trace"}
                  aria-controls="preview-panel-trace"
                  onClick={() => setPreviewTab("trace")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    previewTab === "trace"
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {t("home.preview.tabTrace")}
                </button>
              </div>

              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {t("home.preview.fileName")} · {t("home.preview.runtimeTag")}
              </span>
            </div>

            {previewTab === "concept" ? (
              <div
                role="tabpanel"
                id="preview-panel-concept"
                aria-labelledby="preview-tab-concept"
                className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-sm"
              >
                <TwoSumConceptIllustration />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-3 text-xs">
                  <p className="text-[var(--text-secondary)]">
                    {t("home.preview.conceptCaption")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPreviewTab("trace")}
                    className="font-mono text-[11px] font-medium text-[var(--accent-text)] hover:underline"
                  >
                    {t("home.preview.switchToTrace")} →
                  </button>
                </div>
              </div>
            ) : (
              <div
                role="tabpanel"
                id="preview-panel-trace"
                aria-labelledby="preview-tab-trace"
                aria-label={t("home.preview.label")}
                className="overflow-hidden rounded-lg border border-[#252c37] bg-[#141920] text-zinc-100 shadow-sm"
              >
                {/* Workbench Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252c37] bg-[#090c10] px-4 py-2.5">
                  <div className="flex items-center gap-2.5 font-mono text-xs">
                    <span className="text-zinc-200">
                      {t("home.preview.fileName")}
                    </span>
                    <span className="text-zinc-600">|</span>
                    <span className="text-zinc-400">
                      {t("home.preview.runtimeTag")}
                    </span>
                  </div>

                  {/* Live Step Controls */}
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                      disabled={stepIdx === 0}
                      aria-label={t("practiceLab.flagship.animation.prev")}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#252c37] bg-[#141920] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white disabled:opacity-35"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="px-2 font-mono text-[11px] text-zinc-400">
                      {stepIdx + 1}/{traceSteps.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setStepIdx((i) =>
                          Math.min(traceSteps.length - 1, i + 1)
                        )
                      }
                      disabled={stepIdx >= traceSteps.length - 1}
                      aria-label={t("practiceLab.flagship.animation.next")}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#252c37] bg-[#141920] text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white disabled:opacity-35"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setStepIdx(0)}
                      aria-label={t("practiceLab.flagship.animation.reset")}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#252c37] bg-[#141920] text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Code + State Split */}
                <div className="grid grid-cols-1 divide-y divide-[#252c37] sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                  {/* Python Code Panel */}
                  <div className="bg-[#090c10] p-3.5 font-mono text-xs sm:col-span-7">
                    <div className="space-y-0.5 overflow-x-auto">
                      {PREVIEW_CODE_LINES.map((lineText, idx) => {
                        const lineNum = idx + 1;
                        const isActive = currentStep.activeLine === lineNum;
                        return (
                          <div
                            key={lineNum}
                            className={`flex items-center gap-3 rounded-sm px-2 py-0.5 transition-colors ${
                              isActive
                                ? "border-l-2 border-[#10b981] bg-[#10b981]/14 text-white"
                                : "text-zinc-400"
                            }`}
                          >
                            <span className="w-4 select-none text-right text-[11px] text-zinc-600">
                              {lineNum}
                            </span>
                            <code className="whitespace-pre">{lineText}</code>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Array + Hash Map State */}
                  <div className="flex flex-col justify-between space-y-3.5 bg-[#141920] p-3.5 sm:col-span-5">
                    <div>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        <span>nums</span>
                        <span>target = {PREVIEW_TARGET}</span>
                      </div>
                      <div className="grid grid-cols-4 gap-1.5 font-mono text-xs">
                        {PREVIEW_NUMS.map((val, idx) => {
                          const isCurr = currentStep.currentIndex === idx;
                          const isMatch =
                            currentStep.resultIndices?.includes(idx) ||
                            currentStep.matchedIndex === idx;
                          return (
                            <div
                              key={idx}
                              className={`flex flex-col items-center rounded border py-1.5 transition-colors ${
                                isMatch
                                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                                  : isCurr
                                  ? "border-[#10b981] bg-[#10b981]/15 text-white"
                                  : "border-[#252c37] bg-[#090c10] text-zinc-300"
                              }`}
                            >
                              <span className="text-[9px] text-zinc-500">
                                [{idx}]
                              </span>
                              <span className="font-semibold">{val}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {t("home.preview.memoryTitle")}
                      </div>
                      <div className="rounded border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-[11px] text-zinc-300">
                        <div>
                          <span className="text-zinc-500">seen: </span>
                          <span className="text-emerald-300">
                            {currentStep.hashMap.length === 0
                              ? "{}"
                              : `{${currentStep.hashMap
                                  .map((e) => `${e.key}: ${e.value}`)
                                  .join(", ")}}`}
                          </span>
                        </div>
                        {currentStep.complement !== null && (
                          <div className="mt-1">
                            <span className="text-zinc-500">need: </span>
                            <span className="text-amber-300">
                              {currentStep.complement}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Step Explanation Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#252c37] bg-[#090c10] px-4 py-2.5 text-xs">
                  <p className="flex-1 text-zinc-300">
                    <InlineCodeText text={currentStep.explanation[lang]} />
                  </p>
                  <Link
                    href="/practice/two-sum-indices"
                    className="shrink-0 font-mono text-[11px] font-medium text-[#10b981] hover:underline"
                  >
                    {t("practiceLab.table.solve")} →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. Three-Stage Learning Curriculum + Separate Account Sync ──── */}
      <section aria-labelledby="modules-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              {t("home.modules.eyebrow")}
            </p>
            <h2
              id="modules-heading"
              className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
            >
              {t("home.modules.title")}
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {t("home.modules.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {CURRICULUM_STAGES.map((stage) => (
            <div
              key={stage.key}
              className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                    {t("home.curriculum.stageLabel", { num: stage.num })}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {t(`home.curriculum.stages.${stage.key}.title`)}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {t(`home.curriculum.stages.${stage.key}.description`)}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2 border-t border-[var(--border-hairline)] pt-4">
                {stage.links.map((mod) => (
                  <Link
                    key={mod.key}
                    href={mod.href}
                    className="group flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)]"
                  >
                    <span>{t(`home.modules.items.${mod.key}.title`)}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Separate Account & Progress Saving Bar */}
        <div className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 sm:flex-row sm:items-center sm:px-5">
          <div className="flex items-start gap-3 sm:items-center">
            <Cloud
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)] sm:mt-0"
              aria-hidden="true"
            />
            <div className="space-y-0.5 text-xs">
              <p className="font-medium text-[var(--text-primary)]">
                {t("home.curriculum.syncTitle")}
              </p>
              <p className="text-[var(--text-secondary)]">
                {t("home.curriculum.syncDescription")}
              </p>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
          >
            <span>{tc("nav.dashboard")}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* ── 3. Practice Problem Catalog Preview ─────────────────────────── */}
      <section aria-labelledby="practice-preview-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2
                id="practice-preview-heading"
                className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
              >
                {t("practiceLab.title")}
              </h2>
              <Badge tone="easy">
                {t("home.practicePreview.countBadge", {
                  count: PRACTICE_CATALOG.length,
                })}
              </Badge>
            </div>
            <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {t("home.practicePreview.subtitle", {
                count: PRACTICE_CATALOG.length,
              })}
            </p>
          </div>

          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
          >
            <span>
              {t("home.practicePreview.viewAll", {
                count: PRACTICE_CATALOG.length,
              })}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              <tr>
                <th className="px-4 py-2.5">
                  {t("practiceLab.table.problem")}
                </th>
                <th className="hidden px-4 py-2.5 sm:table-cell">
                  {t("practiceLab.table.category")}
                </th>
                <th className="px-4 py-2.5">
                  {t("practiceLab.table.difficulty")}
                </th>
                <th className="px-4 py-2.5 text-right">
                  {t("practiceLab.table.solve")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)]">
              {featuredProblems.map((prob) => (
                <tr
                  key={prob.slug}
                  className="transition-colors hover:bg-[var(--bg-surface-hover)]"
                >
                  <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                    <Link
                      href={`/practice/${prob.slug}`}
                      className="hover:text-[var(--accent-text)]"
                    >
                      <span className="mr-2 font-mono text-[var(--text-muted)]">
                        #{prob.id}
                      </span>
                      {prob.title[lang]}
                    </Link>
                  </td>
                  <td className="hidden px-4 py-3 text-[var(--text-secondary)] sm:table-cell">
                    {t(`practiceLab.filters.category.${prob.category}`)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={prob.difficulty}>
                      {t(`practiceLab.filters.difficulty.${prob.difficulty}`)}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/practice/${prob.slug}`}
                      className="font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
                    >
                      {t("practiceLab.table.solve")}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 4. Core Capabilities (Compact 2x2 Editorial Grid) ───────────── */}
      <section aria-labelledby="highlights-heading" className="space-y-4">
        <div className="space-y-1">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            {t("home.highlights.eyebrow")}
          </p>
          <h2
            id="highlights-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
          >
            {t("home.highlights.title")}
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {t("home.highlights.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {HIGHLIGHT_KEYS.map((key) => (
            <div
              key={key}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5"
            >
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {t(`home.highlights.items.${key}.title`)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t(`home.highlights.items.${key}.description`, {
                  count: PRACTICE_CATALOG.length,
                })}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 5. Closing Action Section ───────────────────────────────────── */}
      <section
        aria-labelledby="closing-cta-heading"
        className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-2">
            <h2
              id="closing-cta-heading"
              className="text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl"
            >
              {t("home.closingCta.title")}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {t("home.closingCta.subtitle")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/dsa"
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              <span>{t("home.primaryCta")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/login?mode=signup"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-canvas)]"
            >
              <span>{t("home.closingCta.secondary")}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. Focused Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-[var(--border-hairline)] pt-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-2.5 md:col-span-5">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[var(--accent)]">
                <Cpu className="h-3.5 w-3.5 text-white" aria-hidden="true" />
              </div>
              <span className="text-sm font-bold tracking-tight text-[var(--text-primary)]">
                Algo<span className="text-[var(--accent)]">UZ</span>
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
              {t("home.footer.description")}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("home.footer.modulesTitle")}
            </h3>
            <ul className="grid grid-cols-2 gap-1.5 text-xs text-[var(--text-secondary)]">
              {FOOTER_MODULE_LINKS.map((mod) => (
                <li key={mod.key}>
                  <Link
                    href={mod.href}
                    className="transition-colors hover:text-[var(--text-primary)]"
                  >
                    {tc(`nav.${mod.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("home.footer.languagesTitle")}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {SUPPORTED_LANGS.map((code: Lang) => (
                <Button
                  key={code}
                  size="sm"
                  variant={lang === code ? "primary" : "secondary"}
                  onClick={() => setLang(code)}
                >
                  {tc(`languages.${code}`)}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-hairline)] pt-5 text-xs text-[var(--text-muted)]">
          {t("home.footer.copyright")}
        </div>
      </footer>
    </div>
  );
}
