"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight, BookOpen, CheckCircle2, Code2, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { useI18n } from "@/lib/I18nProvider";
import { getDsaLesson } from "@/lib/dsa/lessons";
import { CODING_INTERVIEW_SETS } from "@/lib/interview/tracks";
import { getCatalogItemBySlug } from "@/lib/practice/catalog";
import type { PracticeProgressMap } from "@/lib/practice/types";

export default function CodingSetsPanel({
  practiceProgress,
}: {
  practiceProgress: PracticeProgressMap;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">
          {t("interviewLab.coding.title")}
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          {t("interviewLab.coding.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {CODING_INTERVIEW_SETS.map((set) => {
          const solvedInSet = set.slugs.filter(
            (s) => practiceProgress[s]?.solved
          ).length;

          return (
            <section
              key={set.id}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--text-primary)]">
                  <Code2 className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
                  <span>{t(`interviewLab.coding.sets.${set.id}`)}</span>
                </h3>
                {set.slugs.length > 0 && (
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {solvedInSet}/{set.slugs.length}
                  </span>
                )}
              </div>

              {set.slugs.length > 0 ? (
                <div className="space-y-2">
                  {set.slugs.map((slug) => {
                    const problem = getCatalogItemBySlug(slug);
                    if (!problem) return null;
                    const solved = Boolean(practiceProgress[slug]?.solved);
                    const guidedLesson = getDsaLesson(slug);
                    return (
                      <div
                        key={slug}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3.5 py-2.5 text-xs"
                      >
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <span className="font-medium text-[var(--text-primary)]">
                            #{problem.id} {problem.title[lang]}
                          </span>
                          <Badge tone={problem.difficulty}>
                            {t(`practiceLab.filters.difficulty.${problem.difficulty}`)}
                          </Badge>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {guidedLesson && (
                            <Link
                              href={`/dsa/lessons/${slug}`}
                              className="inline-flex items-center gap-1 rounded border border-blue-500/35 bg-blue-500/10 px-2 py-1 font-mono text-[11px] font-medium text-blue-700 transition hover:bg-blue-500/20 dark:text-blue-300"
                            >
                              <BookOpen className="h-3 w-3" />
                              <span>{t("dsaHub.guidedPath.guidedLessonLink")}</span>
                            </Link>
                          )}
                          <Link
                            href={`/practice/${slug}`}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-text)] hover:underline"
                          >
                            {solved ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                {t("interviewLab.coding.solved")}
                              </span>
                            ) : (
                              <>
                                <span>{t("interviewLab.coding.solve")}</span>
                                <ArrowRight className="h-3 w-3" />
                              </>
                            )}
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4 text-xs text-[var(--text-secondary)]">
                  <p>{t("interviewLab.coding.noPracticeYet")}</p>
                  {set.visualizerHref && (
                    <Link
                      href={set.visualizerHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      <span>{t("interviewLab.coding.visualizerLink")}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
