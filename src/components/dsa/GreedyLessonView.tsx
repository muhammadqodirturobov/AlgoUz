"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  Lightbulb,
  Sparkles,
  Target,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { GREEDY_LESSON } from "@/lib/dsa/greedyLesson";
import { useDsaLessonsProgress } from "@/lib/dsa/useDsaLessonsProgress";
import { Badge, InlineCodeText } from "@/components/ui/primitives";
import ProgressiveHintsPanel from "@/components/practice/ProgressiveHintsPanel";
import GreedyVisualizer from "@/components/dsa/GreedyVisualizer";

export default function GreedyLessonView() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const router = useRouter();
  const {
    progress: lessonProgress,
    isLoaded: lessonLoaded,
    toggleLessonCompleted,
    markLessonVisited,
  } = useDsaLessonsProgress();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, number>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!lessonLoaded) return;
    markLessonVisited(GREEDY_LESSON.slug);
  }, [lessonLoaded, markLessonVisited]);

  const isCompleted = lessonProgress.completedSlugs.includes(GREEDY_LESSON.slug);

  const handleCopy = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  const handleOpenInEditor = (code: string) => {
    try {
      window.sessionStorage.setItem("algouz:codeviz:preload", code);
    } catch {
      // Ignore storage errors
    }
    router.push("/code-viz");
  };

  return (
    <div className="min-w-0 space-y-9 pb-12">
      {/* ── Header, Objectives & Prerequisites ────────────────────────── */}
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
            <Badge tone="medium">{t("dsaHub.difficulty.intermediate")}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {t("dsaHub.actions.minutes", {
                min: GREEDY_LESSON.estimatedMinutes,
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
            {GREEDY_LESSON.title[lang]}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={GREEDY_LESSON.subtitle[lang]} />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-8">
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                <Target className="h-3.5 w-3.5" />
                <span>{t("dsaHub.linkedListsLesson.objectivesLabel")}</span>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                {GREEDY_LESSON.objectives[lang].map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>
                      <InlineCodeText text={obj} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--border-hairline)] pt-2.5">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
                <Compass className="h-3.5 w-3.5" />
                <span>{t("dsaHub.guidedPath.whyItMattersLabel")}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={GREEDY_LESSON.whyItMatters[lang]} />
              </p>
            </div>
          </div>

          <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:col-span-4">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t("dsaHub.guidedPath.prerequisitesLabel")}
            </div>
            <div className="space-y-2">
              <Link
                href="/dsa/lessons/big-o-notation"
                className="flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                <span>Big-O Foundations</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              </Link>
              <Link
                href="/dsa/lessons/minimum-spanning-trees"
                className="flex items-center justify-between rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
              >
                <span>{t("dsaHub.mstLesson.shortTitle")}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent-text)]" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── A. Strategy & Classic Patterns ────────────────────────────── */}
      <section className="space-y-5">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {GREEDY_LESSON.fundamentals.heading[lang]}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={GREEDY_LESSON.fundamentals.lead[lang]} />
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {GREEDY_LESSON.fundamentals.concepts.map((c) => (
            <div
              key={c.id}
              className="space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div className="text-sm font-semibold text-[var(--text-primary)]">
                <InlineCodeText text={c.title[lang]} />
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                <InlineCodeText text={c.leftSide[lang]} />
              </p>
              <p className="rounded bg-[var(--bg-sunken)] px-2.5 py-2 text-xs leading-relaxed text-[var(--text-primary)]">
                <InlineCodeText text={c.rightSide[lang]} />
              </p>
            </div>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-lg border border-rose-500/35 bg-rose-500/8 p-4">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" />
          <div className="space-y-1 text-xs leading-relaxed">
            <div className="font-semibold text-rose-900">
              <InlineCodeText text={GREEDY_LESSON.fundamentals.failureTitle[lang]} />
            </div>
            <p className="text-[var(--text-primary)]">
              <InlineCodeText text={GREEDY_LESSON.fundamentals.failureBody[lang]} />
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            {GREEDY_LESSON.fundamentals.applicationsHeading[lang]}
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {GREEDY_LESSON.fundamentals.applications.map((app, idx) => (
              <div
                key={idx}
                className="space-y-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
              >
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  <InlineCodeText text={app.title[lang]} />
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  <InlineCodeText text={app.modelNote[lang]} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive Greedy Visualizer ────────────────────────────── */}
      <section id="visualizer" className="scroll-mt-20">
        <GreedyVisualizer />
      </section>

      {/* ── B. Patterns, Complexity & Pitfalls ────────────────────────── */}
      <section className="space-y-5 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1.5">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {GREEDY_LESSON.algorithms.heading[lang]}
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
            <InlineCodeText text={GREEDY_LESSON.algorithms.subtitle[lang]} />
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[580px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="px-4 py-3">{t("dsaHub.bigOLesson.tables.algorithm")}</th>
                  <th className="px-4 py-3">{t("dsaHub.binaryTreesLesson.tables.note")}</th>
                  <th className="px-4 py-3 text-emerald-700">{t("practiceLab.flagship.learning.timeLabel")}</th>
                  <th className="px-4 py-3 text-violet-700">{t("practiceLab.flagship.learning.spaceLabel")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {GREEDY_LESSON.algorithms.patternRows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="px-4 py-3 font-medium text-[var(--text-primary)]">
                      {row.problem[lang]}
                    </td>
                    <td className="px-4 py-3 text-[var(--text-secondary)]">
                      <InlineCodeText text={row.rule[lang]} />
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-emerald-700">
                      {row.time}
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-violet-700">
                      {row.space}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-lg border border-blue-500/35 bg-blue-500/8 p-4 text-xs leading-relaxed text-[var(--text-primary)]">
          <div className="mb-1 font-semibold text-blue-900">
            {GREEDY_LESSON.complexity.heading[lang]}
          </div>
          <InlineCodeText text={GREEDY_LESSON.complexity.summaryNote[lang]} />
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-[var(--text-primary)]">
            {GREEDY_LESSON.algorithms.commonMistakesTitle[lang]}
          </h3>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {GREEDY_LESSON.algorithms.commonMistakes.map((m, idx) => (
              <div
                key={idx}
                className="space-y-1 rounded-lg border border-amber-500/30 bg-amber-500/6 p-4"
              >
                <div className="text-sm font-semibold text-amber-900">
                  <InlineCodeText text={m.title[lang]} />
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-primary)]">
                  <InlineCodeText text={m.fix[lang]} />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Python Code Snippets */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {GREEDY_LESSON.algorithms.snippets.map((snippet) => (
            <div
              key={snippet.id}
              className="min-w-0 space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4"
            >
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  <InlineCodeText text={snippet.title[lang]} />
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  <InlineCodeText text={snippet.caption[lang]} />
                </p>
              </div>
              <div className="theme-dark overflow-hidden rounded-md border border-[#252c37] bg-[#0d1015] text-zinc-100">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252c37] bg-[#141920] px-3 py-1.5 font-mono text-[11px] text-zinc-400">
                  <span>python</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleOpenInEditor(snippet.code)}
                      className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-emerald-200 transition hover:bg-emerald-500/25"
                    >
                      <Code2 className="h-3 w-3" />
                      <span>{t("dsaHub.heapsLesson.openInEditor")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(snippet.code, snippet.id)}
                      className="inline-flex items-center gap-1 rounded border border-[#252c37] bg-[#0d1015] px-2 py-0.5 text-zinc-300 transition hover:text-white"
                    >
                      {copiedId === snippet.id ? (
                        <Check className="h-3 w-3 text-emerald-400" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>
                        {copiedId === snippet.id
                          ? t("practiceLab.flagship.learning.copied")
                          : t("practiceLab.flagship.learning.copy")}
                      </span>
                    </button>
                  </div>
                </div>
                <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed">
                  <code>{snippet.code}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Progressive Hints ─────────────────────────────────────────── */}
      <section className="theme-dark rounded-lg text-zinc-100">
        <ProgressiveHintsPanel key={GREEDY_LESSON.slug} hints={GREEDY_LESSON.hints} />
      </section>

      {/* ── C. Progressive Code-Analysis Exercises ────────────────────── */}
      <section className="space-y-4 border-t border-[var(--border-hairline)] pt-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{t("dsaHub.bigOLesson.exercises.eyebrow")}</span>
          </div>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            {t("dsaHub.greedyLesson.exercisesTitle")}
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            {t("dsaHub.topoLesson.exercisesSubtitle")}
          </p>
        </div>

        <div className="space-y-4">
          {GREEDY_LESSON.exercises.map((ex) => {
            const shownCount = revealedSteps[ex.id] ?? 0;
            const totalSteps = ex.reasoningSteps[lang].length;
            const chosen = exerciseAnswers[ex.id];
            const isCorrect = chosen === ex.correctIndex;

            return (
              <div
                key={ex.id}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="min-w-0 space-y-2.5 lg:col-span-6">
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                      <InlineCodeText text={ex.title[lang]} />
                    </h3>
                    <div className="theme-dark overflow-x-auto rounded-md border border-[#252c37] bg-[#0d1015] p-3.5 font-mono text-xs leading-relaxed text-zinc-100">
                      <pre>
                        <code>{ex.code}</code>
                      </pre>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-3 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
                        {t("dsaHub.topoLesson.exercisesPickAnswer")}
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
                      <ol className="space-y-1.5 rounded-md border border-blue-500/25 bg-blue-500/8 p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                        {ex.reasoningSteps[lang].slice(0, shownCount).map((rs, idx) => (
                          <li key={idx}>
                            <InlineCodeText text={rs} />
                          </li>
                        ))}
                      </ol>
                    )}

                    <div className="flex flex-wrap gap-2">
                      {ex.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setExerciseAnswers((prev) => ({ ...prev, [ex.id]: idx }))
                          }
                          className={`rounded-md border px-3 py-1.5 font-mono text-xs transition ${
                            chosen === idx
                              ? idx === ex.correctIndex
                                ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-900"
                                : "border-rose-500/50 bg-rose-500/15 text-rose-900"
                              : "border-[var(--border-hairline)] bg-[var(--bg-sunken)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <InlineCodeText text={opt[lang]} />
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
                        <strong>
                          {isCorrect
                            ? t("dsaHub.linkedListsLesson.quizCorrect")
                            : t("dsaHub.linkedListsLesson.quizIncorrect")}
                        </strong>{" "}
                        <InlineCodeText text={ex.explanation[lang]} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Knowledge Check Quiz ──────────────────────────────────────── */}
      <section className="space-y-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
          <HelpCircle className="h-3.5 w-3.5" />
          <span>{t("dsaHub.linkedListsLesson.quizTitle")}</span>
        </div>

        <div className="space-y-4">
          {GREEDY_LESSON.quiz.map((q, qIdx) => {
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

      {/* ── Footer: Completion & Navigation ───────────────────────────── */}
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6">
        <button
          type="button"
          disabled={!lessonLoaded}
          onClick={() => toggleLessonCompleted(GREEDY_LESSON.slug)}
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
            href="/dsa/lessons/minimum-spanning-trees"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface-hover)]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span>{t("dsaHub.guidedPath.prevLesson")}</span>
          </Link>
          <Link
            href="/practice"
            className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:opacity-90"
          >
            <span>{t("dsaHub.guidedPath.practiceBtn")}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </footer>
    </div>
  );
}
