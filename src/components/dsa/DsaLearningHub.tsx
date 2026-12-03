"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  Layers,
  Terminal,
} from "lucide-react";
import DsaWorkspace from "@/components/DsaWorkspace";
import {
  DSA_ROADMAP,
  type RoadmapTopic,
  type TopicDifficulty,
  type TopicStatus,
} from "@/lib/dsa/roadmap";
import { PRACTICE_PROBLEMS } from "@/lib/practice/problems";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import type { PracticeProgressMap } from "@/lib/practice/types";

const DIFFICULTY_STYLES: Record<TopicDifficulty, string> = {
  beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  advanced: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

function computeTopicStatus(
  topic: RoadmapTopic,
  progress: PracticeProgressMap
): TopicStatus {
  if (topic.practiceSlugs.length === 0) return "not_started";

  let solvedCount = 0;
  let attemptedCount = 0;

  for (const slug of topic.practiceSlugs) {
    const entry = progress[slug];
    if (entry?.solved) {
      solvedCount += 1;
    } else if (entry && entry.attempts > 0) {
      attemptedCount += 1;
    }
  }

  if (solvedCount === topic.practiceSlugs.length) return "completed";
  if (solvedCount > 0 || attemptedCount > 0) return "in_progress";
  return "not_started";
}

export default function DsaLearningHub() {
  const { t } = useTranslation("modules");
  const { progress, user } = usePracticeProgress();

  const summary = useMemo(() => {
    const allTopics = DSA_ROADMAP.flatMap((s) => s.topics);
    let topicsCompleted = 0;
    for (const topic of allTopics) {
      if (computeTopicStatus(topic, progress) === "completed") {
        topicsCompleted += 1;
      }
    }

    let problemsSolved = 0;
    let problemsAttempted = 0;
    for (const p of PRACTICE_PROBLEMS) {
      const entry = progress[p.slug];
      if (entry?.solved) problemsSolved += 1;
      else if (entry && entry.attempts > 0) problemsAttempted += 1;
    }

    return {
      topicsCompleted,
      totalTopics: allTopics.length,
      problemsSolved,
      totalProblems: PRACTICE_PROBLEMS.length,
      hasAnyActivity: problemsSolved > 0 || problemsAttempted > 0,
    };
  }, [progress]);

  return (
    <div className="space-y-12 pb-8">
      {/* ── 1. Learning Hub Header ─────────────────────────────────────── */}
      <section className="flex flex-col gap-6 border-b border-slate-800 pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-300">
            <BookOpen className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
            <span>{t("dsaHub.badge")}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {t("dsaHub.title")}
          </h1>

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {t("dsaHub.subtitle")}
          </p>
        </div>

        <a
          href="#visualizer"
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-blue-500/40 bg-blue-600/15 px-4 py-2.5 font-mono text-xs font-semibold text-blue-200 transition hover:bg-blue-600/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 lg:self-auto"
        >
          <Cpu className="h-4 w-4 text-blue-400" aria-hidden="true" />
          <span>{t("dsaHub.jumpToLab")}</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </section>

      {/* ── 2. Grounded Learning Progress Section ──────────────────────── */}
      <section
        aria-labelledby="dsa-progress-heading"
        className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:p-6"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="dsa-progress-heading"
              className="text-base font-semibold text-white"
            >
              {t("dsaHub.progress.title")}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {summary.hasAnyActivity
                ? t("dsaHub.progress.activeHint")
                : t("dsaHub.progress.emptyHint")}
            </p>
          </div>

          <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-[11px] text-slate-300">
            {user
              ? t("dsaHub.progress.storageSynced")
              : t("dsaHub.progress.storageLocal")}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("dsaHub.progress.topicsCompleted")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              {summary.topicsCompleted}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {summary.totalTopics}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("dsaHub.progress.problemsSolved")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-400">
              {summary.problemsSolved}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {summary.totalProblems}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("dsaHub.progress.totalTopics")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-blue-300">
              {summary.totalTopics}
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Structured 5-Stage DSA Roadmap ──────────────────────────── */}
      <section aria-label={t("dsaHub.badge")} className="space-y-10">
        {DSA_ROADMAP.map((stage) => (
          <div key={stage.id} className="space-y-4">
            <div className="flex flex-wrap items-baseline gap-3 border-b border-slate-800/80 pb-3">
              <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-300">
                0{stage.order}
              </span>
              <div>
                <h2 className="text-xl font-bold text-white">
                  {t(`dsaHub.stages.${stage.id}.title`)}
                </h2>
                <p className="text-xs text-slate-400 sm:text-sm">
                  {t(`dsaHub.stages.${stage.id}.description`)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {stage.topics.map((topic) => {
                const status = computeTopicStatus(topic, progress);
                const solvedInTopic = topic.practiceSlugs.filter(
                  (slug) => progress[slug]?.solved
                ).length;

                return (
                  <article
                    key={topic.id}
                    className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                      topic.isPlanned
                        ? "border-slate-800/80 bg-slate-900/30"
                        : "border-slate-800 bg-slate-900/60 hover:border-blue-500/40"
                    }`}
                  >
                    <div>
                      {/* Top Meta: Difficulty, Duration, Status */}
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${DIFFICULTY_STYLES[topic.difficulty]}`}
                          >
                            {t(`dsaHub.difficulty.${topic.difficulty}`)}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            {t("dsaHub.actions.minutes", {
                              min: topic.estimatedMinutes,
                            })}
                          </span>
                        </div>

                        {topic.isPlanned ? (
                          <span className="rounded-md border border-slate-700 bg-slate-800/70 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                            {t("dsaHub.status.planned")}
                          </span>
                        ) : status === "completed" ? (
                          <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            {t("dsaHub.status.completed")}
                          </span>
                        ) : status === "in_progress" ? (
                          <span className="rounded-md border border-blue-500/30 bg-blue-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-blue-300">
                            {t("dsaHub.status.in_progress")} ({solvedInTopic}/
                            {topic.practiceSlugs.length})
                          </span>
                        ) : (
                          <span className="font-mono text-[11px] text-slate-500">
                            {t("dsaHub.status.not_started")}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-semibold text-white">
                        {t(`dsaHub.topics.${topic.id}.title`)}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {t(`dsaHub.topics.${topic.id}.description`)}
                      </p>
                    </div>

                    {/* Actions: Real Visualizer & Practice Links or Planned Notice */}
                    <div className="mt-4 border-t border-slate-800/80 pt-3.5">
                      {topic.isPlanned ? (
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t("dsaHub.actions.plannedNote")}</span>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          {topic.visualizerHref && (
                            <Link
                              href={topic.visualizerHref}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-2.5 py-1.5 font-mono text-xs font-medium text-blue-200 transition hover:bg-blue-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t("dsaHub.actions.openVisualizer")}</span>
                            </Link>
                          )}

                          {topic.practiceSlugs.length > 0 && (
                            <Link
                              href={`/practice/${topic.practiceSlugs[0]}`}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                            >
                              <Code2 className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span>
                                {t("dsaHub.actions.practiceCount", {
                                  count: topic.practiceSlugs.length,
                                })}
                              </span>
                              <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* ── 4. Existing Interactive DSA Visualizer Studio ──────────────── */}
      <section
        id="visualizer"
        aria-labelledby="dsa-lab-heading"
        className="scroll-mt-20 space-y-5 border-t border-slate-800 pt-10"
      >
        <div className="space-y-1.5">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400">
            {t("dsaHub.labSection.eyebrow")}
          </p>
          <h2
            id="dsa-lab-heading"
            className="text-2xl font-bold tracking-tight text-white"
          >
            {t("dsaHub.labSection.title")}
          </h2>
          <p className="text-sm text-slate-400">
            {t("dsaHub.labSection.subtitle")}
          </p>
        </div>

        <DsaWorkspace />
      </section>
    </div>
  );
}
