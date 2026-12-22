"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Terminal,
} from "lucide-react";
import DsaWorkspace from "@/components/DsaWorkspace";
import { Badge, InlineCodeText, ProgressBar } from "@/components/ui/primitives";
import { useI18n } from "@/lib/I18nProvider";
import { BIG_O_LESSON } from "@/lib/dsa/bigOLesson";
import { BINARY_TREES_LESSON } from "@/lib/dsa/binaryTreesLesson";
import { HEAPS_LESSON } from "@/lib/dsa/heapsLesson";
import { QUEUES_LESSON } from "@/lib/dsa/queuesLesson";
import { GRAPHS_LESSON } from "@/lib/dsa/graphsLesson";
import { TOPOLOGICAL_SORTING_LESSON } from "@/lib/dsa/topologicalSortingLesson";
import { SHORTEST_PATHS_LESSON } from "@/lib/dsa/shortestPathsLesson";
import { MST_LESSON } from "@/lib/dsa/mstLesson";
import { GREEDY_LESSON } from "@/lib/dsa/greedyLesson";
import { DSA_GUIDED_LESSONS, getDsaLesson } from "@/lib/dsa/lessons";
import { useDsaLessonsProgress } from "@/lib/dsa/useDsaLessonsProgress";
import type { DsaLessonsProgressState } from "@/lib/storageIsolation";
import {
  DSA_ROADMAP,
  type RoadmapTopic,
  type TopicDifficulty,
  type TopicStatus,
} from "@/lib/dsa/roadmap";
import { getCatalogItemBySlug, PRACTICE_CATALOG } from "@/lib/practice/catalog";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import type { PracticeProgressMap } from "@/lib/practice/types";

const DIFFICULTY_TONE: Record<TopicDifficulty, "easy" | "medium" | "hard"> = {
  beginner: "easy",
  intermediate: "medium",
  advanced: "hard",
};

function computeTopicStatus(
  topic: RoadmapTopic,
  progress: PracticeProgressMap,
  lessonProgress?: DsaLessonsProgressState
): TopicStatus {
  const lessonDone = Boolean(
    topic.lessonSlug && lessonProgress?.completedSlugs.includes(topic.lessonSlug)
  );
  const lessonVisited = Boolean(
    topic.lessonSlug && lessonProgress?.lastLessonSlug === topic.lessonSlug
  );

  if (topic.practiceSlugs.length === 0) {
    if (lessonDone) return "completed";
    if (lessonVisited) return "in_progress";
    return "not_started";
  }

  let solvedCount = 0;
  let attemptedCount = 0;

  for (const slug of topic.practiceSlugs) {
    const entry = progress[slug];
    if (entry?.solved) {
      solvedCount += 1;
    } else if (entry && entry.attempts > 0) {
      attemptedCount += 1;
    }
  }

  if (topic.lessonSlug) {
    if (lessonDone && solvedCount === topic.practiceSlugs.length) {
      return "completed";
    }
    if (lessonDone || lessonVisited || solvedCount > 0 || attemptedCount > 0) {
      return "in_progress";
    }
    return "not_started";
  }

  if (solvedCount === topic.practiceSlugs.length) return "completed";
  if (solvedCount > 0 || attemptedCount > 0) return "in_progress";
  return "not_started";
}

