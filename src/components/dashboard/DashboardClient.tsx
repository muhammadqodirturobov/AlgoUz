"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Compass,
  GitBranch,
  Layers,
  LogOut,
  MessageSquareCode,
  Play,
  ShieldCheck,
  Sparkles,
  Terminal,
  User as UserIcon,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { createClient } from "@/lib/supabase/client";
import { clearStoredLocalUser } from "@/lib/supabaseClient";
import { DSA_ROADMAP } from "@/lib/dsa/roadmap";
import { INTERVIEW_QUESTIONS } from "@/lib/interview/questions";
import { useInterviewProgress } from "@/lib/interview/useInterviewProgress";
import { PRACTICE_PROBLEMS } from "@/lib/practice/problems";
import { usePracticeProgress } from "@/lib/practice/usePracticeProgress";
import {
  IMPLEMENTED_CASE_STUDY_IDS,
  IMPLEMENTED_LESSON_IDS,
} from "@/lib/systemDesign/curriculum";
import { useSystemDesignProgress } from "@/lib/systemDesign/useSystemDesignProgress";

interface DashboardProps {
  userEmail: string;
  displayName: string;
  role: string;
  drafts: Array<{
    problem_slug: string;
    client_reported_solved: boolean;
    client_attempts: number;
    client_last_verdict: string | null;
    updated_at: string;
  }>;
  recentSubmissions: Array<{
    id: string;
    problem_slug: string;
    client_reported_status: string;
    client_passed_count: number;
    client_total_count: number;
    is_server_verified: boolean;
    created_at: string;
  }>;
  savedProblems: Array<{
    id: string;
    title: string;
    mode: string;
    algorithm_name: string | null;
    created_at: string;
  }>;
}

