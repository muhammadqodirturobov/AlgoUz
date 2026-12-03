"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Search,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import { INTERVIEW_QUESTIONS } from "@/lib/interview/questions";
import {
  INTERVIEW_TRACKS,
  type InterviewDifficulty,
  type InterviewTrackId,
} from "@/lib/interview/tracks";

const DIFFICULTY_STYLES: Record<InterviewDifficulty, string> = {
  easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-700",
  hard: "border-rose-500/30 bg-rose-500/10 text-rose-700",
};

export default function QuestionBankPanel({
  selectedTrack,
  onSelectTrack,
  reviewedIds,
  onToggleReviewed,
}: {
  selectedTrack: InterviewTrackId | "all";
  onSelectTrack: (track: InterviewTrackId | "all") => void;
  reviewedIds: string[];
  onToggleReviewed: (id: string) => void;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<InterviewDifficulty | "all">(
    "all"
  );
  const [reviewFilter, setReviewFilter] = useState<
    "all" | "unreviewed" | "reviewed"
  >("all");
  const [expandedId, setExpandedId] = useState<string | null>(
    INTERVIEW_QUESTIONS[0]?.id ?? null
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTERVIEW_QUESTIONS.filter((item) => {
      if (selectedTrack !== "all" && item.track !== selectedTrack) return false;
      if (difficulty !== "all" && item.difficulty !== difficulty) return false;
      const isItemReviewed = reviewedIds.includes(item.id);
      if (reviewFilter === "reviewed" && !isItemReviewed) return false;
      if (reviewFilter === "unreviewed" && isItemReviewed) return false;
      if (q) {
        const hay = [
          item.title[lang],
          item.expectedAnswer[lang],
          ...item.keyConcepts[lang],
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, selectedTrack, difficulty, reviewFilter, reviewedIds, lang]);

  return (
    <div className="space-y-5">
      {/* Filter Bar */}
      <div className="grid grid-cols-1 gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 md:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("interviewLab.bank.searchPlaceholder")}
            aria-label={t("interviewLab.bank.searchPlaceholder")}
            className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-2.5 pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder-zinc-500 focus:border-[var(--accent)]/70 focus:outline-none"
          />
        </div>

        <select
          value={selectedTrack}
          onChange={(e) =>
            onSelectTrack(e.target.value as InterviewTrackId | "all")
          }
          aria-label={t("interviewLab.bank.allTracks")}
          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)]/70 focus:outline-none"
        >
          <option value="all">{t("interviewLab.bank.allTracks")}</option>
          {INTERVIEW_TRACKS.map((tr) => (
            <option key={tr.id} value={tr.id}>
              {t(`interviewLab.tracks.${tr.id}.title`)}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) =>
            setDifficulty(e.target.value as InterviewDifficulty | "all")
          }
          aria-label={t("interviewLab.bank.allDifficulties")}
          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)]/70 focus:outline-none"
        >
          <option value="all">{t("interviewLab.bank.allDifficulties")}</option>
          <option value="easy">{t("interviewLab.difficulty.easy")}</option>
          <option value="medium">{t("interviewLab.difficulty.medium")}</option>
          <option value="hard">{t("interviewLab.difficulty.hard")}</option>
        </select>

        <select
          value={reviewFilter}
          onChange={(e) =>
            setReviewFilter(
              e.target.value as "all" | "unreviewed" | "reviewed"
            )
          }
          aria-label={t("interviewLab.bank.allStatuses")}
          className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--text-primary)] focus:border-[var(--accent)]/70 focus:outline-none"
        >
          <option value="all">{t("interviewLab.bank.allStatuses")}</option>
          <option value="unreviewed">{t("interviewLab.bank.unreviewedOnly")}</option>
          <option value="reviewed">{t("interviewLab.bank.reviewed")}</option>
        </select>
      </div>

      {/* Question Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-10 text-center text-sm text-[var(--text-secondary)]">
          {t("interviewLab.bank.empty")}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((q, qIdx) => {
            const isOpen = expandedId === q.id;
            const isReviewed = reviewedIds.includes(q.id);
            const nextQuestion =
              qIdx + 1 < filtered.length ? filtered[qIdx + 1] : null;
            return (
              <div
                key={q.id}
                className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : q.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[var(--bg-surface)]"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${DIFFICULTY_STYLES[q.difficulty]}`}
                      >
                        {t(`interviewLab.difficulty.${q.difficulty}`)}
                      </span>
                      <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                        {t(`interviewLab.tracks.${q.track}.title`)}
                      </span>
                      {isReviewed && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {t("interviewLab.bank.reviewed")}
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] sm:text-base">
                      <InlineCodeText text={q.title[lang]} />
                    </h3>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="space-y-4 border-t border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-5 text-sm">
                    <div>
                      <div className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                        {t("interviewLab.bank.expectedAnswer")}
                      </div>
                      <p className="leading-relaxed text-[var(--text-primary)]">
                        <InlineCodeText text={q.expectedAnswer[lang]} />
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                        <div className="mb-1.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          {t("interviewLab.bank.keyConcepts")}
                        </div>
                        <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                          {q.keyConcepts[lang].map((kc, idx) => (
                            <li key={idx}>
                              <InlineCodeText text={kc} />
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                        <div className="mb-1.5 font-mono text-xs font-semibold text-rose-700 dark:text-rose-300">
                          {t("interviewLab.bank.commonMistakes")}
                        </div>
                        <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                          {q.commonMistakes[lang].map((cm, idx) => (
                            <li key={idx}>
                              <InlineCodeText text={cm} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
                      <div className="mb-1.5 font-mono text-xs font-semibold text-violet-700 dark:text-violet-300">
                        {t("interviewLab.bank.followUps")}
                      </div>
                      <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                        {q.followUps[lang].map((fu, idx) => (
                          <li key={idx}>
                            <InlineCodeText text={fu} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      {q.resourceHref ? (
                        <Link
                          href={q.resourceHref}
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-blue-700 hover:underline dark:text-blue-300"
                        >
                          <span>{t("interviewLab.bank.openResource")}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ) : (
                        <span />
                      )}

                      <div className="flex flex-wrap items-center gap-2">
                        {nextQuestion && (
                          <button
                            type="button"
                            onClick={() => setExpandedId(nextQuestion.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)]"
                          >
                            <span>{t("interviewLab.bank.nextQuestion")}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onToggleReviewed(q.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                            isReviewed
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : "border-[var(--accent-border)] bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>
                            {isReviewed
                              ? t("interviewLab.bank.reviewed")
                              : t("interviewLab.bank.markReviewed")}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
