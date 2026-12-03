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
  Lightbulb,
  Sparkles,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import ConceptIllustration from "@/components/practice/ConceptIllustration";
import type { ProblemLearningGuide as ProblemLearningGuideData } from "@/lib/practice/guides";
import { getProblemBySlug } from "@/lib/practice/problems";

interface ProblemLearningGuideProps {
  guide: ProblemLearningGuideData;
  onLoadCode?: (code: string) => void;
  hideIllustration?: boolean;
}

export default function ProblemLearningGuide({
  guide,
  onLoadCode,
  hideIllustration = false,
}: ProblemLearningGuideProps) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [revealedHints, setRevealedHints] = useState(0);
  const [activeApproach, setActiveApproach] = useState<"brute" | "optimal">(
    "optimal"
  );
  const [copiedApproach, setCopiedApproach] = useState<string | null>(null);

  const selectedApproach =
    activeApproach === "brute" ? guide.bruteForce : guide.optimal;

  const handleCopy = async (code: string, key: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedApproach(key);
      window.setTimeout(() => setCopiedApproach(null), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="space-y-5">
      {/* Intuition & Core Idea */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-2.5 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
          <BookOpen className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
          <span>{t("practiceLab.flagship.learning.intuitionTitle")}</span>
        </div>
        <p className="text-sm leading-relaxed text-zinc-200">
          <InlineCodeText text={guide.intuition[lang]} />
        </p>
        {!hideIllustration && (
          <div className="mt-4">
            <ConceptIllustration slug={guide.slug} />
          </div>
        )}
      </section>

      {/* Progressive Hints */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-300">
            <Lightbulb className="h-4 w-4 text-amber-400" aria-hidden="true" />
            <span>{t("practiceLab.flagship.learning.hintsTitle")}</span>
          </div>
          <span className="font-mono text-xs text-zinc-400">
            {revealedHints}/{guide.hints.length}
          </span>
        </div>

        <div className="space-y-2.5">
          {guide.hints.slice(0, revealedHints).map((hint, idx) => (
            <div
              key={idx}
              className="rounded-md border border-amber-500/25 bg-amber-500/5 p-3.5 text-sm leading-relaxed text-zinc-200"
            >
              <span className="mr-2 font-mono text-xs font-bold text-amber-300">
                #{idx + 1}
              </span>
              <InlineCodeText text={hint[lang]} />
            </div>
          ))}
        </div>

        {revealedHints < guide.hints.length ? (
          <button
            type="button"
            onClick={() =>
              setRevealedHints((prev) => Math.min(prev + 1, guide.hints.length))
            }
            className="mt-3 inline-flex items-center gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            <span>
              {t("practiceLab.flagship.learning.revealNextHint", {
                next: revealedHints + 1,
                total: guide.hints.length,
              })}
            </span>
          </button>
        ) : (
          <p className="mt-3 text-xs text-zinc-500">
            {t("practiceLab.flagship.learning.allHintsRevealed")}
          </p>
        )}
      </section>

      {/* Brute-force vs Optimal Approach */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300">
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
                  ? "bg-[#10b981] text-white"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              <span>{t("practiceLab.flagship.learning.optimalTab")}</span>
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base font-semibold text-white">
              {selectedApproach.title[lang]}
            </h3>
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              <span className="rounded-lg border border-[#10b981]/30 bg-[#10b981]/10 px-2.5 py-1 text-emerald-200">
                {t("practiceLab.flagship.learning.timeLabel")}: {selectedApproach.timeComplexity}
              </span>
              <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-violet-200">
                {t("practiceLab.flagship.learning.spaceLabel")}: {selectedApproach.spaceComplexity}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-zinc-300">
            <InlineCodeText text={selectedApproach.summary[lang]} />
          </p>

          <p className="rounded-md border border-[#252c37] bg-[#090c10] px-3.5 py-2.5 text-xs text-zinc-400">
            {selectedApproach.complexityNote[lang]}
          </p>

          <div className="overflow-hidden rounded-md border border-[#252c37] bg-[#090c10]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252c37] px-3.5 py-2">
              <span className="font-mono text-[11px] text-zinc-400">
                Python 3
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(selectedApproach.code, activeApproach)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#252c37] bg-[#141920] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:bg-[#242933]"
                >
                  {copiedApproach === activeApproach ? (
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
                {onLoadCode && (
                  <button
                    type="button"
                    onClick={() => onLoadCode(selectedApproach.code)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#10b981]/40 bg-[#10b981]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-200 transition hover:bg-[#059669]/25"
                  >
                    <Code2 className="h-3 w-3" />
                    <span>{t("practiceLab.flagship.loadIntoEditor")}</span>
                  </button>
                )}
              </div>
            </div>
            <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-zinc-200">
              <code>{selectedApproach.code}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Common Mistakes */}
      <section className="rounded-lg border border-[#252c37] bg-[#141920] p-5">
        <div className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-300">
          <AlertTriangle
            className="h-4 w-4 text-rose-400"
            aria-hidden="true"
          />
          <span>{t("practiceLab.flagship.learning.mistakesTitle")}</span>
        </div>
        <ul className="space-y-2.5">
          {guide.commonMistakes.map((mistake, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 rounded-md border border-[#252c37] bg-[#090c10] p-3 text-sm leading-relaxed text-zinc-300"
            >
              <span className="mt-0.5 font-mono text-xs font-bold text-rose-400">
                !
              </span>
              <span>
                <InlineCodeText text={mistake[lang]} />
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
              const rel = getProblemBySlug(slug);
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
