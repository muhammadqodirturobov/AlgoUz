"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Copy,
  HelpCircle,
  LayoutGrid,
  ShieldAlert,
  Target,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { LINKED_LISTS_LESSON } from "@/lib/dsa/linkedListsLesson";
import { useDsaLessonsProgress } from "@/lib/dsa/useDsaLessonsProgress";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import { getCatalogItemBySlug } from "@/lib/practice/catalog";
import { Badge, InlineCodeText } from "@/components/ui/primitives";
import {
  LinkedListVariantDiagram,
  MemoryComparisonDiagram,
} from "@/components/dsa/LinkedListConceptDiagrams";
import LinkedListVisualizer from "@/components/dsa/LinkedListVisualizer";

export default function LinkedListsLessonView() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const {
    progress: lessonProgress,
    isLoaded: lessonLoaded,
    toggleLessonCompleted,
    markLessonVisited,
  } = useDsaLessonsProgress();
  const { progress: practiceProgress } = usePracticeProgress();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!lessonLoaded) return;
    markLessonVisited(LINKED_LISTS_LESSON.slug);
  }, [lessonLoaded, markLessonVisited]);

  const isCompleted = lessonProgress.completedSlugs.includes(
    LINKED_LISTS_LESSON.slug
  );
  const reverseProblem = getCatalogItemBySlug("reverse-linked-list");
  const isReverseSolved = Boolean(
    practiceProgress["reverse-linked-list"]?.solved
  );
  const isReverseLessonDone =
    lessonProgress.completedSlugs.includes("reverse-linked-list");

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="space-y-8 pb-12">
      {/* ── Header & Objectives ──────────────────────────────────────── */}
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
              {t("dsaHub.linkedListsLesson.foundationalBadge")}
            </Badge>
            <Badge tone="easy">{t("dsaHub.difficulty.beginner")}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t("dsaHub.actions.minutes", {
                min: LINKED_LISTS_LESSON.estimatedMinutes,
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
            {LINKED_LISTS_LESSON.title[lang]}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={LINKED_LISTS_LESSON.subtitle[lang]} />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-8">
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                <Target className="h-3.5 w-3.5" />
                <span>{t("dsaHub.linkedListsLesson.objectivesLabel")}</span>
              </div>
              <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                {LINKED_LISTS_LESSON.objectives[lang].map((obj, idx) => (
                  <li key={idx}>
                    <InlineCodeText text={obj} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-2.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                <Compass className="h-3.5 w-3.5" />
                <span>{t("dsaHub.guidedPath.whyItMattersLabel")}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={LINKED_LISTS_LESSON.whyItMatters[lang]} />
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-4">
            <div>
              <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">
                {t("dsaHub.linkedListsLesson.nextStepTitle")}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {t("dsaHub.linkedListsLesson.nextStepDesc")}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <Link
                href="/dsa/lessons/reverse-linked-list"
                className="inline-flex items-center justify-between gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-2 font-mono text-xs font-semibold text-[var(--accent-text)] transition hover:opacity-90"
              >
                <span>
                  {reverseProblem
                    ? reverseProblem.title[lang]
                    : "Reverse Linked List"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
              <Link
                href="/practice/reverse-linked-list"
                className="inline-flex items-center justify-between gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Code2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>{t("dsaHub.guidedPath.practiceBtn")}</span>
                </span>
                {isReverseSolved && (
                  <Badge tone="easy">{t("practiceLab.filters.status.solved")}</Badge>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── A. Introduction ──────────────────────────────────────────── */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {LINKED_LISTS_LESSON.intro.heading[lang]}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={LINKED_LISTS_LESSON.intro.lead[lang]} />
          </p>
        </div>

        <MemoryComparisonDiagram />

        {/* Node Python Definition */}
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {LINKED_LISTS_LESSON.intro.nodeCodeTitle[lang]}
            </h3>
            <button
              type="button"
              onClick={() =>
                handleCopy(LINKED_LISTS_LESSON.intro.nodeCode, "node-def")
              }
              className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              {copiedId === "node-def" ? (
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
          <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3.5 font-mono text-xs leading-relaxed text-zinc-100">
            <pre>
              <code>{LINKED_LISTS_LESSON.intro.nodeCode}</code>
            </pre>
          </div>
          <p className="mt-2.5 text-xs text-[var(--text-secondary)]">
            <InlineCodeText
              text={LINKED_LISTS_LESSON.intro.nodeCodeCaption[lang]}
            />
          </p>
        </div>

        {/* Arrays vs Linked Lists Comparison Table */}
        <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">
              {LINKED_LISTS_LESSON.intro.arrayVsListTitle[lang]}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-4 py-2.5">
                    {t("dsaHub.linkedListsLesson.tables.aspect")}
                  </th>
                  <th className="px-4 py-2.5 text-blue-600">
                    {t("dsaHub.linkedListsLesson.tables.arrayCol")}
                  </th>
                  <th className="px-4 py-2.5 text-teal-700">
                    {t("dsaHub.linkedListsLesson.tables.linkedCol")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {LINKED_LISTS_LESSON.intro.arrayVsListPoints.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                      {row.aspect[lang]}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      <InlineCodeText text={row.arrayText[lang]} />
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      <InlineCodeText text={row.linkedListText[lang]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Variants: Singly vs Doubly vs Circular */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            {LINKED_LISTS_LESSON.intro.variantsTitle[lang]}
          </h3>
          <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {LINKED_LISTS_LESSON.intro.variants.map((variant) => (
              <div
                key={variant.id}
                className="grid grid-cols-1 items-center gap-4 p-4 lg:grid-cols-12"
              >
                <div className="space-y-1.5 lg:col-span-7">
                  <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                    {variant.title[lang]}
                  </h4>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <InlineCodeText text={variant.structureNote[lang]} />
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    <strong className="text-[var(--text-secondary)]">
                      {t("dsaHub.linkedListsLesson.useCaseLabel")}:
                    </strong>{" "}
                    {variant.useCase[lang]}
                  </p>
                </div>
                <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-2.5 lg:col-span-5">
                  <LinkedListVariantDiagram variant={variant.id} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Linked List Visualization ────────────────────── */}
      <section className="space-y-3 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {t("dsaHub.linkedListsLesson.interactiveTitle")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {t("dsaHub.linkedListsLesson.interactiveSubtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            <span>{t("dsaHub.linkedListsLesson.legend.headPrev")}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            <span>{t("dsaHub.linkedListsLesson.legend.curr")}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            <span>{t("dsaHub.linkedListsLesson.legend.newNode")}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>{t("dsaHub.linkedListsLesson.legend.updatedMatch")}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
            <span className="h-2 w-2 rounded-full bg-rose-500" />
            <span>{t("dsaHub.linkedListsLesson.legend.removed")}</span>
          </span>
        </div>

        <div className="theme-dark rounded-lg text-zinc-100">
          <LinkedListVisualizer />
        </div>
      </section>

      {/* ── B. Core Operations & Safe Reference Updates ──────────────── */}
      <section className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {LINKED_LISTS_LESSON.operations.heading[lang]}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            <InlineCodeText text={LINKED_LISTS_LESSON.operations.subtitle[lang]} />
          </p>
        </div>

        {/* Golden Pointer-Safety Callout */}
        <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-4">
          <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-amber-800">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{LINKED_LISTS_LESSON.operations.safetyRuleTitle[lang]}</span>
          </div>
          <p className="text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
            <InlineCodeText
              text={LINKED_LISTS_LESSON.operations.safetyRuleBody[lang]}
            />
          </p>
        </div>

        {/* Operation Walkthrough Rows */}
        <div className="space-y-4">
          {LINKED_LISTS_LESSON.operations.items.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="space-y-2.5 lg:col-span-7">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {item.heading[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                    <InlineCodeText text={item.summary[lang]} />
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {item.paragraphs[lang].map((p, idx) => (
                      <li key={idx}>
                        <InlineCodeText text={p} />
                      </li>
                    ))}
                  </ul>
                </div>

                {item.pythonCode && (
                  <div className="space-y-2 lg:col-span-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                        {item.pythonCode.title[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(item.pythonCode!.code, item.id)
                        }
                        className="inline-flex items-center gap-1 rounded border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      >
                        {copiedId === item.id ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span>
                              {t("practiceLab.flagship.learning.copied")}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>
                              {t("practiceLab.flagship.learning.copy")}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                    <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3 font-mono text-xs leading-relaxed text-zinc-100">
                      <pre>
                        <code>{item.pythonCode.code}</code>
                      </pre>
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      <InlineCodeText text={item.pythonCode.caption[lang]} />
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── C. Complexity Analysis ───────────────────────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {LINKED_LISTS_LESSON.complexity.heading[lang]}
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            {LINKED_LISTS_LESSON.complexity.subtitle[lang]}
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-4 py-3">
                    {t("dsaHub.linkedListsLesson.tables.operation")}
                  </th>
                  <th className="px-4 py-3 text-teal-700">
                    {t("dsaHub.linkedListsLesson.tables.linkedCol")}
                  </th>
                  <th className="px-4 py-3 text-blue-600">
                    {t("dsaHub.linkedListsLesson.tables.arrayCol")}
                  </th>
                  <th className="px-4 py-3">
                    {t("dsaHub.linkedListsLesson.tables.note")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {LINKED_LISTS_LESSON.complexity.rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                      <InlineCodeText text={row.operation[lang]} />
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-teal-700">
                      {row.singlyLinked}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-blue-700">
                      {row.dynamicArray}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      <InlineCodeText text={row.note[lang]} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Clarification on O(n) node discovery + Space summary */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-lg border border-rose-500/25 bg-rose-500/5 p-4">
            <div className="mb-1 flex items-center gap-1.5 font-mono text-xs font-semibold text-rose-700">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>{LINKED_LISTS_LESSON.complexity.caveatTitle[lang]}</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <InlineCodeText text={LINKED_LISTS_LESSON.complexity.caveatBody[lang]} />
            </p>
          </div>
          <div className="rounded-lg border border-violet-500/25 bg-violet-500/5 p-4">
            <div className="mb-1 font-mono text-xs font-semibold text-violet-700">
              {t("practiceLab.flagship.learning.spaceLabel")} (O(n) / O(1))
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              <InlineCodeText
                text={LINKED_LISTS_LESSON.complexity.spaceSummary[lang]}
              />
            </p>
          </div>
        </div>
      </section>

      {/* ── D. Practical Trade-offs ──────────────────────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
          {LINKED_LISTS_LESSON.tradeoffs.heading[lang]}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-emerald-500/25 bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {LINKED_LISTS_LESSON.tradeoffs.whenLinkedListTitle[lang]}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {LINKED_LISTS_LESSON.tradeoffs.whenLinkedList[lang].map(
                (item, idx) => (
                  <li key={idx}>
                    <InlineCodeText text={item} />
                  </li>
                )
              )}
            </ul>
          </div>
          <div className="rounded-lg border border-blue-500/25 bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-700">
              {LINKED_LISTS_LESSON.tradeoffs.whenArrayTitle[lang]}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {LINKED_LISTS_LESSON.tradeoffs.whenArray[lang].map((item, idx) => (
                <li key={idx}>
                  <InlineCodeText text={item} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Knowledge Check Quiz ─────────────────────────────────────── */}
      <section className="space-y-4 rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          <HelpCircle className="h-4 w-4" />
          <span>{t("dsaHub.linkedListsLesson.quizTitle")}</span>
        </div>

        <div className="space-y-4">
          {LINKED_LISTS_LESSON.quiz.map((q, qIdx) => {
            const chosen = answers[q.id];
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
                        setAnswers((prev) => ({ ...prev, [q.id]: idx }))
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

      {/* ── Connect to Guided Reverse Linked List Lesson ─────────────── */}
      <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                {t("dsaHub.linkedListsLesson.nextGuidedEyebrow")}
              </span>
              {isReverseLessonDone && (
                <Badge tone="easy">
                  <CheckCircle2 className="h-3 w-3" />
                  {t("dsaHub.status.completed")}
                </Badge>
              )}
              {isReverseSolved && (
                <Badge tone="teal">
                  {t("practiceLab.filters.status.solved")}
                </Badge>
              )}
            </div>
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              {reverseProblem ? reverseProblem.title[lang] : "Reverse Linked List"}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
              {t("dsaHub.linkedListsLesson.nextGuidedDesc")}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <Link
              href="/practice/reverse-linked-list"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
            >
              <Code2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>{t("dsaHub.guidedPath.practiceBtn")}</span>
            </Link>
            <Link
              href="/dsa/lessons/reverse-linked-list"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 font-mono text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
            >
              <span>{t("dsaHub.guidedPath.openLesson")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer: Completion & Previous/Next Navigation ────────────── */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
        <button
          type="button"
          disabled={!lessonLoaded}
          onClick={() => toggleLessonCompleted(LINKED_LISTS_LESSON.slug)}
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
            href="/dsa/lessons/valid-brackets"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>{t("dsaHub.guidedPath.prevLesson")}</span>
          </Link>
          <Link
            href="/dsa/lessons/reverse-linked-list"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:opacity-90"
          >
            <span>
              {t("dsaHub.guidedPath.nextLesson")}:{" "}
              {reverseProblem ? reverseProblem.title[lang] : "Reverse Linked List"}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
