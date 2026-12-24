"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  CloudAlert,
  CloudCheck,
  Loader2,
  Lock,
  RefreshCw,
  Search,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { PRACTICE_CATALOG } from "@/lib/practice/catalog";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import { FREE_PRACTICE_PROBLEM_ID } from "@/lib/practice/accessGate";
import FirstSolveSignupModal from "@/components/practice/FirstSolveSignupModal";
import type { Difficulty, ProblemCategory } from "@/lib/practice/types";
import { Badge, Input, ProgressBar } from "@/components/ui/primitives";

const CATEGORY_ORDER: ProblemCategory[] = [
  "arrays",
  "strings",
  "hashing",
  "twoPointers",
  "slidingWindow",
  "binarySearch",
  "linkedList",
  "stack",
  "trees",
  "heaps",
  "graphs",
  "greedyBacktracking",
  "dp",
  "math",
];

const CATEGORIES: ProblemCategory[] = CATEGORY_ORDER.filter((cat) =>
  PRACTICE_CATALOG.some((p) => p.category === cat)
);

const DIFFICULTY_PILL_STYLES: Record<Difficulty, string> = {
  easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-700",
  hard: "border-rose-500/30 bg-rose-500/10 text-rose-700",
};

const DIFFICULTY_DOT_STYLES: Record<Difficulty, string> = {
  easy: "bg-emerald-500",
  medium: "bg-amber-500",
  hard: "bg-rose-500",
};

const PAGE_SIZE = 25;

