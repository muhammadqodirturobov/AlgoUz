"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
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
import { FREE_PRACTICE_PROBLEM_SLUG } from "@/lib/practice/accessGate";
import { Button, InlineCodeText } from "@/components/ui/primitives";
import TwoSumConceptIllustration from "@/components/practice/TwoSumConceptIllustration";

type PreviewTab = "concept" | "trace";

const CORE_PATHS = [
  { num: "01", key: "dsa", href: "/dsa" },
  { num: "02", key: "codeViz", href: "/code-viz" },
  { num: "03", key: "practice", href: "/practice" },
  { num: "04", key: "systemDesign", href: "/system-design" },
] as const;

const LIVE_VISUALIZER_LINKS = [
  { key: "bigO", href: "/dsa/lessons/big-o-notation" },
  { key: "linkedLists", href: "/dsa/linked-lists" },
  { key: "trees", href: "/dsa/lessons/binary-trees" },
  { key: "heaps", href: "/dsa/lessons/heaps-priority-queues" },
  { key: "queues", href: "/dsa/lessons/queues-deques" },
  { key: "graphs", href: "/dsa/lessons/graphs-foundations" },
  { key: "topoSort", href: "/dsa/lessons/topological-sorting" },
  { key: "shortestPaths", href: "/dsa/lessons/shortest-paths" },
  { key: "mst", href: "/dsa/lessons/minimum-spanning-trees" },
  { key: "greedy", href: "/dsa/lessons/greedy-algorithms" },
  { key: "sorting", href: "/dsa?tab=sorting" },
  { key: "pathfinding", href: "/dsa?tab=pathfinding" },
] as const;

const FOOTER_MODULE_LINKS = [
  { key: "dsa", href: "/dsa" },
  { key: "codeViz", href: "/code-viz" },
  { key: "practice", href: "/practice" },
  { key: "systemDesign", href: "/system-design" },
  { key: "interview", href: "/interview" },
  { key: "dashboard", href: "/dashboard" },
  { key: "pricing", href: "/pricing" },
] as const;

const FEATURED_PROBLEM_SLUGS = [
  "sum-of-positives",
  "count-vowels",
  "reverse-words-order",
  "two-sum-indices",
  "binary-search-index",
] as const;

