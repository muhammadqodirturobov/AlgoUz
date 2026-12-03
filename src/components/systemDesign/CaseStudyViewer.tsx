"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  Cpu,
  LayoutGrid,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import ArchitectureDiagramSvg from "@/components/systemDesign/ArchitectureDiagramSvg";
import { SYSTEM_DESIGN_CASE_STUDIES } from "@/lib/systemDesign/caseStudies";
import { IMPLEMENTED_CASE_STUDY_IDS } from "@/lib/systemDesign/curriculum";

export default function CaseStudyViewer({
  caseStudyId,
  onSelectCaseStudy,
  completedCaseStudies,
  onToggleCompleted,
  onBackToRoadmap,
  onOpenBuilder,
}: {
  caseStudyId: string;
  onSelectCaseStudy: (id: string) => void;
  completedCaseStudies: string[];
  onToggleCompleted: (id: string) => void;
  onBackToRoadmap: () => void;
  onOpenBuilder: (preset: "basic" | "cached" | "scaled") => void;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const cs =
    SYSTEM_DESIGN_CASE_STUDIES[caseStudyId] ??
    SYSTEM_DESIGN_CASE_STUDIES["url-shortener"];
  const isCompleted = completedCaseStudies.includes(cs.id);
  const currentIdx = IMPLEMENTED_CASE_STUDY_IDS.indexOf(
    cs.id as (typeof IMPLEMENTED_CASE_STUDY_IDS)[number]
  );
  const prevId =
    currentIdx > 0 ? IMPLEMENTED_CASE_STUDY_IDS[currentIdx - 1] : null;
  const nextId =
    currentIdx >= 0 && currentIdx < IMPLEMENTED_CASE_STUDY_IDS.length - 1
      ? IMPLEMENTED_CASE_STUDY_IDS[currentIdx + 1]
      : null;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Sidebar */}
      <aside className="space-y-2 lg:col-span-3">
        <button
          type="button"
          onClick={onBackToRoadmap}
          className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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

      {/* Main Case Study Content */}
      <div className="space-y-6 lg:col-span-9">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">{cs.title[lang]}</h2>
            <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{cs.summary[lang]}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleCompleted(cs.id)}
            className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 font-mono text-xs font-semibold transition ${
              isCompleted
                ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700"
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

        {/* Requirements */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              {t("systemDesignLab.caseStudy.functional")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
              {cs.functionalReqs[lang].map((r, i) => (
                <li key={i}>
                  <InlineCodeText text={r} />
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-sky-700">
              {t("systemDesignLab.caseStudy.nonFunctional")}
            </h3>
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
              {cs.nonFunctionalReqs[lang].map((r, i) => (
                <li key={i}>
                  <InlineCodeText text={r} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Educational Scale Assumptions */}
        <section className="rounded-lg border border-amber-500/20 bg-[var(--bg-surface)] p-5">
          <h3 className="mb-1 font-mono text-xs font-semibold uppercase tracking-wider text-amber-700">
            {t("systemDesignLab.caseStudy.scaleAssumptions")}
          </h3>
          <p className="mb-3 text-xs text-amber-800/80">
            {cs.scaleAssumptions.note[lang]}
          </p>
          <ul className="space-y-1 font-mono text-xs text-[var(--text-primary)]">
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
          <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t("systemDesignLab.caseStudy.database")}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <InlineCodeText text={cs.databaseChoices[lang]} />
            </p>
          </section>

          <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t("systemDesignLab.caseStudy.bottlenecks")}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <InlineCodeText text={cs.bottlenecksAndTradeoffs[lang]} />
            </p>
          </section>
        </div>

        <section className="space-y-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div>
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t("systemDesignLab.caseStudy.improvements")}
            </h3>
            <ul className="list-disc space-y-1 pl-5 text-sm text-[var(--text-secondary)]">
              {cs.improvements[lang].map((imp, i) => (
                <li key={i}>
                  <InlineCodeText text={imp} />
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-[var(--border-hairline)] pt-3.5">
            <button
              type="button"
              onClick={() => onOpenBuilder("scaled")}
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-500/40 bg-blue-500/10 px-3.5 py-2 font-mono text-xs font-medium text-blue-700 transition hover:bg-blue-500/20 dark:text-blue-300"
            >
              <Cpu className="h-3.5 w-3.5" />
              <span>{t("systemDesignLab.lesson.openInBuilder")}</span>
            </button>
          </div>
        </section>

        {/* Guided Design Decisions */}
        <section className="space-y-4 rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] p-6">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            <Compass className="h-4 w-4" />
            <span>{t("systemDesignLab.caseStudy.decisionsTitle")}</span>
          </div>

          {cs.decisionQuestions.map((q) => {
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

        {/* Bottom Case Study Navigation */}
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
                  onSelectCaseStudy(prevId);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-hover)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{SYSTEM_DESIGN_CASE_STUDIES[prevId]?.title[lang]}</span>
              </button>
            )}
            {nextId && (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  onSelectCaseStudy(nextId);
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 text-xs font-semibold text-[var(--accent-text)] transition hover:opacity-90"
              >
                <span>{SYSTEM_DESIGN_CASE_STUDIES[nextId]?.title[lang]}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
