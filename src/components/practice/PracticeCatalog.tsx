"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  Clock,
  Code2,
  Search,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { PRACTICE_PROBLEMS } from "@/lib/practice/problems";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import type { Difficulty, ProblemCategory } from "@/lib/practice/types";

const DIFFICULTY_STYLES: Record<Difficulty, string> = {
  easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  medium: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  hard: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const CATEGORIES: ProblemCategory[] = [
  "arrays",
  "strings",
  "twoPointers",
  "binarySearch",
  "stack",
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
  const [status, setStatus] = useState<"all" | "solved" | "attempted" | "unsolved">("all");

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
    <div className="min-h-screen bg-slate-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header & Stats */}
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300">
              <Code2 className="h-3.5 w-3.5" />
              <span>Python 3 • Pyodide Judge</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t("practiceLab.title")}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400 sm:text-base">
              {t("practiceLab.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-xl border border-emerald-500/20 bg-zinc-900/80 px-4 py-3">
              <div className="text-xs text-zinc-400">
                {t("practiceLab.stats.solved")}
              </div>
              <div className="mt-1 text-2xl font-bold text-emerald-400">
                {stats.solved}
              </div>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-zinc-900/80 px-4 py-3">
              <div className="text-xs text-zinc-400">
                {t("practiceLab.stats.attempted")}
              </div>
              <div className="mt-1 text-2xl font-bold text-amber-400">
                {stats.attempted}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/80 px-4 py-3">
              <div className="text-xs text-zinc-400">
                {t("practiceLab.stats.total")}
              </div>
              <div className="mt-1 text-2xl font-bold text-zinc-100">
                {stats.total}
              </div>
            </div>
          </div>
        </div>

        {/* Explicit Legacy Local Progress Ownership Banner */}
        {user && hasLegacyProgress && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            <span>{t("practiceLab.legacySync.prompt")}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={claimLegacyProgress}
                className="rounded-lg bg-amber-500/20 px-3 py-1.5 font-semibold text-amber-100 transition hover:bg-amber-500/30"
              >
                {t("practiceLab.legacySync.claim")}
              </button>
              <button
                type="button"
                onClick={discardLegacyProgress}
                className="rounded-lg border border-zinc-700 bg-zinc-900/70 px-3 py-1.5 text-zinc-300 transition hover:bg-zinc-800"
              >
                {t("practiceLab.legacySync.dismiss")}
              </button>
            </div>
          </div>
        )}

        {/* Filter Bar */}
        <div className="mb-6 grid grid-cols-1 gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("practiceLab.searchPlaceholder")}
              aria-label={t("practiceLab.searchPlaceholder")}
              className="w-full rounded-xl border border-zinc-700/80 bg-zinc-950 py-2.5 pl-9 pr-3 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-indigo-500"
            />
          </div>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as Difficulty | "all")}
            aria-label={t("practiceLab.table.difficulty")}
            className="rounded-xl border border-zinc-700/80 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-indigo-500"
          >
            <option value="all">{t("practiceLab.filters.allDifficulties")}</option>
            <option value="easy">{t("practiceLab.filters.difficulty.easy")}</option>
            <option value="medium">{t("practiceLab.filters.difficulty.medium")}</option>
            <option value="hard">{t("practiceLab.filters.difficulty.hard")}</option>
          </select>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as ProblemCategory | "all")
            }
            aria-label={t("practiceLab.table.category")}
            className="rounded-xl border border-zinc-700/80 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-indigo-500"
          >
            <option value="all">{t("practiceLab.filters.allCategories")}</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {t(`practiceLab.filters.category.${cat}`)}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as "all" | "solved" | "attempted" | "unsolved"
              )
            }
            aria-label={t("practiceLab.table.status")}
            className="rounded-xl border border-zinc-700/80 bg-zinc-950 px-3 py-2.5 text-sm text-zinc-100 outline-none transition focus:border-indigo-500"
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
        </div>

        {/* Problem List */}
        {filteredProblems.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-6 py-14 text-center">
            <Sparkles className="mx-auto mb-3 h-8 w-8 text-zinc-600" />
            <p className="text-sm text-zinc-400">{t("practiceLab.emptyState")}</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
            {/* Desktop Table */}
            <div className="hidden md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/90 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    <th className="px-5 py-3.5 w-16">#</th>
                    <th className="px-5 py-3.5">{t("practiceLab.table.problem")}</th>
                    <th className="px-5 py-3.5">{t("practiceLab.table.category")}</th>
                    <th className="px-5 py-3.5">{t("practiceLab.table.difficulty")}</th>
                    <th className="px-5 py-3.5">{t("practiceLab.table.status")}</th>
                    <th className="px-5 py-3.5 text-right">{t("practiceLab.table.attempts")}</th>
                    <th className="px-5 py-3.5 text-right">{t("practiceLab.table.solve")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/80">
                  {filteredProblems.map((p) => {
                    const entry = progress[p.slug];
                    const isSolved = Boolean(entry?.solved);
                    const isAttempted = Boolean(!isSolved && entry && entry.attempts > 0);
                    return (
                      <tr
                        key={p.slug}
                        className="transition hover:bg-zinc-800/40"
                      >
                        <td className="px-5 py-4 font-mono text-xs text-zinc-500">
                          {p.id}
                        </td>
                        <td className="px-5 py-4">
                          <Link
                            href={`/practice/${p.slug}`}
                            className="font-medium text-zinc-100 transition hover:text-indigo-400"
                          >
                            {p.title[lang]}
                          </Link>
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-lg border border-zinc-700/80 bg-zinc-800/70 px-2.5 py-1 text-xs text-zinc-300">
                            {t(`practiceLab.filters.category.${p.category}`)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-lg border px-2.5 py-1 text-xs font-medium ${DIFFICULTY_STYLES[p.difficulty]}`}
                          >
                            {t(`practiceLab.filters.difficulty.${p.difficulty}`)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {isSolved ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                              <CheckCircle2 className="h-4 w-4" />
                              {t("practiceLab.filters.status.solved")}
                            </span>
                          ) : isAttempted ? (
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
                              <Clock className="h-4 w-4" />
                              {t("practiceLab.filters.status.attempted")}
                            </span>
                          ) : (
                            <span className="text-xs text-zinc-500">—</span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-right font-mono text-xs text-zinc-400">
                          {entry?.attempts ?? 0}
                        </td>
                        <td className="px-5 py-4 text-right">
                          <Link
                            href={`/practice/${p.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600/90 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500"
                          >
                            <span>{t("practiceLab.table.solve")}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-zinc-800 md:hidden">
              {filteredProblems.map((p) => {
                const entry = progress[p.slug];
                const isSolved = Boolean(entry?.solved);
                const isAttempted = Boolean(!isSolved && entry && entry.attempts > 0);
                return (
                  <Link
                    key={p.slug}
                    href={`/practice/${p.slug}`}
                    className="block p-4 transition hover:bg-zinc-800/40"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="font-mono text-xs text-zinc-500">
                          #{p.id}
                        </span>
                        <h2 className="mt-0.5 text-base font-semibold text-zinc-100">
                          {p.title[lang]}
                        </h2>
                      </div>
                      {isSolved ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                      ) : isAttempted ? (
                        <Clock className="h-5 w-5 shrink-0 text-amber-400" />
                      ) : null}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 text-xs font-medium ${DIFFICULTY_STYLES[p.difficulty]}`}
                      >
                        {t(`practiceLab.filters.difficulty.${p.difficulty}`)}
                      </span>
                      <span className="rounded-md border border-zinc-700/80 bg-zinc-800/70 px-2 py-0.5 text-xs text-zinc-300">
                        {t(`practiceLab.filters.category.${p.category}`)}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
