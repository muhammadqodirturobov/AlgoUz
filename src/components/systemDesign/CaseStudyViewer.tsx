"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowLeft, CheckCircle2, Compass } from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import ArchitectureDiagramSvg from "@/components/systemDesign/ArchitectureDiagramSvg";
import { SYSTEM_DESIGN_CASE_STUDIES } from "@/lib/systemDesign/caseStudies";
import { IMPLEMENTED_CASE_STUDY_IDS } from "@/lib/systemDesign/curriculum";

export default function CaseStudyViewer({
  caseStudyId,
  onSelectCaseStudy,
  completedCaseStudies,
  onToggleCompleted,
  onBackToRoadmap,
}: {
  caseStudyId: string;
  onSelectCaseStudy: (id: string) => void;
  completedCaseStudies: string[];
  onToggleCompleted: (id: string) => void;
  onBackToRoadmap: () => void;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const cs =
    SYSTEM_DESIGN_CASE_STUDIES[caseStudyId] ??
    SYSTEM_DESIGN_CASE_STUDIES["url-shortener"];
  const isCompleted = completedCaseStudies.includes(cs.id);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Sidebar */}
      <aside className="space-y-2 lg:col-span-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{t("systemDesignLab.actions.backToRoadmap")}</span>
        </button>

        {IMPLEMENTED_CASE_STUDY_IDS.map((id, idx) => {
          const item = SYSTEM_DESIGN_CASE_STUDIES[id];
          const active = item.id === cs.id;
          const done = completedCaseStudies.includes(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setAnswers({});
                onSelectCaseStudy(id);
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

      {/* Main Case Study Content */}
      <div className="space-y-6 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
          <div>
            <h2 className="text-2xl font-bold text-white">{cs.title[lang]}</h2>
            <p className="mt-1.5 text-sm text-slate-300">{cs.summary[lang]}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompleted(cs.id)}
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

        {/* Requirements */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
              {t("systemDesignLab.caseStudy.functional")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {cs.functionalReqs[lang].map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-300">
              {t("systemDesignLab.caseStudy.nonFunctional")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-300">
              {cs.nonFunctionalReqs[lang].map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </section>
        </div>

        {/* Educational Scale Assumptions */}
        <section className="rounded-2xl border border-amber-500/20 bg-slate-900/50 p-5">
          <h3 className="mb-1 font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
            {t("systemDesignLab.caseStudy.scaleAssumptions")}
          </h3>
          <p className="mb-3 text-xs text-amber-200/80">
            {cs.scaleAssumptions.note[lang]}
          </p>
          <ul className="space-y-1 font-mono text-xs text-slate-200">
            {cs.scaleAssumptions.metrics.map((m, i) => (
              <li key={i}>• {m}</li>
            ))}
          </ul>
        </section>

        {/* High-level Architecture Diagram */}
        <ArchitectureDiagramSvg
          nodes={cs.diagram.nodes}
          edges={cs.diagram.edges}
          lang={lang}
          title={`${t("systemDesignLab.caseStudy.architecture")}: ${cs.diagram.title[lang]}`}
        />

        {/* Database & Trade-offs */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              {t("systemDesignLab.caseStudy.database")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {cs.databaseChoices[lang]}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              {t("systemDesignLab.caseStudy.bottlenecks")}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {cs.bottlenecksAndTradeoffs[lang]}
            </p>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
            {t("systemDesignLab.caseStudy.improvements")}
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-sm text-slate-300">
            {cs.improvements[lang].map((imp, i) => (
              <li key={i}>{imp}</li>
            ))}
          </ul>
        </section>

        {/* Guided Design Decisions */}
        <section className="space-y-4 rounded-2xl border border-blue-500/30 bg-slate-900/60 p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-300">
            <Compass className="h-4 w-4" />
            <span>{t("systemDesignLab.caseStudy.decisionsTitle")}</span>
          </div>

          {cs.decisionQuestions.map((q) => {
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
