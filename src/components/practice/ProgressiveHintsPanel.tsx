"use client";

import { useState } from "react";
import { Lightbulb } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useI18n } from "@/lib/I18nProvider";
import type { LocalizedText } from "@/lib/practice/types";
import { InlineCodeText } from "@/components/ui/primitives";

interface ProgressiveHintsPanelProps {
  hints: LocalizedText[];
  revealedCount?: number;
  onRevealCountChange?: (next: number) => void;
}

export default function ProgressiveHintsPanel({
  hints,
  revealedCount: controlledCount,
  onRevealCountChange,
}: ProgressiveHintsPanelProps) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const [internalCount, setInternalCount] = useState(0);

  if (!hints || hints.length === 0) return null;

  const isControlled = typeof controlledCount === "number";
  const revealedCount = Math.min(
    isControlled ? controlledCount : internalCount,
    hints.length
  );

  const handleRevealNext = () => {
    const next = Math.min(revealedCount + 1, hints.length);
    if (!isControlled) {
      setInternalCount(next);
    }
    onRevealCountChange?.(next);
  };

  return (
    <section
      aria-label={t("practiceLab.flagship.learning.hintsTitle")}
      className="rounded-lg border border-[#252c37] bg-[#141920] p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
          <Lightbulb className="h-4 w-4 text-amber-400" aria-hidden="true" />
          <span>{t("practiceLab.flagship.learning.hintsTitle")}</span>
        </div>
        <span className="font-mono text-xs text-zinc-400">
          {revealedCount}/{hints.length}
        </span>
      </div>

      {revealedCount > 0 && (
        <div className="space-y-2.5">
          {hints.slice(0, revealedCount).map((hint, idx) => (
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
      )}

      {revealedCount < hints.length ? (
        <button
          type="button"
          onClick={handleRevealNext}
          className={`${
            revealedCount > 0 ? "mt-3" : ""
          } inline-flex min-h-[36px] items-center gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/20`}
        >
          <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {t("practiceLab.flagship.learning.revealNextHint", {
              next: revealedCount + 1,
              total: hints.length,
            })}
          </span>
        </button>
      ) : (
        <p className="mt-3 text-xs text-zinc-500">
          {t("practiceLab.flagship.learning.allHintsRevealed")}
        </p>
      )}
    </section>
  );
}
