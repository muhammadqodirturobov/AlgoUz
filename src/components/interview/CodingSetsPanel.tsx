"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight, CheckCircle2, Code2, Terminal } from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { CODING_INTERVIEW_SETS } from "@/lib/interview/tracks";
import { getProblemBySlug } from "@/lib/practice/problems";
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
        <h2 className="text-xl font-bold text-white">
          {t("interviewLab.coding.title")}
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          {t("interviewLab.coding.subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {CODING_INTERVIEW_SETS.map((set) => (
          <section
            key={set.id}
            className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
          >
            <h3 className="mb-3 flex items-center gap-2 text-base font-semibold text-white">
              <Code2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>{t(`interviewLab.coding.sets.${set.id}`)}</span>
            </h3>

            {set.slugs.length > 0 ? (
              <div className="space-y-2">
                {set.slugs.map((slug) => {
                  const problem = getProblemBySlug(slug);
                  if (!problem) return null;
                  const solved = Boolean(practiceProgress[slug]?.solved);
                  return (
                    <Link
                      key={slug}
                      href={`/practice/${slug}`}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs transition hover:border-blue-500/40"
                    >
                      <span className="font-medium text-slate-200">
                        #{problem.id} {problem.title[lang]}
                      </span>
                      {solved ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {t("interviewLab.coding.solved")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-blue-400">
                          <span>{t("interviewLab.coding.solve")}</span>
                          <ArrowRight className="h-3 w-3" />
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-xs text-slate-400">
                <p>{t("interviewLab.coding.noPracticeYet")}</p>
                {set.visualizerHref && (
                  <Link
                    href={set.visualizerHref}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-blue-400 hover:text-blue-300"
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    <span>{t("interviewLab.coding.visualizerLink")}</span>
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