export default function DsaLearningHub() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const { progress, user } = usePracticeProgress();
  const { progress: lessonProgress } = useDsaLessonsProgress();

  const isBigODone = lessonProgress.completedSlugs.includes(BIG_O_LESSON.slug);
  const isTreesDone = lessonProgress.completedSlugs.includes(BINARY_TREES_LESSON.slug);
  const isHeapsDone = lessonProgress.completedSlugs.includes(HEAPS_LESSON.slug);
  const isQueuesDone = lessonProgress.completedSlugs.includes(QUEUES_LESSON.slug);
  const isGraphsDone = lessonProgress.completedSlugs.includes(GRAPHS_LESSON.slug);
  const isTopoDone = lessonProgress.completedSlugs.includes(
    TOPOLOGICAL_SORTING_LESSON.slug
  );
  const isShortestPathsDone = lessonProgress.completedSlugs.includes(
    SHORTEST_PATHS_LESSON.slug
  );
  const isMstDone = lessonProgress.completedSlugs.includes(MST_LESSON.slug);
  const isGreedyDone = lessonProgress.completedSlugs.includes(GREEDY_LESSON.slug);

  const completedLessonsCount = useMemo(() => {
    return DSA_GUIDED_LESSONS.filter((l) =>
      lessonProgress.completedSlugs.includes(l.slug)
    ).length;
  }, [lessonProgress.completedSlugs]);

  const totalGuidedCount = DSA_GUIDED_LESSONS.length + 9;
  const completedGuidedCount =
    (isBigODone ? 1 : 0) +
    completedLessonsCount +
    (isTreesDone ? 1 : 0) +
    (isHeapsDone ? 1 : 0) +
    (isQueuesDone ? 1 : 0) +
    (isGraphsDone ? 1 : 0) +
    (isTopoDone ? 1 : 0) +
    (isShortestPathsDone ? 1 : 0) +
    (isMstDone ? 1 : 0) +
    (isGreedyDone ? 1 : 0);
  const allLessonsCompleted = completedGuidedCount === totalGuidedCount;

  const hasIncompleteCoreLesson = DSA_GUIDED_LESSONS.some(
    (l) => !lessonProgress.completedSlugs.includes(l.slug)
  );

  const nextLesson = useMemo(() => {
    return (
      DSA_GUIDED_LESSONS.find(
        (l) => !lessonProgress.completedSlugs.includes(l.slug)
      ) ?? DSA_GUIDED_LESSONS[0]
    );
  }, [lessonProgress.completedSlugs]);

  const nextGuidedHref = !isBigODone
    ? `/dsa/lessons/${BIG_O_LESSON.slug}`
    : hasIncompleteCoreLesson
    ? `/dsa/lessons/${nextLesson.slug}`
    : !isTreesDone
    ? `/dsa/lessons/${BINARY_TREES_LESSON.slug}`
    : !isHeapsDone
    ? `/dsa/lessons/${HEAPS_LESSON.slug}`
    : !isQueuesDone
    ? `/dsa/lessons/${QUEUES_LESSON.slug}`
    : !isGraphsDone
    ? `/dsa/lessons/${GRAPHS_LESSON.slug}`
    : !isTopoDone
    ? `/dsa/lessons/${TOPOLOGICAL_SORTING_LESSON.slug}`
    : !isShortestPathsDone
    ? `/dsa/lessons/${SHORTEST_PATHS_LESSON.slug}`
    : !isMstDone
    ? `/dsa/lessons/${MST_LESSON.slug}`
    : !isGreedyDone
    ? `/dsa/lessons/${GREEDY_LESSON.slug}`
    : `/dsa/lessons/${BIG_O_LESSON.slug}`;

  const summary = useMemo(() => {
    const allTopics = DSA_ROADMAP.flatMap((s) => s.topics);
    let topicsCompleted = 0;
    for (const topic of allTopics) {
      if (computeTopicStatus(topic, progress, lessonProgress) === "completed") {
        topicsCompleted += 1;
      }
    }

    let problemsSolved = 0;
    let problemsAttempted = 0;
    for (const p of PRACTICE_CATALOG) {
      const entry = progress[p.slug];
      if (entry?.solved) problemsSolved += 1;
      else if (entry && entry.attempts > 0) problemsAttempted += 1;
    }

    return {
      topicsCompleted,
      totalTopics: allTopics.length,
      problemsSolved,
      totalProblems: PRACTICE_CATALOG.length,
      hasAnyActivity:
        problemsSolved > 0 ||
        problemsAttempted > 0 ||
        lessonProgress.completedSlugs.length > 0,
    };
  }, [progress, lessonProgress]);

  return (
    <div className="space-y-10 pb-10">
      {/* ── 1. Hub Header & Grounded Progress Strip ────────────────────── */}
      <section className="space-y-6 border-b border-[var(--border-hairline)] pb-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-2.5">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span>{t("dsaHub.badge")}</span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {t("dsaHub.title")}
            </h1>

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {t("dsaHub.subtitle")}
            </p>
          </div>

          <a
            href="#visualizer"
            className="inline-flex h-9 shrink-0 items-center gap-2 self-start rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] lg:self-auto"
          >
            <span>{t("dsaHub.jumpToLab")}</span>
            <ArrowDown className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
          </a>
        </div>

        {/* Compact Progress Overview Bar */}
        <div
          aria-labelledby="dsa-progress-heading"
          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="dsa-progress-heading"
                className="text-sm font-semibold text-[var(--text-primary)]"
              >
                {t("dsaHub.progress.title")}
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {summary.hasAnyActivity
                  ? t("dsaHub.progress.activeHint")
                  : t("dsaHub.progress.emptyHint")}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
              <span className="text-[var(--text-secondary)]">
                {t("dsaHub.progress.topicsCompleted")}:{" "}
                <strong className="text-[var(--text-primary)]">
                  {summary.topicsCompleted}/{summary.totalTopics}
                </strong>
              </span>
              <span className="text-[var(--text-secondary)]">
                {t("dsaHub.progress.problemsSolved")}:{" "}
                <strong className="text-emerald-600">
                  {summary.problemsSolved}/{summary.totalProblems}
                </strong>
              </span>
              <Badge tone={user ? "easy" : "neutral"}>
                {user
                  ? t("dsaHub.progress.storageSynced")
                  : t("dsaHub.progress.storageLocal")}
              </Badge>
            </div>
          </div>
          <ProgressBar
            value={summary.problemsSolved}
            max={summary.totalProblems}
            className="mt-3"
          />
        </div>
      </section>

      {/* ── 2. Guided 6-Lesson DSA Learning Path (Course Overview) ─────── */}
      <section aria-labelledby="guided-path-heading" className="space-y-4">
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  {t("dsaHub.guidedPath.eyebrow")}
                </p>
                <Badge tone={allLessonsCompleted ? "easy" : "blue"}>
                  {completedGuidedCount}/{totalGuidedCount}{" "}
                  {t("dsaHub.status.completed")}
                </Badge>
              </div>
              <h2
                id="guided-path-heading"
                className="text-xl font-semibold text-[var(--text-primary)]"
              >
                {t("dsaHub.guidedPath.title")}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {t("dsaHub.guidedPath.subtitle")}
              </p>
            </div>

            <Link
              href={nextGuidedHref}
              className="inline-flex h-9 shrink-0 items-center gap-2 rounded-md bg-[var(--accent)] px-3.5 font-mono text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>
                {allLessonsCompleted
                  ? t("dsaHub.guidedPath.reviewBtn")
                  : completedGuidedCount === 0 && !lessonProgress.lastLessonSlug
                  ? t("dsaHub.guidedPath.startBtn")
                  : t("dsaHub.guidedPath.continueBtn")}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
            <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("dsaHub.guidedPath.whatYouLearnTitle")}
            </p>
            <ul className="grid grid-cols-1 gap-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2 lg:grid-cols-4">
              {(["item1", "item2", "item3", "item4"] as const).map((itemKey) => (
                <li
                  key={itemKey}
                  className="flex items-start gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-2"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                  <span>{t(`dsaHub.guidedPath.outcomes.${itemKey}`)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divide-y divide-[var(--border-hairline)] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {/* Foundational Entry Lesson: Big-O */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  00
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {BIG_O_LESSON.title[lang]}
                </h3>
                <Badge tone="easy">{t("dsaHub.difficulty.beginner")}</Badge>
                {isBigODone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={BIG_O_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/big-o-notation"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {DSA_GUIDED_LESSONS.map((lesson) => {
            const prob = getCatalogItemBySlug(lesson.slug);
            if (!prob) return null;
            const isLessonDone = lessonProgress.completedSlugs.includes(
              lesson.slug
            );
            const isSolved = Boolean(progress[lesson.slug]?.solved);
            const isCurrent =
              isBigODone && nextLesson.slug === lesson.slug && !isLessonDone;

            return (
              <div
                key={lesson.slug}
                className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                      0{lesson.order}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      {prob.title[lang]}
                    </h3>
                    <Badge tone={prob.difficulty}>
                      {t(`practiceLab.filters.difficulty.${prob.difficulty}`)}
                    </Badge>
                    {isLessonDone ? (
                      <Badge tone="easy">
                        <CheckCircle2 className="h-3 w-3" />
                        {t("dsaHub.status.completed")}
                      </Badge>
                    ) : isCurrent ? (
                      <Badge tone="amber">
                        {t("dsaHub.status.current")}
                      </Badge>
                    ) : !isSolved ? (
                      <Badge tone="neutral">
                        <Clock className="h-3 w-3" />
                        {t("dsaHub.status.upcoming")}
                      </Badge>
                    ) : null}
                    {isSolved && (
                      <Badge tone="teal">
                        {t("practiceLab.filters.status.solved")}
                      </Badge>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    <InlineCodeText text={lesson.learningObjective[lang]} />
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <Link
                    href={`/practice/${lesson.slug}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    <Code2 className="h-3 w-3" />
                    <span>{t("dsaHub.guidedPath.practiceBtn")}</span>
                  </Link>
                  <Link
                    href={`/dsa/lessons/${lesson.slug}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
                  >
                    <span>{t("dsaHub.guidedPath.openLesson")}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* Foundational Module: Binary Trees & BST */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  07
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {BINARY_TREES_LESSON.title[lang]}
                </h3>
                <Badge tone="medium">{t("dsaHub.difficulty.intermediate")}</Badge>
                {isTreesDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isBigODone && !hasIncompleteCoreLesson ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={BINARY_TREES_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/binary-trees"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Heaps & Priority Queues */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  08
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {HEAPS_LESSON.title[lang]}
                </h3>
                <Badge tone="medium">{t("dsaHub.difficulty.intermediate")}</Badge>
                {isHeapsDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isTreesDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={HEAPS_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/heaps-priority-queues"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Queues & Deques */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  09
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {QUEUES_LESSON.title[lang]}
                </h3>
                <Badge tone="easy">{t("dsaHub.difficulty.beginner")}</Badge>
                {isQueuesDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isHeapsDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={QUEUES_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/queues-deques"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Graphs Foundations */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  10
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {GRAPHS_LESSON.title[lang]}
                </h3>
                <Badge tone="medium">{t("dsaHub.difficulty.intermediate")}</Badge>
                {isGraphsDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isQueuesDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={GRAPHS_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/graphs-foundations"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Topological Sorting & DAGs */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  11
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {TOPOLOGICAL_SORTING_LESSON.title[lang]}
                </h3>
                <Badge tone="hard">{t("dsaHub.difficulty.advanced")}</Badge>
                {isTopoDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isGraphsDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={TOPOLOGICAL_SORTING_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/topological-sorting"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Shortest Paths */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  12
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {SHORTEST_PATHS_LESSON.title[lang]}
                </h3>
                <Badge tone="hard">{t("dsaHub.difficulty.advanced")}</Badge>
                {isShortestPathsDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isTopoDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={SHORTEST_PATHS_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/shortest-paths"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Minimum Spanning Trees */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  13
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {MST_LESSON.title[lang]}
                </h3>
                <Badge tone="hard">{t("dsaHub.difficulty.advanced")}</Badge>
                {isMstDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isShortestPathsDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={MST_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/minimum-spanning-trees"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Foundational Module: Greedy Algorithms */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--bg-surface-hover)] lg:flex-row lg:items-center">
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400">
                  14
                </span>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {GREEDY_LESSON.title[lang]}
                </h3>
                <Badge tone="medium">{t("dsaHub.difficulty.intermediate")}</Badge>
                {isGreedyDone ? (
                  <Badge tone="easy">
                    <CheckCircle2 className="h-3 w-3" />
                    {t("dsaHub.status.completed")}
                  </Badge>
                ) : isMstDone ? (
                  <Badge tone="amber">{t("dsaHub.status.current")}</Badge>
                ) : (
                  <Badge tone="neutral">
                    <Clock className="h-3 w-3" />
                    {t("dsaHub.status.upcoming")}
                  </Badge>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={GREEDY_LESSON.subtitle[lang]} />
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                href="/dsa/lessons/greedy-algorithms"
                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Structured 5-Stage DSA Roadmap (Row-Based Curriculum) ──── */}
      <section aria-label={t("dsaHub.badge")} className="space-y-8">
        {DSA_ROADMAP.map((stage) => {
          const completedInStage = stage.topics.filter(
            (topic) =>
              computeTopicStatus(topic, progress, lessonProgress) === "completed"
          ).length;

          return (
            <div key={stage.id} className="space-y-3">
              {/* Stage Header */}
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                    0{stage.order}
                  </span>
                  <div>
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                      {t(`dsaHub.stages.${stage.id}.title`)}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {t(`dsaHub.stages.${stage.id}.description`)}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {completedInStage}/{stage.topics.length}
                </span>
              </div>

              {/* Topic Rows */}
              <div className="divide-y divide-[#242933] overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
                {stage.topics.map((topic) => {
                  const status = computeTopicStatus(
                    topic,
                    progress,
                    lessonProgress
                  );
                  const solvedInTopic = topic.practiceSlugs.filter(
                    (slug) => progress[slug]?.solved
                  ).length;
                  const lessonDone = Boolean(
                    topic.lessonSlug &&
                      lessonProgress.completedSlugs.includes(topic.lessonSlug)
                  );
                  const totalUnits =
                    (topic.lessonSlug ? 1 : 0) + topic.practiceSlugs.length;
                  const completedUnits =
                    (lessonDone ? 1 : 0) + solvedInTopic;
                  const firstGuidedLesson =
                    topic.practiceSlugs.length > 0
                      ? getDsaLesson(topic.practiceSlugs[0])
                      : undefined;

                  return (
                    <div
                      key={topic.id}
                      className={`flex flex-col justify-between gap-3 px-4 py-3.5 transition-colors lg:flex-row lg:items-center ${
                        topic.isPlanned
                          ? "bg-[var(--bg-sunken)] opacity-75"
                          : "hover:bg-[var(--bg-surface-hover)]"
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                            {t(`dsaHub.topics.${topic.id}.title`)}
                          </h3>
                          <Badge tone={DIFFICULTY_TONE[topic.difficulty]}>
                            {t(`dsaHub.difficulty.${topic.difficulty}`)}
                          </Badge>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {t("dsaHub.actions.minutes", {
                              min: topic.estimatedMinutes,
                            })}
                          </span>
                          {topic.isPlanned ? (
                            <Badge tone="neutral">
                              {t("dsaHub.status.planned")}
                            </Badge>
                          ) : status === "completed" ? (
                            <Badge tone="easy">
                              <CheckCircle2 className="h-3 w-3" />
                              {t("dsaHub.status.completed")}
                            </Badge>
                          ) : status === "in_progress" ? (
                            <Badge tone="accent">
                              {t("dsaHub.status.in_progress")} ({completedUnits}/
                              {totalUnits})
                            </Badge>
                          ) : (
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              {t("dsaHub.status.not_started")}
                            </span>
                          )}
                        </div>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          {t(`dsaHub.topics.${topic.id}.description`)}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        {topic.isPlanned ? (
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {t("dsaHub.actions.plannedNote")}
                          </span>
                        ) : (
                          <>
                            {topic.lessonHref && (
                              <Link
                                href={topic.lessonHref}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 font-mono text-xs font-medium text-[var(--accent-text)] transition-colors hover:opacity-90"
                              >
                                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{t("dsaHub.guidedPath.openLesson")}</span>
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            )}

                            {topic.lessonHref && firstGuidedLesson && (
                              <Link
                                href={`/dsa/lessons/${firstGuidedLesson.slug}`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-blue-500/35 bg-blue-500/10 px-2.5 font-mono text-xs text-blue-700 transition-colors hover:bg-blue-500/15"
                              >
                                <span>{t("dsaHub.guidedPath.guidedLessonLink")}</span>
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                              </Link>
                            )}

                            {topic.visualizerHref && (
                              <Link
                                href={topic.visualizerHref}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                              >
                                <Terminal
                                  className="h-3.5 w-3.5 text-[var(--accent-text)]"
                                  aria-hidden="true"
                                />
                                <span>{t("dsaHub.actions.openVisualizer")}</span>
                              </Link>
                            )}

                            {topic.practiceSlugs.length > 0 && (
                              <Link
                                href={`/practice/${topic.practiceSlugs[0]}`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:border-zinc-600 hover:text-[var(--text-primary)]"
                              >
                                <Code2
                                  className="h-3.5 w-3.5 text-emerald-600"
                                  aria-hidden="true"
                                />
                                <span>
                                  {t("dsaHub.actions.practiceCount", {
                                    count: topic.practiceSlugs.length,
                                  })}
                                </span>
                                <ArrowRight
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                              </Link>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>

      {/* ── 3. Interactive DSA Visualizer Studio ────────────────────────── */}
      <section
        id="visualizer"
        aria-labelledby="dsa-lab-heading"
        className="scroll-mt-20 space-y-5 border-t border-[var(--border-hairline)] pt-8"
      >
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
            {t("dsaHub.labSection.eyebrow")}
          </p>
          <h2
            id="dsa-lab-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            {t("dsaHub.labSection.title")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
            {t("dsaHub.labSection.subtitle")}
          </p>
        </div>

        <DsaWorkspace />
      </section>
    </div>
  );
}
