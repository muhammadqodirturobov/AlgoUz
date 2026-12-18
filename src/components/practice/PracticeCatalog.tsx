"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight, CheckCircle2, ChevronDown, Clock, Search } from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { PRACTICE_PROBLEMS } from "@/lib/practice/problems";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import type { Difficulty, ProblemCategory } from "@/lib/practice/types";
import { Badge, Input, ProgressBar } from "@/components/ui/primitives";

const CATEGORIES: ProblemCategory[] = [
  "arrays",
  "strings",
  "twoPointers",
  "binarySearch",
  "stack",
  "linkedList",
  "hashing",
  "dp",
];

export default function PracticeCatalog() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const {
    progress,
    user,
    hasLegacyProgress,
    claimLegacyProgress,
    discardLegacyProgress,
  } = usePracticeProgress();

  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [category, setCategory] = useState<ProblemCategory | "all">("all");
  const [status, setStatus] = useState<
    "all" | "solved" | "attempted" | "unsolved"
  >("all");

  const stats = useMemo(() => {
    let solved = 0;
    let attempted = 0;
    for (const p of PRACTICE_PROBLEMS) {
      const entry = progress[p.slug];
      if (entry?.solved) solved += 1;
      else if (entry && entry.attempts > 0) attempted += 1;
    }
    return { solved, attempted, total: PRACTICE_PROBLEMS.length };
  }, [progress]);

  const filteredProblems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PRACTICE_PROBLEMS.filter((p) => {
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

  return (
    <div className="space-y-6 pb-10">
      {/* Header & Compact Progress Summary */}
      <div className="flex flex-col gap-5 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-end lg:justify-between">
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

        <div className="w-full max-w-sm rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5">
          <div className="flex items-center justify-between gap-4 font-mono text-xs">
            <span className="text-[var(--text-secondary)]">
              {t("practiceLab.stats.solved")}:{" "}
              <strong className="text-emerald-600">
                {stats.solved}/{stats.total}
              </strong>
            </span>
            <span className="text-[var(--text-secondary)]">
              {t("practiceLab.stats.attempted")}:{" "}
              <strong className="text-amber-600">{stats.attempted}</strong>
            </span>
          </div>
          <ProgressBar
            value={stats.solved}
            max={stats.total}
            className="mt-2.5"
          />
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
              className="rounded-md bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-100 transition hover:bg-amber-500/30"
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
      <div className="grid grid-cols-1 gap-2.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("practiceLab.searchPlaceholder")}
            aria-label={t("practiceLab.searchPlaceholder")}
            className="pl-8 text-xs"
          />
        </div>

        <div className="relative">
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty | "all")}
            aria-label={t("practiceLab.table.difficulty")}
            className="block h-9 w-full appearance-none rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] pl-3 pr-8 text-xs text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent-border)] focus:border-[var(--accent)]"
          >
            <option value="all">{t("practiceLab.filters.allDifficulties")}</option>
            <option value="easy">{t("practiceLab.filters.difficulty.easy")}</option>
            <option value="medium">{t("practiceLab.filters.difficulty.medium")}</option>
            <option value="hard">{t("practiceLab.filters.difficulty.hard")}</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as ProblemCategory | "all")
            }
            aria-label={t("practiceLab.table.category")}
            className="block h-9 w-full appearance-none rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] pl-3 pr-8 text-xs text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent-border)] focus:border-[var(--accent)]"
          >
            <option value="all">{t("practiceLab.filters.allCategories")}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(`practiceLab.filters.category.${cat}`)}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>

        <div className="relative">
          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as "all" | "solved" | "attempted" | "unsolved"
              )
            }
            aria-label={t("practiceLab.table.status")}
            className="block h-9 w-full appearance-none rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] pl-3 pr-8 text-xs text-[var(--text-primary)] outline-none transition-colors hover:border-[var(--accent-border)] focus:border-[var(--accent)]"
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
            className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Problem Table */}
      {filteredProblems.length === 0 ? (
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-12 text-center text-sm text-[var(--text-secondary)]">
          {t("practiceLab.emptyState")}
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {/* Desktop Table */}
          <div className="hidden md:block">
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
              <tbody className="divide-y divide-[#242933]">
                {filteredProblems.map((p) => {
                  const entry = progress[p.slug];
                  const isSolved = Boolean(entry?.solved);
                  const isAttempted = Boolean(
                    !isSolved && entry && entry.attempts > 0
                  );
                  return (
                    <tr
                      key={p.slug}
                      className="transition-colors hover:bg-[var(--bg-surface-hover)]"
                    >
                      <td className="px-4 py-3 font-mono text-[var(--text-muted)]">
                        {p.id}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
                        <Link
                          href={`/practice/${p.slug}`}
                          className="transition-colors hover:text-[var(--accent-text)]"
                        >
                          {p.title[lang]}
                        </Link>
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
                        <Link
                          href={`/practice/${p.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[var(--accent-text)] hover:underline"
                        >
                          <span>{t("practiceLab.table.solve")}</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Rows */}
          <div className="divide-y divide-[#242933] md:hidden">
            {filteredProblems.map((p) => {
              const entry = progress[p.slug];
              const isSolved = Boolean(entry?.solved);
              const isAttempted = Boolean(
                !isSolved && entry && entry.attempts > 0
              );
              return (
                <Link
                  key={p.slug}
                  href={`/practice/${p.slug}`}
                  className="block p-4 transition-colors hover:bg-[var(--bg-surface-hover)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        #{p.id}
                      </span>
                      <h2 className="mt-0.5 text-sm font-semibold text-[var(--text-primary)]">
                        {p.title[lang]}
                      </h2>
                    </div>
                    {isSolved ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : isAttempted ? (
                      <Clock className="h-4 w-4 shrink-0 text-amber-600" />
                    ) : null}
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <Badge tone={p.difficulty}>
                      {t(`practiceLab.filters.difficulty.${p.difficulty}`)}
                    </Badge>
                    <Badge tone="neutral">
                      {t(`practiceLab.filters.category.${p.category}`)}
                    </Badge>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
