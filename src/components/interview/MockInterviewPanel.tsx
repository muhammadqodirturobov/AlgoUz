"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  Clock,
  Eye,
  Play,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  INTERVIEW_QUESTIONS,
  type InterviewQuestion,
} from "@/lib/interview/questions";
import {
  INTERVIEW_TRACKS,
  type InterviewTrackId,
} from "@/lib/interview/tracks";

type Rating = "confident" | "review" | "missed";
type Phase = "setup" | "active" | "summary";

export default function MockInterviewPanel({
  onCompleteSession,
}: {
  onCompleteSession: (reviewedIds: string[]) => void;
}) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [phase, setPhase] = useState<Phase>("setup");
  const [selectedTracks, setSelectedTracks] = useState<InterviewTrackId[]>([]);
  const [questionCount, setQuestionCount] = useState<number>(5);
  const [timerSeconds, setTimerSeconds] = useState<number>(120);

  const [sessionQuestions, setSessionQuestions] = useState<InterviewQuestion[]>(
    []
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [answerNotes, setAnswerNotes] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState(false);
  const [ratings, setRatings] = useState<Record<string, Rating>>({});

  useEffect(() => {
    if (phase !== "active" || timerSeconds === 0 || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [phase, timerSeconds, secondsLeft]);

  const toggleTrack = (trackId: InterviewTrackId) => {
    setSelectedTracks((prev) =>
      prev.includes(trackId)
        ? prev.filter((tId) => tId !== trackId)
        : [...prev, trackId]
    );
  };

  const startSession = () => {
    const pool =
      selectedTracks.length > 0
        ? INTERVIEW_QUESTIONS.filter((q) => selectedTracks.includes(q.track))
        : INTERVIEW_QUESTIONS;
    const picked = pool.slice(0, Math.min(questionCount, pool.length));
    if (picked.length === 0) return;

    setSessionQuestions(picked);
    setCurrentIndex(0);
    setSecondsLeft(timerSeconds);
    setAnswerNotes({});
    setRevealed(false);
    setRatings({});
    setPhase("active");
  };

  const currentQuestion = sessionQuestions[currentIndex];

  const handleNextOrFinish = () => {
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((i) => i + 1);
      setRevealed(false);
      setSecondsLeft(timerSeconds);
    } else {
      onCompleteSession(sessionQuestions.map((q) => q.id));
      setPhase("summary");
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  if (phase === "setup") {
    return (
      <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div>
          <h2 className="text-xl font-bold text-white">
            {t("interviewLab.mock.setupTitle")}
          </h2>
          <p className="mt-1.5 text-xs text-slate-400">
            {t("interviewLab.mock.setupNote")}
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="font-mono text-xs font-semibold text-slate-300">
            {t("interviewLab.mock.categoriesLabel")}
          </div>
          <div className="flex flex-wrap gap-2">
            {INTERVIEW_TRACKS.map((tr) => {
              const active = selectedTracks.includes(tr.id);
              return (
                <button
                  key={tr.id}
                  type="button"
                  onClick={() => toggleTrack(tr.id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
                    active
                      ? "border-blue-400 bg-blue-600/20 font-semibold text-blue-200"
                      : "border-slate-700 bg-slate-950 text-slate-400 hover:border-slate-600 hover:text-white"
                  }`}
                >
                  {t(`interviewLab.tracks.${tr.id}.title`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="mock-count"
              className="mb-1.5 block font-mono text-xs font-semibold text-slate-300"
            >
              {t("interviewLab.mock.countLabel")}
            </label>
            <select
              id="mock-count"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs text-slate-100"
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="mock-timer"
              className="mb-1.5 block font-mono text-xs font-semibold text-slate-300"
            >
              {t("interviewLab.mock.timerLabel")}
            </label>
            <select
              id="mock-timer"
              value={timerSeconds}
              onChange={(e) => setTimerSeconds(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs text-slate-100"
            >
              <option value={0}>{t("interviewLab.mock.timerOff")}</option>
              <option value={120}>{t("interviewLab.mock.timer2m")}</option>
              <option value={300}>{t("interviewLab.mock.timer5m")}</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={startSession}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <Play className="h-4 w-4" />
          <span>{t("interviewLab.mock.startBtn")}</span>
        </button>
      </div>
    );
  }

  if (phase === "summary") {
    const confidentCount = sessionQuestions.filter(
      (q) => ratings[q.id] === "confident"
    ).length;
    const reviewCount = sessionQuestions.filter(
      (q) => ratings[q.id] === "review"
    ).length;
    const missedCount = sessionQuestions.filter(
      (q) => ratings[q.id] === "missed" || !ratings[q.id]
    ).length;

    return (
      <div className="space-y-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">
              {t("interviewLab.mock.summaryTitle")}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {t("interviewLab.mock.summarySubtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPhase("setup")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/40 bg-blue-600/20 px-4 py-2 font-mono text-xs font-semibold text-blue-200 hover:bg-blue-600/30"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("interviewLab.mock.restartBtn")}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4">
            <div className="text-xs text-emerald-300">
              {t("interviewLab.mock.ratings.confident")}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-white">
              {confidentCount}
            </div>
          </div>
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/30 p-4">
            <div className="text-xs text-amber-300">
              {t("interviewLab.mock.ratings.review")}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-white">
              {reviewCount}
            </div>
          </div>
          <div className="rounded-xl border border-rose-500/30 bg-rose-950/30 p-4">
            <div className="text-xs text-rose-300">
              {t("interviewLab.mock.ratings.missed")}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-white">
              {missedCount}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {sessionQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-xs"
            >
              <span className="font-medium text-slate-200">
                {idx + 1}. {q.title[lang]}
              </span>
              <span className="rounded-md border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                {t(
                  `interviewLab.mock.ratings.${ratings[q.id] ?? "missed"}`
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const currentRating = ratings[currentQuestion.id];

  return (
    <div className="space-y-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
      {/* Top Progress & Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-blue-300">
          <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-semibold">
            {t("interviewLab.mock.questionProgress", {
              current: currentIndex + 1,
              total: sessionQuestions.length,
            })}
          </span>
          <span className="rounded-md border border-slate-700 bg-slate-950 px-2.5 py-1 text-slate-300">
            {t(`interviewLab.tracks.${currentQuestion.track}.title`)}
          </span>
        </div>

        {timerSeconds > 0 && (
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1 font-mono text-xs text-slate-200">
            <Clock className="h-3.5 w-3.5 text-blue-400" />
            <span>
              {t("interviewLab.mock.timeLeft")}: {formatTime(secondsLeft)}
            </span>
          </div>
        )}
      </div>

      <h2 className="text-lg font-bold text-white sm:text-xl">
        {currentQuestion.title[lang]}
      </h2>

      <div>
        <label
          htmlFor="mock-answer"
          className="mb-1.5 block font-mono text-xs font-semibold text-slate-300"
        >
          {t("interviewLab.mock.answerLabel")}
        </label>
        <textarea
          id="mock-answer"
          rows={5}
          value={answerNotes[currentQuestion.id] ?? ""}
          onChange={(e) =>
            setAnswerNotes((prev) => ({
              ...prev,
              [currentQuestion.id]: e.target.value,
            }))
          }
          placeholder={t("interviewLab.mock.answerPlaceholder")}
          className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-sm text-slate-100 placeholder-slate-500 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-600/20 px-4 py-2 font-mono text-xs font-semibold text-blue-200 hover:bg-blue-600/30"
        >
          <Eye className="h-4 w-4" />
          <span>{t("interviewLab.mock.revealBtn")}</span>
        </button>
      ) : (
        <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4 text-sm">
          <div>
            <div className="mb-1 font-mono text-xs font-semibold uppercase text-blue-300">
              {t("interviewLab.bank.expectedAnswer")}
            </div>
            <p className="leading-relaxed text-slate-200">
              {currentQuestion.expectedAnswer[lang]}
            </p>
          </div>

          <div>
            <div className="mb-2 font-mono text-xs font-semibold text-slate-300">
              {t("interviewLab.mock.selfAssessPrompt")}
            </div>
            <div className="flex flex-wrap gap-2">
              {(["confident", "review", "missed"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() =>
                    setRatings((prev) => ({
                      ...prev,
                      [currentQuestion.id]: r,
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                    currentRating === r
                      ? "border-blue-400 bg-blue-600 text-white"
                      : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{t(`interviewLab.mock.ratings.${r}`)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-end border-t border-slate-800 pt-4">
        <button
          type="button"
          onClick={handleNextOrFinish}
          className="rounded-xl bg-blue-600 px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          {currentIndex + 1 < sessionQuestions.length
            ? t("interviewLab.mock.nextBtn")
            : t("interviewLab.mock.finishBtn")}
        </button>
      </div>
    </div>
  );
}
