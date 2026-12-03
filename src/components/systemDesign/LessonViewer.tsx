"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, CheckCircle2, HelpCircle } from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import ArchitectureDiagramSvg from "@/components/systemDesign/ArchitectureDiagramSvg";
import { SYSTEM_DESIGN_LESSONS } from "@/lib/systemDesign/lessons";
import { IMPLEMENTED_LESSON_IDS } from "@/lib/systemDesign/curriculum";

export default function LessonViewer({
  lessonId,
  onSelectLesson,
  completedLessons,
  onToggleCompleted,
  onBackToRoadmap,
}: {
  lessonId: string;
  onSelectLesson: (id: string) => void;
  completedLessons: string[];
  onToggleCompleted: (id: string) => void;
  onBackToRoadmap: () => void;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const lesson =
    SYSTEM_DESIGN_LESSONS[lessonId] ??
    SYSTEM_DESIGN_LESSONS["what-is-system-design"];
  const isCompleted = completedLessons.includes(lesson.id);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Sidebar Lesson Selector */}
      <aside className="space-y-2 lg:col-span-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-white"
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
              className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                active
                  ? "border-blue-500/50 bg-blue-600/15 font-semibold text-white"
                  : "border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700"
              }`}
            >
              <span>
                {idx + 1}. {item.title[lang]}
              </span>
              {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
            </button>
          );
        })}
      </aside>

      {/* Main Lesson Content */}
      <div className="space-y-6 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <h2 className="text-2xl font-bold text-white">{lesson.title[lang]}</h2>
          <button
            type="button"
            onClick={() => onToggleCompleted(lesson.id)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition ${
              isCompleted
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                : "border-blue-500/40 bg-blue-600 text-white hover:bg-blue-500"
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

        {/* Learning Objectives */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
            {t("systemDesignLab.lesson.objectives")}
          </h3>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
            {lesson.objectives[lang].map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </section>

        {/* Conceptual Sections */}
        {lesson.sections.map((sec, idx) => (
          <section
            key={idx}
            className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6"
          >
            <h3 className="mb-2 text-lg font-semibold text-white">
              {sec.heading[lang]}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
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
        <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6">
          <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
            {t("systemDesignLab.lesson.technicalExample")} —{" "}
            {lesson.technicalExample.title[lang]}
          </h3>
          <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-200">
            {lesson.technicalExample.codeOrFormula}
          </pre>
          <p className="mt-3 text-sm text-slate-300">
            {lesson.technicalExample.explanation[lang]}
          </p>
        </section>

        {/* Pros & Cons + Real-world */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-emerald-500/20 bg-slate-900/40 p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {t("systemDesignLab.lesson.advantages")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {lesson.prosAndCons.pros[lang].map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-amber-500/20 bg-slate-900/40 p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
              {t("systemDesignLab.lesson.disadvantages")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {lesson.prosAndCons.cons[lang].map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
            {t("systemDesignLab.lesson.realWorld")}
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">
            {lesson.realWorldUses[lang].map((u, i) => (
              <li key={i}>{u}</li>
            ))}
          </ul>
        </section>

        {/* Knowledge Check Quiz */}
        <section className="space-y-4 rounded-2xl border border-blue-500/30 bg-slate-900/60 p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
            <HelpCircle className="h-4 w-4" />
            <span>{t("systemDesignLab.lesson.quizTitle")}</span>
          </div>

          {lesson.quiz.map((q) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="space-y-2.5 rounded-xl border border-slate-800 bg-slate-950/70 p-4"
              >
                <p className="text-sm font-medium text-white">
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
                            ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-200"
                            : "border-rose-500/50 bg-rose-500/15 text-rose-200"
                          : "border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                      }`}
                    >
                      {opt[lang]}
                    </button>
                  ))}
                </div>
                {chosen !== undefined && (
                  <p
                    className={`text-xs ${
                      isCorrect ? "text-emerald-300" : "text-amber-300"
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
      </div>
    </div>
  );
}
