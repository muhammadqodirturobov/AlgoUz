"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Compass,
  LayoutGrid,
  Target,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  DSA_GUIDED_LESSONS,
  getAdjacentDsaLessons,
  type DsaLessonMeta,
} from "@/lib/dsa/lessons";
import { useDsaLessonsProgress } from "@/lib/dsa/useDsaLessonsProgress";
import type { ProblemLearningGuide as ProblemLearningGuideData } from "@/lib/practice/guides";
import { getCatalogItemBySlug } from "@/lib/practice/catalog";
import type { PracticeProblem } from "@/lib/practice/types";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import { Badge, InlineCodeText } from "@/components/ui/primitives";
import ConceptIllustration from "@/components/practice/ConceptIllustration";
import AlgorithmAnimationPlayer, {
  type ActiveStepSnapshot,
} from "@/components/practice/AlgorithmAnimationPlayer";
import ProblemLearningGuide from "@/components/practice/ProblemLearningGuide";
import AiProblemTutor from "@/components/practice/AiProblemTutor";

export default function DsaLessonPlayer({
  lesson,
  problem,
  guide,
}: {
  lesson: DsaLessonMeta;
  problem: PracticeProblem;
  guide: ProblemLearningGuideData;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const {
    progress: lessonProgress,
    isLoaded: lessonLoaded,
    toggleLessonCompleted,
    markLessonVisited,
  } = useDsaLessonsProgress();
  const { progress: practiceProgress } = usePracticeProgress();

  const [showWalkthrough, setShowWalkthrough] = useState(false);
  const [showTutor, setShowTutor] = useState(false);
  const [activeStep, setActiveStep] = useState<ActiveStepSnapshot | null>(null);

  useEffect(() => {
    if (!lessonLoaded) return;
    markLessonVisited(lesson.slug);
  }, [lesson.slug, lessonLoaded, markLessonVisited]);

  const { prev, next } = getAdjacentDsaLessons(lesson.slug);
  const prevProblem = prev ? getCatalogItemBySlug(prev.slug) : null;
  const nextProblem = next ? getCatalogItemBySlug(next.slug) : null;
  const isCompleted = lessonProgress.completedSlugs.includes(lesson.slug);
  const isPracticeSolved = Boolean(practiceProgress[lesson.slug]?.solved);

  return (
    <div className="space-y-8 pb-12">
      {/* Breadcrumb & Header */}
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
              {t("dsaHub.guidedPath.lessonCounter", {
                order: lesson.order,
                total: DSA_GUIDED_LESSONS.length,
              })}
            </Badge>
            <Badge tone={problem.difficulty}>
              {t(`practiceLab.filters.difficulty.${problem.difficulty}`)}
            </Badge>
            {isCompleted && (
              <Badge tone="easy">
                <CheckCircle2 className="h-3 w-3" />
                {t("dsaHub.status.completed")}
              </Badge>
            )}
          </div>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
          {problem.title[lang]}
        </h1>

        <div className="flex flex-wrap gap-1.5">
          {guide.topics.map((topic, idx) => (
            <Badge key={idx} tone="teal">
              {topic[lang]}
            </Badge>
          ))}
        </div>

        {/* Learning Objective, Why It Matters & Prerequisites */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-8">
            <div>
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                <Target className="h-3.5 w-3.5" />
                <span>{t("dsaHub.guidedPath.objectiveLabel")}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                <InlineCodeText text={lesson.learningObjective[lang]} />
              </p>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-2.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                <Compass className="h-3.5 w-3.5" />
                <span>{t("dsaHub.guidedPath.whyItMattersLabel")}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={lesson.whyItMatters[lang]} />
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-4">
            <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">
              {t("dsaHub.guidedPath.prerequisitesLabel")}
            </div>
            {lesson.prerequisites.length === 0 &&
            (!lesson.foundationalPrerequisites ||
              lesson.foundationalPrerequisites.length === 0) ? (
              <p className="text-xs text-[var(--text-secondary)]">
                {t("dsaHub.guidedPath.noPrerequisites")}
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {lesson.foundationalPrerequisites?.map((pre) => {
                  const preDone = lessonProgress.completedSlugs.includes(
                    pre.slug
                  );
                  return (
                    <Link
                      key={pre.slug}
                      href={pre.href}
                      className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-text)] hover:opacity-90"
                    >
                      {preDone && <CheckCircle2 className="h-3 w-3 shrink-0" />}
                      <span>{pre.title[lang]}</span>
                    </Link>
                  );
                })}
                {lesson.prerequisites.map((preSlug) => {
                  const preProb = getCatalogItemBySlug(preSlug);
                  if (!preProb) return null;
                  return (
                    <Link
                      key={preSlug}
                      href={`/dsa/lessons/${preSlug}`}
                      className="rounded border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-2 py-1 font-mono text-xs text-[var(--text-primary)] hover:border-blue-500/50"
                    >
                      {preProb.title[lang]}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* 1. Conceptual & Illustrated Explanation */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            {t("dsaHub.guidedPath.step1Title")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {t("dsaHub.guidedPath.step1Subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 lg:col-span-6">
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              <InlineCodeText text={guide.intuition[lang]} />
            </p>
            <p className="mt-4 border-t border-[var(--border-hairline)] pt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              <InlineCodeText text={guide.ioExplanation[lang]} />
            </p>
          </div>
          <div className="lg:col-span-6">
            <ConceptIllustration slug={lesson.slug} />
          </div>
        </div>
      </section>

      {/* 2. Interactive Technical Visualization */}
      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold text-[var(--text-primary)]">
            {t("dsaHub.guidedPath.step2Title")}
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" aria-hidden="true" />
              <span>{t("dsaHub.guidedPath.legend.pointers")}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
              <span>{t("dsaHub.guidedPath.legend.active")}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
              <span className="h-2 w-2 rounded-full bg-teal-500" aria-hidden="true" />
              <span>{t("dsaHub.guidedPath.legend.structure")}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
              <span className="h-2 w-2 rounded-full bg-violet-500" aria-hidden="true" />
              <span>{t("dsaHub.guidedPath.legend.memory")}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{t("dsaHub.guidedPath.legend.match")}</span>
            </span>
          </div>
        </div>
        <div className="theme-dark rounded-lg text-zinc-100">
          <AlgorithmAnimationPlayer
            config={guide.animation}
            onStepChange={setActiveStep}
          />
        </div>
      </section>

      {/* 3. Progressive Disclosure: Code Walkthrough, Hints & Complexity */}
      <section className="space-y-3 border-t border-[var(--border-hairline)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              {t("dsaHub.guidedPath.step3Title")}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {t("dsaHub.guidedPath.step3Subtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowWalkthrough((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
          >
            <span>
              {showWalkthrough
                ? t("dsaHub.guidedPath.step3ToggleHide")
                : t("dsaHub.guidedPath.step3ToggleShow")}
            </span>
            {showWalkthrough ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {showWalkthrough && (
          <div className="theme-dark rounded-lg border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
            <ProblemLearningGuide guide={guide} hideIllustration />
          </div>
        )}
      </section>

      {/* 4. Practice Exercise & AI Tutor */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              {t("dsaHub.guidedPath.step4Title")}
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              <InlineCodeText text={problem.statement[lang]} />
            </p>
          </div>
          {isPracticeSolved && (
            <Badge tone="easy">
              <CheckCircle2 className="h-3 w-3" />
              {t("practiceLab.filters.status.solved")}
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/practice/${lesson.slug}`}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-[var(--accent)] px-4 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
          >
            <Code2 className="h-4 w-4" />
            <span>{t("dsaHub.guidedPath.openPractice")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setShowTutor((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
          >
            <Bot className="h-4 w-4 text-violet-500" />
            <span>{t("dsaHub.guidedPath.toggleTutor")}</span>
          </button>
        </div>

        {showTutor && (
          <div className="theme-dark rounded-lg text-zinc-100">
            <AiProblemTutor
              problem={problem}
              studentCode={problem.starterCode}
              activeStep={activeStep}
            />
          </div>
        )}
      </section>

      {/* 5. Completion & Next-Step Navigation */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
        <button
          type="button"
          disabled={!lessonLoaded}
          onClick={() => toggleLessonCompleted(lesson.slug)}
          className={`inline-flex h-10 items-center gap-2 rounded-md border px-4 font-mono text-xs font-semibold transition-colors disabled:opacity-50 ${
            isCompleted
              ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-700 dark:text-emerald-300"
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
          {(!prev || lesson.slug === "reverse-linked-list") &&
            lesson.foundationalPrerequisites?.map((pre) => (
              <Link
                key={pre.slug}
                href={pre.href}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--bg-surface-hover)]"
              >
                <ArrowLeft className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]" />
                <span>{pre.title[lang]}</span>
              </Link>
            ))}
          {prev && (
            <Link
              href={`/dsa/lessons/${prev.slug}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
              <span>
                {t("dsaHub.guidedPath.prevLesson")}
                {prevProblem ? `: ${prevProblem.title[lang]}` : ""}
              </span>
            </Link>
          )}
          {next ? (
            <Link
              href={`/dsa/lessons/${next.slug}`}
              className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:opacity-90"
            >
              <span>
                {t("dsaHub.guidedPath.nextLesson")}
                {nextProblem ? `: ${nextProblem.title[lang]}` : ""}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          ) : (
            lesson.slug === "climbing-stairs-ways" && (
              <Link
                href="/dsa/lessons/binary-trees"
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:opacity-90"
              >
                <span>
                  {t("dsaHub.guidedPath.nextLesson")}:{" "}
                  {t("dsaHub.binaryTreesLesson.shortTitle")}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </Link>
            )
          )}
        </div>
      </footer>
    </div>
  );
}
