"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  Compass,
  MessageSquareCode,
  Play,
} from "lucide-react";
import CodingSetsPanel from "@/components/interview/CodingSetsPanel";
import MockInterviewPanel from "@/components/interview/MockInterviewPanel";
import QuestionBankPanel from "@/components/interview/QuestionBankPanel";
import { INTERVIEW_QUESTIONS } from "@/lib/interview/questions";
import {
  INTERVIEW_TRACKS,
  type InterviewDifficulty,
  type InterviewTrackId,
} from "@/lib/interview/tracks";
import { useInterviewProgress } from "@/lib/interview/useInterviewProgress";
import { PRACTICE_PROBLEMS } from "@/lib/practice/problems";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";

type InterviewTab = "hub" | "questionBank" | "mockInterview" | "codingSets";

const DIFFICULTY_STYLES: Record<InterviewDifficulty, string> = {
  easy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  medium: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  hard: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

export default function InterviewPlatform() {
  const { t } = useTranslation("modules");
  const {
    progress,
    user,
    toggleQuestionReviewed,
    toggleTrackCompleted,
    setLastVisitedTrack,
    incrementMockCompleted,
  } = useInterviewProgress();
  const { progress: practiceProgress } = usePracticeProgress();

  const [activeTab, setActiveTab] = useState<InterviewTab>("hub");
  const [selectedTrack, setSelectedTrack] = useState<InterviewTrackId | "all">(
    "all"
  );

  const stats = useMemo(() => {
    const codingSolved = PRACTICE_PROBLEMS.filter(
      (p) => practiceProgress[p.slug]?.solved
    ).length;
    const hasActivity =
      progress.reviewedQuestionIds.length > 0 ||
      progress.mockInterviewsCompleted > 0 ||
      progress.completedTracks.length > 0 ||
      codingSolved > 0;

    return {
      questionsReviewed: progress.reviewedQuestionIds.length,
      totalQuestions: INTERVIEW_QUESTIONS.length,
      mocksCompleted: progress.mockInterviewsCompleted,
      codingSolved,
      totalProblems: PRACTICE_PROBLEMS.length,
      tracksCompleted: progress.completedTracks.length,
      totalTracks: INTERVIEW_TRACKS.length,
      hasActivity,
    };
  }, [progress, practiceProgress]);

  const openTrackQuestions = (trackId: InterviewTrackId) => {
    setSelectedTrack(trackId);
    setLastVisitedTrack(trackId);
    setActiveTab("questionBank");
  };

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <section className="space-y-3 border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-300">
          <MessageSquareCode className="h-3.5 w-3.5 text-blue-400" />
          <span>{t("interviewLab.badge")}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t("interviewLab.title")}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {t("interviewLab.subtitle")}
        </p>
      </section>

      {/* Grounded Progress Summary */}
      <section
        aria-labelledby="interview-progress-heading"
        className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="interview-progress-heading"
              className="text-base font-semibold text-white"
            >
              {t("interviewLab.progress.title")}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {stats.hasActivity
                ? t("interviewLab.progress.activeHint")
                : t("interviewLab.progress.emptyHint")}
            </p>
          </div>
          <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-[11px] text-slate-300">
            {user
              ? t("interviewLab.progress.storageUser")
              : t("interviewLab.progress.storageGuest")}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("interviewLab.progress.questionsReviewed")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              {stats.questionsReviewed}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {stats.totalQuestions}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("interviewLab.progress.mocksCompleted")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-blue-300">
              {stats.mocksCompleted}
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("interviewLab.progress.codingSolved")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-400">
              {stats.codingSolved}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {stats.totalProblems}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("interviewLab.progress.topicsCompleted")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              {stats.tracksCompleted}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {stats.totalTracks}
              </span>
            </div>
          </div>

          <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 lg:col-span-1">
            <div className="text-xs text-slate-400">
              {t("interviewLab.progress.lastVisited")}
            </div>
            <div className="mt-1 truncate font-mono text-xs font-semibold text-slate-200">
              {progress.lastVisitedTrack
                ? t(`interviewLab.tracks.${progress.lastVisitedTrack}.title`)
                : t("interviewLab.progress.noneVisited")}
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div
        role="tablist"
        className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900 p-1"
      >
        {(
          [
            { id: "hub", icon: Compass },
            { id: "questionBank", icon: BookOpen },
            { id: "mockInterview", icon: Play },
            { id: "codingSets", icon: Code2 },
          ] as const
        ).map(({ id, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(id)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
                active
                  ? "bg-blue-600 text-white shadow"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(`interviewLab.tabs.${id}`)}</span>
            </button>
          );
        })}
      </div>

      {/* Track Hub */}
      {activeTab === "hub" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INTERVIEW_TRACKS.map((track, idx) => {
            const isDone = progress.completedTracks.includes(track.id);
            const trackQuestions = INTERVIEW_QUESTIONS.filter(
              (q) => q.track === track.id
            );
            const reviewedInTrack = trackQuestions.filter((q) =>
              progress.reviewedQuestionIds.includes(q.id)
            ).length;

            return (
              <article
                key={track.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition hover:border-blue-500/40"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-blue-300">
                        0{idx + 1}
                      </span>
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${DIFFICULTY_STYLES[track.difficulty]}`}
                      >
                        {t(`interviewLab.difficulty.${track.difficulty}`)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleTrackCompleted(track.id)}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[11px] transition ${
                        isDone
                          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                          : "border-slate-700 bg-slate-950 text-slate-400 hover:text-white"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      <span>
                        {isDone
                          ? t("interviewLab.trackActions.completed")
                          : t("interviewLab.trackActions.markDone")}
                      </span>
                    </button>
                  </div>

                  <h2 className="text-base font-semibold text-white">
                    {t(`interviewLab.tracks.${track.id}.title`)}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {t(`interviewLab.tracks.${track.id}.description`)}
                  </p>
                  <div className="mt-3 font-mono text-[11px] text-slate-500">
                    {reviewedInTrack} / {trackQuestions.length}{" "}
                    {t("interviewLab.progress.questionsReviewed").toLowerCase()}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-3.5">
                  <button
                    type="button"
                    onClick={() => openTrackQuestions(track.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 font-mono text-xs font-medium text-blue-200 transition hover:bg-blue-500/25"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{t("interviewLab.trackActions.practiceQuestions")}</span>
                  </button>

                  {track.resourceHref && (
                    <Link
                      href={track.resourceHref}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
                    >
                      <span>{t("interviewLab.trackActions.openResource")}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {activeTab === "questionBank" && (
        <QuestionBankPanel
          selectedTrack={selectedTrack}
          onSelectTrack={(tr) => {
            setSelectedTrack(tr);
            if (tr !== "all") setLastVisitedTrack(tr);
          }}
          reviewedIds={progress.reviewedQuestionIds}
          onToggleReviewed={toggleQuestionReviewed}
        />
      )}

      {activeTab === "mockInterview" && (
        <MockInterviewPanel onCompleteSession={incrementMockCompleted} />
      )}

      {activeTab === "codingSets" && (
        <CodingSetsPanel practiceProgress={practiceProgress} />
      )}
    </div>
  );
}
