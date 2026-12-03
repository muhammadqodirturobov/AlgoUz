"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Cpu,
  Layers,
} from "lucide-react";
import ArchitectureBuilder from "@/components/systemDesign/ArchitectureBuilder";
import CaseStudyViewer from "@/components/systemDesign/CaseStudyViewer";
import LessonViewer from "@/components/systemDesign/LessonViewer";
import {
  IMPLEMENTED_CASE_STUDY_IDS,
  IMPLEMENTED_LESSON_IDS,
  SYSTEM_DESIGN_CURRICULUM,
  type SdDifficulty,
} from "@/lib/systemDesign/curriculum";
import { useSystemDesignProgress } from "@/lib/systemDesign/useSystemDesignProgress";

type PlatformTab = "roadmap" | "lessons" | "builder" | "caseStudies";

const DIFFICULTY_STYLES: Record<SdDifficulty, string> = {
  beginner: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  intermediate: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  advanced: "border-rose-500/30 bg-rose-500/10 text-rose-300",
};

export default function SystemDesignPlatform() {
  const { t } = useTranslation("modules");
  const {
    progress,
    user,
    toggleLessonCompleted,
    toggleCaseStudyCompleted,
    markVisited,
  } = useSystemDesignProgress();

  const [activeTab, setActiveTab] = useState<PlatformTab>("roadmap");
  const [activeLessonId, setActiveLessonId] = useState<string>(
    IMPLEMENTED_LESSON_IDS[0]
  );
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string>(
    IMPLEMENTED_CASE_STUDY_IDS[0]
  );

  const stats = useMemo(() => {
    const lessonsDone = progress.completedLessons.filter((id) =>
      (IMPLEMENTED_LESSON_IDS as readonly string[]).includes(id)
    ).length;
    const caseStudiesDone = progress.completedCaseStudies.filter((id) =>
      (IMPLEMENTED_CASE_STUDY_IDS as readonly string[]).includes(id)
    ).length;
    const totalAvailable =
      IMPLEMENTED_LESSON_IDS.length + IMPLEMENTED_CASE_STUDY_IDS.length;

    const nextLesson = IMPLEMENTED_LESSON_IDS.find(
      (id) => !progress.completedLessons.includes(id)
    );
    const nextCase = IMPLEMENTED_CASE_STUDY_IDS.find(
      (id) => !progress.completedCaseStudies.includes(id)
    );
    const nextRecommended = nextLesson
      ? { kind: "lesson" as const, id: nextLesson }
      : nextCase
      ? { kind: "case_study" as const, id: nextCase }
      : null;

    return {
      lessonsDone,
      totalLessons: IMPLEMENTED_LESSON_IDS.length,
      caseStudiesDone,
      totalCaseStudies: IMPLEMENTED_CASE_STUDY_IDS.length,
      overallDone: lessonsDone + caseStudiesDone,
      totalAvailable,
      nextRecommended,
      hasActivity: lessonsDone > 0 || caseStudiesDone > 0,
    };
  }, [progress]);

  const openLesson = (id: string) => {
    setActiveLessonId(id);
    setActiveTab("lessons");
    markVisited(id);
  };

  const openCaseStudy = (id: string) => {
    setActiveCaseStudyId(id);
    setActiveTab("caseStudies");
    markVisited(id);
  };

  return (
    <div className="space-y-8 pb-8">
      {/* Header */}
      <section className="space-y-3 border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-300">
          <Layers className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
          <span>{t("systemDesignLab.badge")}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t("systemDesignLab.title")}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {t("systemDesignLab.subtitle")}
        </p>
      </section>

      {/* Progress Section */}
      <section
        aria-labelledby="sd-progress-heading"
        className="rounded-2xl border border-slate-800 bg-slate-900/50 p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              id="sd-progress-heading"
              className="text-base font-semibold text-white"
            >
              {t("systemDesignLab.progress.title")}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {stats.hasActivity
                ? t("systemDesignLab.progress.activeHint")
                : t("systemDesignLab.progress.emptyHint")}
            </p>
          </div>
          <span className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-[11px] text-slate-300">
            {user
              ? t("systemDesignLab.progress.storageScopeUser")
              : t("systemDesignLab.progress.storageScopeGuest")}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("systemDesignLab.progress.lessonsCompleted")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-white">
              {stats.lessonsDone}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {stats.totalLessons}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("systemDesignLab.progress.caseStudiesCompleted")}
            </div>
            <div className="mt-1 font-mono text-xl font-bold text-emerald-400">
              {stats.caseStudiesDone}{" "}
              <span className="text-sm font-normal text-slate-500">
                / {stats.totalCaseStudies}
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("systemDesignLab.progress.lastVisited")}
            </div>
            <div className="mt-1 truncate font-mono text-xs font-semibold text-slate-200">
              {progress.lastVisitedId
                ? t(`systemDesignLab.topics.${progress.lastVisitedId}.title`)
                : t("systemDesignLab.progress.noneVisited")}
            </div>
          </div>

          <div className="rounded-xl border border-blue-500/20 bg-slate-950/70 px-4 py-3">
            <div className="text-xs text-slate-400">
              {t("systemDesignLab.progress.nextRecommended")}
            </div>
            {stats.nextRecommended ? (
              <button
                type="button"
                onClick={() =>
                  stats.nextRecommended!.kind === "lesson"
                    ? openLesson(stats.nextRecommended!.id)
                    : openCaseStudy(stats.nextRecommended!.id)
                }
                className="mt-1 inline-flex items-center gap-1 text-left font-mono text-xs font-semibold text-blue-300 hover:text-blue-200"
              >
                <span className="truncate">
                  {t(
                    `systemDesignLab.topics.${stats.nextRecommended.id}.title`
                  )}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            ) : (
              <div className="mt-1 font-mono text-xs font-semibold text-emerald-300">
                {t("systemDesignLab.progress.allDone")}
              </div>
            )}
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
            { id: "roadmap", icon: Compass },
            { id: "lessons", icon: BookOpen },
            { id: "builder", icon: Cpu },
            { id: "caseStudies", icon: Layers },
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
              <span>{t(`systemDesignLab.tabs.${id}`)}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      {activeTab === "roadmap" && (
        <div className="space-y-10">
          {SYSTEM_DESIGN_CURRICULUM.map((stage) => (
            <section key={stage.id} className="space-y-4">
              <div className="flex flex-wrap items-baseline gap-3 border-b border-slate-800 pb-3">
                <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs font-bold text-blue-300">
                  0{stage.order}
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {t(`systemDesignLab.stages.${stage.id}.title`)}
                  </h2>
                  <p className="text-xs text-slate-400 sm:text-sm">
                    {t(`systemDesignLab.stages.${stage.id}.description`)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {stage.topics.map((topic) => {
                  const isDone =
                    topic.kind === "lesson"
                      ? progress.completedLessons.includes(topic.id)
                      : topic.kind === "case_study"
                      ? progress.completedCaseStudies.includes(topic.id)
                      : false;

                  return (
                    <article
                      key={topic.id}
                      className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                        topic.kind === "planned"
                          ? "border-slate-800/80 bg-slate-900/30"
                          : "border-slate-800 bg-slate-900/60 hover:border-blue-500/40"
                      }`}
                    >
                      <div>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${DIFFICULTY_STYLES[topic.difficulty]}`}
                            >
                              {t(
                                `systemDesignLab.difficulty.${topic.difficulty}`
                              )}
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {t("systemDesignLab.actions.minutes", {
                                min: topic.estimatedMinutes,
                              })}
                            </span>
                          </div>

                          {isDone ? (
                            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" />
                              {t("systemDesignLab.status.completed")}
                            </span>
                          ) : (
                            <span
                              className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                                topic.kind === "planned"
                                  ? "border-slate-700 bg-slate-800/70 text-slate-400"
                                  : "border-blue-500/30 bg-blue-500/10 text-blue-300"
                              }`}
                            >
                              {t(`systemDesignLab.status.${topic.kind}`)}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-semibold text-white">
                          {t(`systemDesignLab.topics.${topic.id}.title`)}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                          {t(`systemDesignLab.topics.${topic.id}.description`)}
                        </p>
                      </div>

                      <div className="mt-4 border-t border-slate-800/80 pt-3.5">
                        {topic.kind === "lesson" ? (
                          <button
                            type="button"
                            onClick={() => openLesson(topic.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 font-mono text-xs font-medium text-blue-200 transition hover:bg-blue-500/25"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>{t("systemDesignLab.actions.openLesson")}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        ) : topic.kind === "case_study" ? (
                          <button
                            type="button"
                            onClick={() => openCaseStudy(topic.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/25"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            <span>
                              {t("systemDesignLab.actions.openCaseStudy")}
                            </span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        ) : (
                          <span className="font-mono text-[11px] text-slate-500">
                            {t("systemDesignLab.actions.plannedNote")}
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {activeTab === "lessons" && (
        <LessonViewer
          lessonId={activeLessonId}
          onSelectLesson={openLesson}
          completedLessons={progress.completedLessons}
          onToggleCompleted={toggleLessonCompleted}
          onBackToRoadmap={() => setActiveTab("roadmap")}
        />
      )}

      {activeTab === "builder" && <ArchitectureBuilder />}

      {activeTab === "caseStudies" && (
        <CaseStudyViewer
          caseStudyId={activeCaseStudyId}
          onSelectCaseStudy={openCaseStudy}
          completedCaseStudies={progress.completedCaseStudies}
          onToggleCompleted={toggleCaseStudyCompleted}
          onBackToRoadmap={() => setActiveTab("roadmap")}
        />
      )}
    </div>
  );
}