const DIFFICULTY_TEXT: Record<"easy" | "medium" | "hard", string> = {
  easy: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  medium: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  hard: "text-rose-300 border-rose-500/30 bg-rose-500/10",
};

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

  const factItems = [
    { value: "16", label: t("home.scope.dsa") },
    {
      value: String(PRACTICE_CATALOG.length),
      label: t("home.scope.practiceCountLabel"),
    },
    { value: "5 + 3", label: t("home.scope.systemDesign") },
    { value: "UZ / RU / EN", label: t("home.scope.languages") },
  ];

  return (
    <div className="text-zinc-100">
      {/* ── 1. Focused Dark Editorial Hero ────────────────────────────────── */}
      <section
        aria-labelledby="hero-heading"
        className="border-b border-[#252c37] pb-14 pt-10 sm:pb-20 sm:pt-16"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Confident Editorial Hierarchy */}
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#10b981]"
                aria-hidden="true"
              />
              <span>{t("home.badge")}</span>
            </div>

            <h1
              id="hero-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[48px]"
            >
              {t("home.heroTitle")}
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-zinc-400">
              {t("home.heroSubtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/dsa"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#10b981] px-5 text-sm font-semibold text-[#062016] transition-colors hover:bg-[#34d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1015]"
              >
                <span>{t("home.primaryCta")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <a
                href="#learning-paths"
                className="inline-flex h-11 items-center gap-2 rounded-md border border-[#2a3340] bg-[#141920] px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10b981]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1015]"
              >
                <span>{t("home.secondaryCta")}</span>
              </a>
            </div>

            <div className="pt-1">
              <Link
                href={`/practice/${FREE_PRACTICE_PROBLEM_SLUG}`}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400 transition-colors hover:text-emerald-300 hover:underline"
              >
                <span>{t("home.tryFirstProblemLink")}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Interactive Python Execution & Algorithm Workbench */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={t("home.preview.label")}
                className="inline-flex rounded-md border border-[#252c37] bg-[#141920] p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  id="preview-tab-trace"
                  aria-selected={previewTab === "trace"}
                  aria-controls="preview-panel-trace"
                  onClick={() => setPreviewTab("trace")}
                  className={`rounded px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    previewTab === "trace"
                      ? "bg-[#10b981] text-[#062016]"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {t("home.preview.tabTrace")}
                </button>
                <button
                  type="button"
                  role="tab"
                  id="preview-tab-concept"
                  aria-selected={previewTab === "concept"}
                  aria-controls="preview-panel-concept"
                  onClick={() => setPreviewTab("concept")}
                  className={`rounded px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    previewTab === "concept"
                      ? "bg-[#10b981] text-[#062016]"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {t("home.preview.tabConcept")}
                </button>
              </div>

              <span className="font-mono text-[11px] text-zinc-500">
                {t("home.preview.fileName")} · {t("home.preview.runtimeTag")}
              </span>
            </div>

            {previewTab === "concept" ? (
              <div
                role="tabpanel"
                id="preview-panel-concept"
                aria-labelledby="preview-tab-concept"
                className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4"
              >
                <div className="overflow-hidden rounded-md bg-white p-2">
                  <TwoSumConceptIllustration />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#252c37] pt-3 text-xs">
                  <p className="text-zinc-400">
                    {t("home.preview.conceptCaption")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPreviewTab("trace")}
                    className="font-mono text-[11px] font-medium text-emerald-400 hover:underline"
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
                className="overflow-hidden rounded-lg border border-[#252c37] bg-[#090c10]"
              >
                {/* Workbench Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252c37] bg-[#11161d] px-4 py-2.5">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="text-zinc-200">
                      {t("home.preview.fileName")}
                    </span>
                    <span className="text-zinc-600">/</span>
                    <span className="text-zinc-400">O(n) hash map</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                      disabled={stepIdx === 0}
                      aria-label={t("practiceLab.flagship.animation.prev")}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#252c37] bg-[#090c10] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white disabled:opacity-35"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[44px] text-center font-mono text-[11px] text-zinc-400">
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
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#252c37] bg-[#090c10] text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white disabled:opacity-35"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setStepIdx(0)}
                      aria-label={t("practiceLab.flagship.animation.reset")}
                      className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#252c37] bg-[#090c10] text-zinc-400 transition-colors hover:border-zinc-500 hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Code + Live Memory */}
                <div className="grid grid-cols-1 divide-y divide-[#252c37] sm:grid-cols-12 sm:divide-x sm:divide-y-0">
                  <div className="bg-[#090c10] p-4 font-mono text-xs sm:col-span-7">
                    <div className="space-y-0.5 overflow-x-auto">
                      {PREVIEW_CODE_LINES.map((lineText, idx) => {
                        const lineNum = idx + 1;
                        const isActive = currentStep.activeLine === lineNum;
                        return (
                          <div
                            key={lineNum}
                            className={`flex items-center gap-3 rounded-sm px-2 py-0.5 transition-colors ${
                              isActive
                                ? "border-l-2 border-[#10b981] bg-[#10b981]/12 text-white"
                                : "border-l-2 border-transparent text-zinc-400"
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

                  <div className="flex flex-col justify-between space-y-4 bg-[#11161d] p-4 sm:col-span-5">
                    <div>
                      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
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
                              className={`flex flex-col items-center rounded border py-2 transition-colors ${
                                isMatch
                                  ? "border-[#10b981] bg-[#10b981]/20 text-emerald-200"
                                  : isCurr
                                    ? "border-emerald-500/60 bg-emerald-500/10 text-white"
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
                      <div className="rounded border border-[#252c37] bg-[#090c10] p-3 font-mono text-[11px] text-zinc-300">
                        <div>
                          <span className="text-zinc-500">seen: </span>
                          <span className="text-emerald-400">
                            {currentStep.hashMap.length === 0
                              ? "{}"
                              : `{${currentStep.hashMap
                                  .map((e) => `${e.key}: ${e.value}`)
                                  .join(", ")}}`}
                          </span>
                        </div>
                        {currentStep.complement !== null && (
                          <div className="mt-1.5">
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

                {/* Step Explanation Footer */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#252c37] bg-[#0b0f14] px-4 py-3 text-xs">
                  <p className="flex-1 text-zinc-300">
                    <InlineCodeText text={currentStep.explanation[lang]} />
                  </p>
                  <Link
                    href="/code-viz"
                    className="shrink-0 font-mono text-[11px] font-medium text-emerald-400 hover:underline"
                  >
                    {tc("nav.codeViz")} →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Factual Platform Index Strip */}
        <dl
          aria-label={t("home.scope.ariaLabel")}
          className="mt-12 grid grid-cols-2 divide-y divide-[#252c37] border-t border-[#252c37] pt-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {factItems.map((item, idx) => (
            <div
              key={item.label}
              className={`py-3 sm:py-0 ${idx === 0 ? "sm:pr-6" : "sm:px-6"} ${
                idx === factItems.length - 1 ? "sm:pr-0" : ""
              }`}
            >
              <dt className="text-xs text-zinc-400">{item.label}</dt>
              <dd className="mt-1 font-mono text-xl font-semibold tracking-tight text-white">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── 2. Core Learning Paths (Editorial Numbered Index) ─────────────── */}
      <section
        id="learning-paths"
        aria-labelledby="paths-heading"
        className="scroll-mt-20 border-b border-[#252c37] py-14 sm:py-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("home.modules.eyebrow")}
            </p>
            <h2
              id="paths-heading"
              className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {t("home.modules.title")}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            {t("home.modules.subtitle")}
          </p>
        </div>

        <ol className="divide-y divide-[#252c37] border-y border-[#252c37]">
          {CORE_PATHS.map((item) => (
            <li key={item.key}>
              <Link
                href={item.href}
                className="group grid grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-[#11161d] sm:px-3 md:grid-cols-12 md:gap-6"
              >
                <span className="font-mono text-xs font-medium text-emerald-400 md:col-span-1">
                  {item.num}
                </span>
                <span className="text-base font-semibold text-white transition-colors group-hover:text-emerald-300 md:col-span-4">
                  {t(`home.modules.items.${item.key}.title`)}
                </span>
                <span className="text-sm leading-relaxed text-zinc-400 md:col-span-6">
                  {t(`home.modules.items.${item.key}.description`)}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-zinc-400 transition-colors group-hover:text-emerald-400 md:col-span-1 md:justify-end">
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 3. Interactive DSA & Algorithm Visualization ──────────────────── */}
      <section
        aria-labelledby="viz-heading"
        className="border-b border-[#252c37] py-14 sm:py-16"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("home.vizSection.eyebrow")}
            </p>
            <h2
              id="viz-heading"
              className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {t("home.vizSection.title")}
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              {t("home.vizSection.description")}
            </p>
            <div className="pt-1">
              <Link
                href="/dsa"
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-emerald-400 hover:underline"
              >
                <span>{t("home.vizSection.cta")}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[#252c37] bg-[#252c37] sm:grid-cols-3 lg:col-span-7">
            {LIVE_VISUALIZER_LINKS.map((lab) => (
              <Link
                key={lab.key}
                href={lab.href}
                className="group flex items-center justify-between gap-2 bg-[#11161d] px-4 py-3.5 text-xs font-medium text-zinc-200 transition-colors hover:bg-[#161d26] hover:text-emerald-300"
              >
                <span className="truncate">
                  {t(`home.vizSection.labs.${lab.key}`)}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-zinc-600 transition-colors group-hover:text-emerald-400"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Python Coding Practice Preview (Try #1 Free) ───────────────── */}
      <section
        aria-labelledby="practice-preview-heading"
        className="border-b border-[#252c37] py-14 sm:py-16"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("home.practicePreview.countBadge", {
                count: PRACTICE_CATALOG.length,
              })}
            </p>
            <h2
              id="practice-preview-heading"
              className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {t("practiceLab.title")}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
              {t("home.practicePreview.subtitle", {
                count: PRACTICE_CATALOG.length,
              })}
            </p>
          </div>

          <Link
            href="/practice"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400 hover:underline"
          >
            <span>
              {t("home.practicePreview.viewAll", {
                count: PRACTICE_CATALOG.length,
              })}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="overflow-x-auto rounded-lg border border-[#252c37] bg-[#11161d]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#252c37] bg-[#0b0f14] font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="px-4 py-3">{t("practiceLab.table.problem")}</th>
                <th className="hidden px-4 py-3 sm:table-cell">
                  {t("practiceLab.table.category")}
                </th>
                <th className="px-4 py-3">
                  {t("practiceLab.table.difficulty")}
                </th>
                <th className="whitespace-nowrap px-4 py-3 text-right">
                  {t("practiceLab.table.solve")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#252c37]">
              {featuredProblems.map((prob) => (
                <tr
                  key={prob.slug}
                  className="transition-colors hover:bg-[#161d26]"
                >
                  <td className="px-4 py-3.5 font-medium text-zinc-100">
                    <Link
                      href={`/practice/${prob.slug}`}
                      className="inline-flex items-center gap-2 hover:text-emerald-300"
                    >
                      <span className="font-mono text-zinc-500">
                        #{prob.id}
                      </span>
                      <span>{prob.title[lang]}</span>
                      {prob.id === 1 && (
                        <span className="rounded border border-emerald-500/35 bg-emerald-500/12 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
                          {t("practiceLab.gate.freeBadge")}
                        </span>
                      )}
                    </Link>
                  </td>
                  <td className="hidden px-4 py-3.5 text-zinc-400 sm:table-cell">
                    {t(`practiceLab.filters.category.${prob.category}`)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex rounded border px-2 py-0.5 font-mono text-[11px] font-medium ${DIFFICULTY_TEXT[prob.difficulty]}`}
                    >
                      {t(`practiceLab.filters.difficulty.${prob.difficulty}`)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-right">
                    <Link
                      href={`/practice/${prob.slug}`}
                      className="inline-flex items-center whitespace-nowrap font-mono text-xs font-medium text-emerald-400 hover:underline"
                    >
                      {t("practiceLab.table.solve")} →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── 5. System Design & Interview Preparation ──────────────────────── */}
      <section
        aria-labelledby="prep-heading"
        className="border-b border-[#252c37] py-14 sm:py-16"
      >
        <h2 id="prep-heading" className="sr-only">
          {t("home.modules.items.systemDesign.title")} &amp;{" "}
          {t("home.modules.items.interview.title")}
        </h2>
        <div className="grid grid-cols-1 divide-y divide-[#252c37] overflow-hidden rounded-lg border border-[#252c37] bg-[#11161d] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                {t("home.prepSplit.sdEyebrow")}
              </p>
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {t("home.modules.items.systemDesign.title")}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {t("home.modules.items.systemDesign.description")}
              </p>
            </div>
            <Link
              href="/system-design"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400 hover:underline"
            >
              <span>{t("home.prepSplit.sdCta")}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8">
            <div className="space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                {t("home.prepSplit.interviewEyebrow")}
              </p>
              <h3 className="text-xl font-semibold tracking-tight text-white">
                {t("home.modules.items.interview.title")}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {t("home.modules.items.interview.description")}
              </p>
            </div>
            <Link
              href="/interview"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-emerald-400 hover:underline"
            >
              <span>{t("home.prepSplit.interviewCta")}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. Calm Final Call to Action ──────────────────────────────────── */}
      <section aria-labelledby="closing-cta-heading" className="py-14 sm:py-16">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-2">
            <h2
              id="closing-cta-heading"
              className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {t("home.closingCta.title")}
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400">
              {t("home.closingCta.subtitle")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/practice/${FREE_PRACTICE_PROBLEM_SLUG}`}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-[#10b981] px-5 text-sm font-semibold text-[#062016] transition-colors hover:bg-[#34d399]"
            >
              <span>{t("home.closingCta.primary")}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/login?mode=signup"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-[#2a3340] bg-[#141920] px-5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:text-white"
            >
              <span>{t("home.closingCta.secondary")}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 7. Minimal Footer ─────────────────────────────────────────────── */}
      <footer className="border-t border-[#252c37] pt-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="space-y-2.5 md:col-span-5">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-[#10b981]">
                <Cpu className="h-3.5 w-3.5 text-[#062016]" aria-hidden="true" />
              </div>
              <span className="text-sm font-bold tracking-tight text-white">
                Algo<span className="text-[#10b981]">UZ</span>
              </span>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-zinc-400">
              {t("home.footer.description")}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              {t("home.footer.modulesTitle")}
            </h3>
            <ul className="grid grid-cols-2 gap-1.5 text-xs text-zinc-400">
              {FOOTER_MODULE_LINKS.map((mod) => (
                <li key={mod.key}>
                  <Link
                    href={mod.href}
                    className="transition-colors hover:text-white"
                  >
                    {tc(`nav.${mod.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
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

        <div className="mt-8 border-t border-[#252c37] pt-5 text-xs text-zinc-500">
          {t("home.footer.copyright")}
        </div>
      </footer>
    </div>
  );
}