export default function PracticeCatalog() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const {
    progress,
    user,
    authResolved,
    syncStatus,
    hasLegacyProgress,
    claimLegacyProgress,
    discardLegacyProgress,
    retrySync,
  } = usePracticeProgress();

  const [lockedTargetPath, setLockedTargetPath] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [category, setCategory] = useState<ProblemCategory | "all">("all");
  const [status, setStatus] = useState<
    "all" | "solved" | "attempted" | "unsolved"
  >("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const hasActiveFilters =
    search.trim() !== "" ||
    difficulty !== "all" ||
    category !== "all" ||
    status !== "all";

  const resetFilters = () => {
    setSearch("");
    setDifficulty("all");
    setCategory("all");
    setStatus("all");
    setVisibleCount(PAGE_SIZE);
  };

  const stats = useMemo(() => {
    let solved = 0;
    let attempted = 0;
    for (const p of PRACTICE_CATALOG) {
      const entry = progress[p.slug];
      if (entry?.solved) solved += 1;
      else if (entry && entry.attempts > 0) attempted += 1;
    }
    return { solved, attempted, total: PRACTICE_CATALOG.length };
  }, [progress]);

  const filteredProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRACTICE_CATALOG.filter((p) => {
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (category !== "all" && p.category !== category) return false;

      const entry = progress[p.slug];
      const isSolved = Boolean(entry?.solved);
      const isAttempted = Boolean(!isSolved && entry && entry.attempts > 0);
      if (status === "solved" && !isSolved) return false;
      if (status === "attempted" && !isAttempted) return false;
      if (status === "unsolved" && (isSolved || isAttempted)) return false;

      if (q) {
        const titleMatch =
          p.title[lang].toLowerCase().includes(q) ||
          p.title.en.toLowerCase().includes(q) ||
          p.slug.toLowerCase().includes(q);
        const catMatch = t(`practiceLab.filters.category.${p.category}`)
          .toLowerCase()
          .includes(q);
        if (!titleMatch && !catMatch && !String(p.id).includes(q)) return false;
      }

      return true;
    });
  }, [search, difficulty, category, status, progress, lang, t]);

  const visibleProblems = useMemo(
    () => filteredProblems.slice(0, visibleCount),
    [filteredProblems, visibleCount]
  );
  const remainingCount = Math.max(
    0,
    filteredProblems.length - visibleProblems.length
  );
  const nextBatchCount = Math.min(PAGE_SIZE, remainingCount);

  return (
    <div className="space-y-4 pb-16 sm:space-y-6 sm:pb-10">
      <FirstSolveSignupModal
        open={Boolean(lockedTargetPath) && !user}
        mode="locked"
        remainingCount={Math.max(0, PRACTICE_CATALOG.length - 1)}
        targetPath={lockedTargetPath ?? undefined}
        onClose={() => setLockedTargetPath(null)}
      />
      {/* Header & Compact Progress Summary */}
      <div className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-5 sm:gap-5 sm:pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
            <span>Python 3 • Pyodide Judge</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t("practiceLab.title")}
          </h1>
          <p className="max-w-2xl text-sm text-[var(--text-secondary)]">
            {t("practiceLab.subtitle")}
          </p>
        </div>

        <div className="w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:max-w-sm sm:rounded-lg sm:p-3.5 sm:shadow-none">
          <div className="flex items-center justify-between gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span
                className="h-2 w-2 rounded-full bg-emerald-500"
                aria-hidden="true"
              />
              <span>{t("practiceLab.stats.solved")}:</span>
              <strong className="font-mono font-semibold text-emerald-700">
                {stats.solved}/{stats.total}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
              <span
                className="h-2 w-2 rounded-full bg-amber-500"
                aria-hidden="true"
              />
              <span>{t("practiceLab.stats.attempted")}:</span>
              <strong className="font-mono font-semibold text-amber-700">
                {stats.attempted}
              </strong>
            </span>
          </div>
          <ProgressBar
            value={stats.solved}
            max={stats.total}
            className="mt-2.5 h-2 sm:h-1.5"
          />
          {user && syncStatus !== "local" && (
            <div
              role="status"
              aria-live="polite"
              className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-hairline)] pt-2 text-[11px]"
            >
              <span
                className={`inline-flex items-center gap-1.5 font-medium ${
                  syncStatus === "offline_error"
                    ? "text-rose-700"
                    : syncStatus === "syncing"
                      ? "text-amber-700"
                      : "text-emerald-700"
                }`}
              >
                {syncStatus === "syncing" ? (
                  <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                ) : syncStatus === "offline_error" ? (
                  <CloudAlert className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <CloudCheck className="h-3 w-3" aria-hidden="true" />
                )}
                <span>
                  {t(
                    syncStatus === "offline_error"
                      ? "practiceLab.sync.offlineError"
                      : syncStatus === "syncing"
                        ? "practiceLab.sync.syncing"
                        : "practiceLab.sync.synced"
                  )}
                </span>
              </span>
              {syncStatus === "offline_error" && (
                <button
                  type="button"
                  onClick={retrySync}
                  className="inline-flex items-center gap-1 rounded border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 font-medium text-rose-700 transition hover:bg-rose-500/20"
                >
                  <RefreshCw className="h-3 w-3" aria-hidden="true" />
                  <span>{t("practiceLab.sync.retry")}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Legacy Local Progress Ownership Banner */}
      {user && hasLegacyProgress && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-800">
          <span>{t("practiceLab.legacySync.prompt")}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={claimLegacyProgress}
              className="rounded-md border border-amber-700/20 bg-amber-600 px-3 py-1.5 font-semibold text-white transition hover:bg-amber-700"
            >
              {t("practiceLab.legacySync.claim")}
            </button>
            <button
              type="button"
              onClick={discardLegacyProgress}
              className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            >
              {t("practiceLab.legacySync.dismiss")}
            </button>
          </div>
        </div>
      )}

      {/* Compact Filter Bar */}
      <div className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 sm:grid-cols-2 sm:gap-2.5 sm:rounded-lg sm:p-3 lg:grid-cols-4">
        <div className="relative col-span-2 sm:col-span-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder={t("practiceLab.searchPlaceholder")}
            aria-label={t("practiceLab.searchPlaceholder")}
            className="pl-8 text-xs"
          />
        </div>

        <div className="relative min-w-0">
          <select
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value as Difficulty | "all");
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label={t("practiceLab.table.difficulty")}
            className="h-9 w-full min-w-0 appearance-none rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] pl-3 pr-7 text-xs text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent-border)] focus:border-[var(--accent)]"
          >
            <option value="all">{t("practiceLab.filters.allDifficulties")}</option>
            <option value="easy">{t("practiceLab.filters.difficulty.easy")}</option>
            <option value="medium">{t("practiceLab.filters.difficulty.medium")}</option>
            <option value="hard">{t("practiceLab.filters.difficulty.hard")}</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative min-w-0">
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value as ProblemCategory | "all");
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label={t("practiceLab.table.category")}
            className="h-9 w-full min-w-0 appearance-none rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] pl-3 pr-7 text-xs text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent-border)] focus:border-[var(--accent)]"
          >
            <option value="all">{t("practiceLab.filters.allCategories")}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(`practiceLab.filters.category.${cat}`)}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative col-span-2 min-w-0 sm:col-span-1">
          <select
            value={status}
            onChange={(e) => {
              setStatus(
                e.target.value as "all" | "solved" | "attempted" | "unsolved"
              );
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label={t("practiceLab.table.status")}
            className="h-9 w-full min-w-0 appearance-none rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] pl-3 pr-7 text-xs text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent-border)] focus:border-[var(--accent)]"
          >
            <option value="all">{t("practiceLab.filters.allStatuses")}</option>
            <option value="solved">{t("practiceLab.filters.status.solved")}</option>
            <option value="attempted">
              {t("practiceLab.filters.status.attempted")}
            </option>
            <option value="unsolved">
              {t("practiceLab.filters.status.unsolved")}
            </option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Problem Table (Desktop) & Cards (Mobile) */}
      {filteredProblems.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-12 text-center text-sm text-[var(--text-secondary)] sm:rounded-lg">
          <p>{t("practiceLab.emptyState")}</p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-[34px] items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--accent-border)] hover:text-[var(--accent-text)] sm:rounded-md"
            >
              {t("practiceLab.resetFilters")}
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] md:block">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-sunken)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <th className="w-14 px-4 py-3">#</th>
                  <th className="px-4 py-3">{t("practiceLab.table.problem")}</th>
                  <th className="px-4 py-3">{t("practiceLab.table.category")}</th>
                  <th className="px-4 py-3">
                    {t("practiceLab.table.difficulty")}
                  </th>
                  <th className="px-4 py-3">{t("practiceLab.table.status")}</th>
                  <th className="px-4 py-3 text-right">
                    {t("practiceLab.table.attempts")}
                  </th>
                  <th className="px-4 py-3 text-right">
                    {t("practiceLab.table.solve")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {visibleProblems.map((p) => {
                  const entry = progress[p.slug];
                  const isSolved = Boolean(entry?.solved);
                  const isAttempted = Boolean(
                    !isSolved && entry && entry.attempts > 0
                  );
                  const isLocked =
                    authResolved && !user && p.id > FREE_PRACTICE_PROBLEM_ID;
                  const isFreeStarter =
                    authResolved && !user && p.id === FREE_PRACTICE_PROBLEM_ID;
                  return (
                    <tr
                      key={p.slug}
                      className="transition-colors hover:bg-[var(--bg-surface-hover)]"
                    >
                      <td className="px-4 py-3 font-mono text-[var(--text-muted)]">
                        {p.id}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
                        {isLocked ? (
                          <button
                            type="button"
                            onClick={() => setLockedTargetPath(`/practice/${p.slug}`)}
                            className="inline-flex items-center gap-2 text-left transition-colors hover:text-[var(--accent-text)]"
                          >
                            <span>{p.title[lang]}</span>
                            <Lock
                              className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]"
                              aria-label={t("practiceLab.gate.lockedBadge")}
                            />
                          </button>
                        ) : (
                          <Link
                            href={`/practice/${p.slug}`}
                            className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent-text)]"
                          >
                            <span>{p.title[lang]}</span>
                            {isFreeStarter && (
                              <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                                {t("practiceLab.gate.freeBadge")}
                              </span>
                            )}
                          </Link>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone="neutral">
                          {t(`practiceLab.filters.category.${p.category}`)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge tone={p.difficulty}>
                          {t(`practiceLab.filters.difficulty.${p.difficulty}`)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        {isSolved ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {t("practiceLab.filters.status.solved")}
                          </span>
                        ) : isAttempted ? (
                          <span className="inline-flex items-center gap-1.5 font-medium text-amber-600">
                            <Clock className="h-3.5 w-3.5" />
                            {t("practiceLab.filters.status.attempted")}
                          </span>
                        ) : (
                          <span className="text-[var(--text-muted)]">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-[var(--text-secondary)]">
                        {entry?.attempts ?? 0}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {isLocked ? (
                          <button
                            type="button"
                            onClick={() => setLockedTargetPath(`/practice/${p.slug}`)}
                            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent-text)]"
                          >
                            <Lock className="h-3 w-3" aria-hidden="true" />
                            <span>{t("practiceLab.gate.unlockShort")}</span>
                          </button>
                        ) : (
                          <Link
                            href={`/practice/${p.slug}`}
                            className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
                          >
                            <span>{t("practiceLab.table.solve")}</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-2.5 md:hidden">
            {visibleProblems.map((p) => {
              const entry = progress[p.slug];
              const isSolved = Boolean(entry?.solved);
              const isAttempted = Boolean(
                !isSolved && entry && entry.attempts > 0
              );
              const isLocked =
                authResolved && !user && p.id > FREE_PRACTICE_PROBLEM_ID;
              const isFreeStarter =
                authResolved && !user && p.id === FREE_PRACTICE_PROBLEM_ID;
              const badgeClass = isSolved
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
                : isAttempted
                  ? "border-amber-500/30 bg-amber-500/10 text-amber-700"
                  : "border-[var(--border-hairline)] bg-[var(--bg-sunken)] text-[var(--text-secondary)]";
              const cardContent = (
                <>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-semibold ${badgeClass}`}
                    aria-hidden="true"
                  >
                    {String(p.id).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h2 className="flex flex-wrap items-center gap-1.5 text-[14px] font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-text)]">
                      <span>{p.title[lang]}</span>
                      {isFreeStarter && (
                        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-emerald-700">
                          {t("practiceLab.gate.freeBadge")}
                        </span>
                      )}
                    </h2>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-semibold leading-none ${DIFFICULTY_PILL_STYLES[p.difficulty]}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${DIFFICULTY_DOT_STYLES[p.difficulty]}`}
                          aria-hidden="true"
                        />
                        {t(`practiceLab.filters.difficulty.${p.difficulty}`)}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[var(--bg-sunken)] px-2 py-0.5 text-[11px] font-medium leading-none text-[var(--text-secondary)]">
                        {t(`practiceLab.filters.category.${p.category}`)}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {isLocked ? (
                      <Lock
                        className="h-4 w-4 text-[var(--text-muted)]"
                        aria-label={t("practiceLab.gate.lockedBadge")}
                      />
                    ) : isSolved ? (
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-600"
                        aria-label={t("practiceLab.filters.status.solved")}
                      />
                    ) : isAttempted ? (
                      <Clock
                        className="h-4 w-4 text-amber-600"
                        aria-label={t("practiceLab.filters.status.attempted")}
                      />
                    ) : null}
                    <ChevronRight
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent-text)]"
                      aria-hidden="true"
                    />
                  </div>
                </>
              );
              const cardClassName =
                "group flex w-full items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-3 text-left shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-all hover:border-[var(--accent-border)] hover:bg-[var(--bg-surface-hover)] active:scale-[0.99] active:border-[var(--accent-border)] active:bg-[var(--bg-surface-hover)]";
              return isLocked ? (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setLockedTargetPath(`/practice/${p.slug}`)}
                  className={cardClassName}
                >
                  {cardContent}
                </button>
              ) : (
                <Link
                  key={p.slug}
                  href={`/practice/${p.slug}`}
                  className={cardClassName}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>

          {/* Compact Pagination Footer */}
          <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs sm:flex-row sm:rounded-lg">
            <span className="font-mono text-[var(--text-secondary)]">
              {t("practiceLab.pagination.showing", {
                shown: visibleProblems.length,
                total: filteredProblems.length,
              })}
            </span>
            {remainingCount > 0 && (
              <div className="flex w-full flex-wrap items-center justify-center gap-2 sm:w-auto sm:justify-end">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex min-h-[36px] flex-1 items-center justify-center whitespace-nowrap rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-500/20 sm:min-h-[32px] sm:flex-none sm:rounded-md sm:py-1.5"
                >
                  {t("practiceLab.pagination.showMore", {
                    count: nextBatchCount,
                  })}
                </button>
                <button
                  type="button"
                  onClick={() => setVisibleCount(filteredProblems.length)}
                  className="inline-flex min-h-[36px] items-center justify-center whitespace-nowrap rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] sm:min-h-[32px] sm:rounded-md sm:py-1.5"
                >
                  {t("practiceLab.pagination.showAll")}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
