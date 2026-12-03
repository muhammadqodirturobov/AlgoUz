"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  HelpCircle,
  Layers,
  LayoutGrid,
  Target,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import ArchitectureDiagramSvg from "@/components/systemDesign/ArchitectureDiagramSvg";
import { SYSTEM_DESIGN_LESSONS } from "@/lib/systemDesign/lessons";
import { SYSTEM_DESIGN_CASE_STUDIES } from "@/lib/systemDesign/caseStudies";
import { IMPLEMENTED_LESSON_IDS } from "@/lib/systemDesign/curriculum";

export default function LessonViewer({
  lessonId,
  onSelectLesson,
  completedLessons,
  onToggleCompleted,
  onBackToRoadmap,
  onOpenCaseStudy,
  onOpenBuilder,
}: {
  lessonId: string;
  onSelectLesson: (id: string) => void;
  completedLessons: string[];
  onToggleCompleted: (id: string) => void;
  onBackToRoadmap: () => void;
  onOpenCaseStudy: (id: string) => void;
  onOpenBuilder: (preset: "basic" | "cached" | "scaled") => void;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const lesson =
    SYSTEM_DESIGN_LESSONS[lessonId] ??
    SYSTEM_DESIGN_LESSONS["what-is-system-design"];
  const isCompleted = completedLessons.includes(lesson.id);
  const currentIdx = IMPLEMENTED_LESSON_IDS.indexOf(
    lesson.id as (typeof IMPLEMENTED_LESSON_IDS)[number]
  );
  const prevId = currentIdx > 0 ? IMPLEMENTED_LESSON_IDS[currentIdx - 1] : null;
  const nextId =
    currentIdx >= 0 && currentIdx < IMPLEMENTED_LESSON_IDS.length - 1
      ? IMPLEMENTED_LESSON_IDS[currentIdx + 1]
      : null;
  const relatedCaseStudy = SYSTEM_DESIGN_CASE_STUDIES[lesson.relatedCaseStudyId];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Sidebar Lesson Selector */}
      <aside className="space-y-2 lg:col-span-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t("systemDesignLab.actions.backToRoadmap")}</span>
        </button>

        {IMPLEMENTED_LESSON_IDS.map((id, idx) => {
          const item = SYSTEM_DESIGN_LESSONS[id];
          const active = item.id === lesson.id;
          const done = completedLessons.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setAnswers({});
                onSelectLesson(id);
              }}
              className={`flex w-full items-center justify-between gap-2 rounded-md border px-3.5 py-2.5 text-left text-xs transition ${
                active
                  ? "border-[var(--accent-border)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hairline)]"
              }`}
            >
              <span>
                {idx + 1}. {item.title[lang]}
              </span>
              {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
            </button>
          );
        })}
      </aside>

      {/* Main Lesson Content */}
      <div className="space-y-6 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-blue-500/35 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-blue-700 dark:text-blue-300">
                {t("systemDesignLab.lesson.lessonCounter", {
                  order: lesson.order,
                  total: IMPLEMENTED_LESSON_IDS.length,
                })}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/12 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {t("systemDesignLab.status.completed")}
                </span>
              )}
            </div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">{lesson.title[lang]}</h2>
          </div>
          <button
            type="button"
            onClick={() => onToggleCompleted(lesson.id)}
            className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 font-mono text-xs font-semibold transition ${
              isCompleted
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "border-[var(--accent-border)] bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {isCompleted
                ? t("systemDesignLab.actions.completedBtn")
                : t("systemDesignLab.actions.markCompleted")}
            </span>
          </button>
        </div>

        {/* Learning Objectives, Why It Matters & Prerequisites */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          <section className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:col-span-8">
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                <Target className="h-3.5 w-3.5" />
                <span>{t("systemDesignLab.lesson.objectives")}</span>
              </h3>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
                {lesson.objectives[lang].map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <div className="mb-1 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                <Compass className="h-3.5 w-3.5" />
                <span>{t("systemDesignLab.lesson.whyItMatters")}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                {lesson.whyItMatters[lang]}
              </p>
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:col-span-4">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-300">
              {t("systemDesignLab.lesson.prerequisites")}
            </h3>
            {lesson.prerequisites.length === 0 ? (
              <p className="text-xs text-[var(--text-secondary)]">
                {t("systemDesignLab.lesson.noPrerequisites")}
              </p>
            ) : (
              <div className="flex flex-col gap-2">
                {lesson.prerequisites.map((preId) => {
                  const preLesson = SYSTEM_DESIGN_LESSONS[preId];
                  if (!preLesson) return null;
                  return (
                    <button
                      key={preId}
                      type="button"
                      onClick={() => {
                        setAnswers({});
                        onSelectLesson(preId);
                      }}
                      className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-2 text-left font-mono text-xs text-[var(--text-primary)] transition hover:border-blue-500/50"
                    >
                      {preLesson.order}. {preLesson.title[lang]}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Conceptual Sections */}
        {lesson.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6"
          >
            <h3 className="mb-2 text-lg font-semibold text-[var(--text-primary)]">
              {sec.heading[lang]}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {sec.body[lang]}
            </p>
          </section>
        ))}

        {/* Diagram */}
        <ArchitectureDiagramSvg
          nodes={lesson.diagram.nodes}
          edges={lesson.diagram.edges}
          lang={lang}
          title={`${t("systemDesignLab.lesson.diagram")}: ${lesson.diagram.title[lang]}`}
        />

        {/* Technical Example */}
        <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-700">
            {t("systemDesignLab.lesson.technicalExample")} —{" "}
            {lesson.technicalExample.title[lang]}
          </h3>
          <pre className="overflow-x-auto rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 font-mono text-xs text-[var(--text-primary)]">
            {lesson.technicalExample.codeOrFormula}
          </pre>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            {lesson.technicalExample.explanation[lang]}
          </p>
        </section>

        {/* Pros & Cons + Real-world */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-lg border border-emerald-500/20 bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {t("systemDesignLab.lesson.advantages")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
              {lesson.prosAndCons.pros[lang].map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-lg border border-amber-500/20 bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-700">
              {t("systemDesignLab.lesson.disadvantages")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
              {lesson.prosAndCons.cons[lang].map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="space-y-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t("systemDesignLab.lesson.realWorld")}
            </h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
              {lesson.realWorldUses[lang].map((u, i) => (
                <li key={i}>{u}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
            {relatedCaseStudy && (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(relatedCaseStudy.id)}
                className="inline-flex items-center gap-1.5 rounded-md border border-teal-500/40 bg-teal-500/12 px-3.5 py-2 font-mono text-xs font-medium text-teal-800 transition hover:bg-teal-500/20 dark:text-teal-200"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {t("systemDesignLab.lesson.relatedCaseStudy")}:{" "}
                  {relatedCaseStudy.title[lang]}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenBuilder(lesson.builderPreset)}
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 font-mono text-xs font-medium text-blue-700 transition hover:bg-blue-500/20 dark:text-blue-300"
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>{t("systemDesignLab.lesson.openInBuilder")}</span>
            </button>
          </div>
        </section>

        {/* Knowledge Check Quiz */}
        <section className="space-y-4 rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            <HelpCircle className="h-4 w-4" />
            <span>{t("systemDesignLab.lesson.quizTitle")}</span>
          </div>

          {lesson.quiz.map((q) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="space-y-2.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4"
              >
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {q.prompt[lang]}
                </p>
                <div className="space-y-1.5">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                      }
                      className={`block w-full rounded-lg border px-3 py-2 text-left text-xs transition ${
                        chosen === idx
                          ? idx === q.correctIndex
                            ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-800"
                            : "border-rose-500/50 bg-rose-500/15 text-rose-800"
                          : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-hairline)]"
                      }`}
                    >
                      {opt[lang]}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && (
                  <p
                    className={`text-xs ${
                      isCorrect ? "text-emerald-700" : "text-amber-700"
                    }`}
                  >
                    <strong>
                      {isCorrect
                        ? t("systemDesignLab.lesson.correct")
                        : t("systemDesignLab.lesson.incorrect")}
                    </strong>{" "}
                    {q.explanation[lang]}
                  </p>
                )}
              </div>
            );
          })}
        </section>

        {/* Bottom Course & Lesson Navigation */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-5">
          <button
            type="button"
            onClick={onBackToRoadmap}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 font-mono text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{t("systemDesignLab.actions.backToRoadmap")}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {prevId && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  onSelectLesson(prevId);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>
                  {t("systemDesignLab.actions.prevLesson")}:{" "}
                  {SYSTEM_DESIGN_LESSONS[prevId]?.title[lang]}
                </span>
              </button>
            )}
            {nextId && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  onSelectLesson(nextId);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition hover:opacity-90"
              >
                <span>
                  {t("systemDesignLab.actions.nextLesson")}:{" "}
                  {SYSTEM_DESIGN_LESSONS[nextId]?.title[lang]}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
