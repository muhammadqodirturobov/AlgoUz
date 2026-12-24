"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import { getCatalogItemBySlug } from "@/lib/practice/catalog";
import type { ProblemStudyGuide } from "@/lib/practice/studyGuides/types";
import type { LocalizedText } from "@/lib/practice/types";
import ProgressiveHintsPanel from "@/components/practice/ProgressiveHintsPanel";

interface ProblemStudyGuideViewProps {
  guide: ProblemStudyGuide;
  hints: LocalizedText[];
  revealedHintsCount?: number;
  onRevealHintsChange?: (next: number) => void;
  onLoadCode?: (code: string) => void;
}

export default function ProblemStudyGuideView({
  guide,
  hints,
  revealedHintsCount,
  onRevealHintsChange,
  onLoadCode,
}: ProblemStudyGuideViewProps) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const [activeApproach, setActiveApproach] = useState<"brute" | "optimal">(
    "optimal"
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const selected = activeApproach === "brute" ? guide.bruteForce : guide.optimal;

  const handleCopy = async (code: string, key: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="space-y-5">
      {/* Intuition */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
          <BookOpen className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
          <span>{t("practiceLab.flagship.learning.intuitionTitle")}</span>
        </div>
        <p className="text-sm leading-relaxed text-zinc-200">
          <InlineCodeText text={guide.intuition[lang]} />
        </p>
      </section>

      {/* Single-source progressive hints */}
      {hints.length > 0 && (
        <ProgressiveHintsPanel
          key={guide.slug}
          hints={hints}
          revealedCount={revealedHintsCount}
          onRevealCountChange={onRevealHintsChange}
        />
      )}

      {/* Brute-force vs Optimal */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
            <Zap className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>{t("practiceLab.flagship.learning.approachesTitle")}</span>
          </div>

          <div className="inline-flex rounded-md border border-[#252c37] bg-[#090c10] p-1 text-xs">
            <button
              type="button"
              onClick={() => setActiveApproach("brute")}
              className={`rounded-lg px-3 py-1.5 font-medium transition ${
                activeApproach === "brute"
                  ? "bg-[#242933] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t("practiceLab.flagship.learning.bruteTab")}
            </button>
            <button
              type="button"
              onClick={() => setActiveApproach("optimal")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium transition ${
                activeApproach === "optimal"
                  ? "bg-[#10b981]/20 text-emerald-300"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {t("practiceLab.flagship.learning.optimalTab")}
            </button>
          </div>
        </div>

        <h3 className="text-sm font-semibold text-white">
          <InlineCodeText text={selected.title[lang]} />
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
          <InlineCodeText text={selected.summary[lang]} />
        </p>

        <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
          <span className="rounded border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-200">
            {t("practiceLab.flagship.learning.timeLabel")}:{" "}
            {selected.timeComplexity}
          </span>
          <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-violet-200">
            {t("practiceLab.flagship.learning.spaceLabel")}:{" "}
            {selected.spaceComplexity}
          </span>
        </div>

        <p className="mt-2.5 text-xs text-zinc-400">
          <InlineCodeText text={selected.complexityNote[lang]} />
        </p>

        <div className="mt-4 overflow-hidden rounded-md border border-[#252c37] bg-[#090c10]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252c37] px-3 py-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-mono text-zinc-400">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Python 3
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {onLoadCode && (
                <button
                  type="button"
                  onClick={() => onLoadCode(selected.code)}
                  className="rounded border border-[#10b981]/35 bg-[#10b981]/10 px-2.5 py-1 font-mono text-emerald-300 transition hover:bg-[#10b981]/20"
                >
                  {t("practiceLab.flagship.loadIntoEditor")}
                </button>
              )}
              <button
                type="button"
                onClick={() => handleCopy(selected.code, `${guide.slug}-${activeApproach}`)}
                className="inline-flex items-center gap-1 rounded border border-[#252c37] px-2 py-1 font-mono text-zinc-300 transition hover:border-zinc-500"
              >
                {copiedKey === `${guide.slug}-${activeApproach}` ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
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
          </div>
          <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
            <code>{selected.code}</code>
          </pre>
        </div>
      </section>

      {/* Edge Cases */}
      {guide.edgeCases.length > 0 && (
        <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
          <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-300">
            <ShieldCheck className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{t("practiceLab.flagship.learning.edgeCasesTitle")}</span>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-zinc-300">
            {guide.edgeCases.map((ec, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>
                  <InlineCodeText text={ec[lang]} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Common Mistakes */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
          <AlertTriangle className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>{t("practiceLab.flagship.learning.mistakesTitle")}</span>
        </div>
        <ul className="space-y-2 text-xs leading-relaxed text-zinc-300">
          {guide.commonMistakes.map((m, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
              <span>
                <InlineCodeText text={m[lang]} />
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Related Problems */}
      {guide.relatedSlugs.length > 0 && (
        <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
          <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
            {t("practiceLab.flagship.learning.relatedTitle")}
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {guide.relatedSlugs.map((slug) => {
              const rel = getCatalogItemBySlug(slug);
              if (!rel) return null;
              return (
                <Link
                  key={slug}
                  href={`/practice/${rel.slug}`}
                  className="group flex items-center justify-between rounded-md border border-[#252c37] bg-[#090c10] px-3.5 py-2.5 transition hover:border-[#10b981]/40 hover:bg-[#141920]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-zinc-200 group-hover:text-emerald-300">
                      #{rel.id} {rel.title[lang]}
                    </div>
                    <div className="font-mono text-[11px] text-zinc-500">
                      {t(`practiceLab.filters.difficulty.${rel.difficulty}`)} •{" "}
                      {t(`practiceLab.filters.category.${rel.category}`)}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:text-[#10b981]" />
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