export default function DashboardClient({
  userEmail,
  displayName,
  role,
  drafts,
  recentSubmissions,
  savedProblems,
}: DashboardProps) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();
  const router = useRouter();
  const supabase = createClient();

  const { progress: localPractice } = usePracticeProgress();
  const { progress: sdProgress } = useSystemDesignProgress();
  const { progress: interviewProgress } = useInterviewProgress();

  // Merge server drafts with user-scoped local practice progress
  const practiceSummary = useMemo(() => {
    const remoteMap = new Map(drafts.map((d) => [d.problem_slug, d]));
    let solved = 0;
    let attempts = 0;
    const solvedSet = new Set<string>();

    for (const p of PRACTICE_PROBLEMS) {
      const local = localPractice[p.slug];
      const remote = remoteMap.get(p.slug);
      const isSolved = Boolean(local?.solved || remote?.client_reported_solved);
      const count = Math.max(local?.attempts ?? 0, remote?.client_attempts ?? 0);
      if (isSolved) {
        solved += 1;
        solvedSet.add(p.slug);
      }
      attempts += count;
    }

    const nextUnsolved = PRACTICE_PROBLEMS.find((p) => !solvedSet.has(p.slug));
    return { solved, attempts, total: PRACTICE_PROBLEMS.length, nextUnsolved };
  }, [drafts, localPractice]);

  const dsaSummary = useMemo(() => {
    const allTopics = DSA_ROADMAP.flatMap((s) => s.topics);
    let completed = 0;
    for (const topic of allTopics) {
      if (topic.practiceSlugs.length === 0) continue;
      const allSolved = topic.practiceSlugs.every((slug) => {
        const local = localPractice[slug];
        const remote = drafts.find((d) => d.problem_slug === slug);
        return Boolean(local?.solved || remote?.client_reported_solved);
      });
      if (allSolved) completed += 1;
    }
    return { completed, total: allTopics.length };
  }, [drafts, localPractice]);

  const sdSummary = useMemo(() => {
    const lessonsDone = sdProgress.completedLessons.filter((id) =>
      (IMPLEMENTED_LESSON_IDS as readonly string[]).includes(id)
    ).length;
    const casesDone = sdProgress.completedCaseStudies.filter((id) =>
      (IMPLEMENTED_CASE_STUDY_IDS as readonly string[]).includes(id)
    ).length;
    const nextLesson = IMPLEMENTED_LESSON_IDS.find(
      (id) => !sdProgress.completedLessons.includes(id)
    );
    return {
      lessonsDone,
      casesDone,
      totalDone: lessonsDone + casesDone,
      totalAvailable:
        IMPLEMENTED_LESSON_IDS.length + IMPLEMENTED_CASE_STUDY_IDS.length,
      nextLesson,
    };
  }, [sdProgress]);

  const interviewSummary = useMemo(() => {
    const reviewed = interviewProgress.reviewedQuestionIds.length;
    const nextQuestion = INTERVIEW_QUESTIONS.find(
      (q) => !interviewProgress.reviewedQuestionIds.includes(q.id)
    );
    return {
      reviewed,
      total: INTERVIEW_QUESTIONS.length,
      mocks: interviewProgress.mockInterviewsCompleted,
      nextQuestion,
    };
  }, [interviewProgress]);

  // Determine Continue Learning destination from latest reliable timestamp
  const continueHref = useMemo(() => {
    const candidates: Array<{ ts: number; href: string }> = [];
    if (recentSubmissions[0]?.created_at) {
      candidates.push({
        ts: Date.parse(recentSubmissions[0].created_at) || 0,
        href: `/practice/${recentSubmissions[0].problem_slug}`,
      });
    }
    if (sdProgress.updatedAt) {
      candidates.push({
        ts: Date.parse(sdProgress.updatedAt) || 0,
        href: "/system-design",
      });
    }
    if (interviewProgress.updatedAt) {
      candidates.push({
        ts: Date.parse(interviewProgress.updatedAt) || 0,
        href: "/interview",
      });
    }
    candidates.sort((a, b) => b.ts - a.ts);
    return candidates[0]?.href ?? "/dsa";
  }, [recentSubmissions, sdProgress.updatedAt, interviewProgress.updatedAt]);

  // Compact real activity list
  const activityFeed = useMemo(() => {
    const items: Array<{
      id: string;
      label: string;
      detail: string;
      href: string;
      ts: number;
      dateStr: string;
    }> = [];

    for (const sub of recentSubmissions.slice(0, 4)) {
      const ts = Date.parse(sub.created_at) || 0;
      items.push({
        id: `sub_${sub.id}`,
        label: t("dashboardLab.activity.submissionLabel"),
        detail: `${sub.problem_slug} · ${sub.client_reported_status}`,
        href: `/practice/${sub.problem_slug}`,
        ts,
        dateStr: sub.created_at,
      });
    }

    for (const prob of savedProblems.slice(0, 3)) {
      const ts = Date.parse(prob.created_at) || 0;
      items.push({
        id: `ai_${prob.id}`,
        label: t("dashboardLab.activity.aiLabel"),
        detail: prob.title,
        href: "/dsa?tab=aiSolver#visualizer",
        ts,
        dateStr: prob.created_at,
      });
    }

    if (sdProgress.updatedAt) {
      items.push({
        id: "sd_latest",
        label: t("dashboardLab.activity.sdLabel"),
        detail: `${sdSummary.totalDone} / ${sdSummary.totalAvailable}`,
        href: "/system-design",
        ts: Date.parse(sdProgress.updatedAt) || 0,
        dateStr: sdProgress.updatedAt,
      });
    }

    if (interviewProgress.updatedAt) {
      items.push({
        id: "int_latest",
        label: t("dashboardLab.activity.interviewLabel"),
        detail: `${interviewSummary.reviewed} / ${interviewSummary.total}`,
        href: "/interview",
        ts: Date.parse(interviewProgress.updatedAt) || 0,
        dateStr: interviewProgress.updatedAt,
      });
    }

    return items.sort((a, b) => b.ts - a.ts).slice(0, 6);
  }, [
    recentSubmissions,
    savedProblems,
    sdProgress.updatedAt,
    sdSummary,
    interviewProgress.updatedAt,
    interviewSummary,
    t,
  ]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    clearStoredLocalUser();
    router.push("/");
    router.refresh();
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header & Continue Learning */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-6">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent-text)]">
            <UserIcon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                {t("dashboardLab.greeting", { name: displayName })}
              </h1>
              <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                {role}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
              {userEmail}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href={continueHref}
            className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{t("dashboardLab.continueLearning")}</span>
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-md border border-rose-500/30 bg-rose-500/10 px-4 py-2 font-mono text-xs font-semibold text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-300"
          >
            <LogOut className="h-4 w-4" />
            <span>{t("dashboardLab.signOut")}</span>
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-emerald-500/20 bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>{t("dashboardLab.stats.codingSolved")}</span>
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-emerald-600">
            {practiceSummary.solved}{" "}
            <span className="text-sm font-normal text-[var(--text-muted)]">
              / {practiceSummary.total}
            </span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            {t("dashboardLab.stats.attemptsCount", {
              count: practiceSummary.attempts,
            })}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <Layers className="h-4 w-4 text-[var(--accent-text)]" />
            <span>{t("dashboardLab.stats.systemDesign")}</span>
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-teal-700 dark:text-teal-300">
            {sdSummary.totalDone}{" "}
            <span className="text-sm font-normal text-[var(--text-muted)]">
              / {sdSummary.totalAvailable}
            </span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            {t("dashboardLab.stats.lessonsAndCases", {
              lessons: sdSummary.lessonsDone,
              cases: sdSummary.casesDone,
            })}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <MessageSquareCode className="h-4 w-4 text-[var(--accent-text)]" />
            <span>{t("dashboardLab.stats.interview")}</span>
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-violet-700 dark:text-violet-300">
            {interviewSummary.reviewed}{" "}
            <span className="text-sm font-normal text-[var(--text-muted)]">
              / {interviewSummary.total}
            </span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
            {t("dashboardLab.stats.mocksCount", {
              count: interviewSummary.mocks,
            })}
          </div>
        </div>

        <div className="rounded-lg border border-cyan-500/20 bg-[var(--bg-surface)] p-5">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <Sparkles className="h-4 w-4 text-sky-700" />
            <span>{t("dashboardLab.stats.savedAi")}</span>
          </div>
          <div className="mt-2 font-mono text-2xl font-bold text-sky-700">
            {savedProblems.length}
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-secondary)]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-sky-700" />
          <span>{t("dashboardLab.rlsNotice")}</span>
        </div>
      </div>

      {/* 5 Module Progress Cards */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          {t("dashboardLab.modulesTitle")}
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* DSA */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <GitBranch className="h-5 w-5 text-[var(--accent-text)]" />
                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {dsaSummary.completed > 0
                    ? t("dashboardLab.modules.dsa.statusActive")
                    : t("dashboardLab.modules.dsa.statusNew")}
                </span>
              </div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {t("dashboardLab.modules.dsa.title")}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                {t("dashboardLab.modules.dsa.metric", {
                  done: dsaSummary.completed,
                  total: dsaSummary.total,
                })}
              </p>
            </div>
            <Link
              href="/dsa"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent-text)]"
            >
              <span>{t("dashboardLab.modules.dsa.cta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Practice */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Code2 className="h-5 w-5 text-emerald-600" />
                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {practiceSummary.attempts > 0
                    ? t("dashboardLab.modules.practice.statusActive")
                    : t("dashboardLab.modules.practice.statusNew")}
                </span>
              </div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {t("dashboardLab.modules.practice.title")}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                {t("dashboardLab.modules.practice.metric", {
                  solved: practiceSummary.solved,
                  total: practiceSummary.total,
                })}
              </p>
            </div>
            <Link
              href="/practice"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent-text)]"
            >
              <span>{t("dashboardLab.modules.practice.cta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Code Viz */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Terminal className="h-5 w-5 text-sky-700" />
                <span className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-sky-700">
                  {t("dashboardLab.modules.codeViz.statusTool")}
                </span>
              </div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {t("dashboardLab.modules.codeViz.title")}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                {t("dashboardLab.modules.codeViz.metric")}
              </p>
            </div>
            <Link
              href="/code-viz"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent-text)]"
            >
              <span>{t("dashboardLab.modules.codeViz.cta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* System Design */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <Layers className="h-5 w-5 text-[var(--accent-text)]" />
                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {sdSummary.totalDone > 0
                    ? t("dashboardLab.modules.systemDesign.statusActive")
                    : t("dashboardLab.modules.systemDesign.statusNew")}
                </span>
              </div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {t("dashboardLab.modules.systemDesign.title")}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                {t("dashboardLab.modules.systemDesign.metric", {
                  done: sdSummary.totalDone,
                  total: sdSummary.totalAvailable,
                })}
              </p>
            </div>
            <Link
              href="/system-design"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent-text)]"
            >
              <span>{t("dashboardLab.modules.systemDesign.cta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Interview */}
          <div className="flex flex-col justify-between rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <MessageSquareCode className="h-5 w-5 text-[var(--accent-text)]" />
                <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                  {interviewSummary.reviewed > 0 || interviewSummary.mocks > 0
                    ? t("dashboardLab.modules.interview.statusActive")
                    : t("dashboardLab.modules.interview.statusNew")}
                </span>
              </div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                {t("dashboardLab.modules.interview.title")}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                {t("dashboardLab.modules.interview.metric", {
                  reviewed: interviewSummary.reviewed,
                  total: interviewSummary.total,
                })}
              </p>
            </div>
            <Link
              href="/interview"
              className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:text-[var(--accent-text)]"
            >
              <span>{t("dashboardLab.modules.interview.cta")}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Recommendations & Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recommendations */}
        <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="mb-4 flex items-center gap-2">
            <Compass className="h-4 w-4 text-[var(--accent-text)]" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              {t("dashboardLab.recommendations.title")}
            </h2>
          </div>

          <div className="space-y-2.5">
            {practiceSummary.nextUnsolved && (
              <Link
                href={`/practice/${practiceSummary.nextUnsolved.slug}`}
                className="flex items-center justify-between gap-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3 text-xs transition hover:border-[var(--accent-border)]"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {t("dashboardLab.recommendations.nextPractice")}
                  </div>
                  <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                    #{practiceSummary.nextUnsolved.id}{" "}
                    {practiceSummary.nextUnsolved.title[lang]}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              </Link>
            )}

            {sdSummary.nextLesson && (
              <Link
                href="/system-design"
                className="flex items-center justify-between gap-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3 text-xs transition hover:border-[var(--accent-border)]"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {t("dashboardLab.recommendations.nextSystemDesign")}
                  </div>
                  <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                    {t(`systemDesignLab.topics.${sdSummary.nextLesson}.title`)}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              </Link>
            )}

            {interviewSummary.nextQuestion && (
              <Link
                href="/interview"
                className="flex items-center justify-between gap-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3 text-xs transition hover:border-[var(--accent-border)]"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                    {t("dashboardLab.recommendations.nextInterview")}
                  </div>
                  <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                    {interviewSummary.nextQuestion.title[lang]}
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
              </Link>
            )}

            {!practiceSummary.nextUnsolved &&
              !sdSummary.nextLesson &&
              !interviewSummary.nextQuestion && (
                <p className="text-xs text-emerald-700">
                  {t("dashboardLab.recommendations.allComplete")}
                </p>
              )}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
            {t("dashboardLab.activity.title")}
          </h2>

          {activityFeed.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              {t("dashboardLab.activity.empty")}
            </p>
          ) : (
            <div className="space-y-2.5">
              {activityFeed.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex items-center justify-between gap-3 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3 text-xs transition hover:border-[var(--border-hairline)]"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-rose-700">
                      {item.label}
                    </div>
                    <div className="mt-0.5 truncate font-medium text-[var(--text-primary)]">
                      {item.detail}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                    {new Date(item.dateStr).toLocaleDateString()}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
