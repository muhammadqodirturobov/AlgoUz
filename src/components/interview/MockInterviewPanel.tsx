"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  Play,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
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

  const matchingPool =
    selectedTracks.length > 0
      ? INTERVIEW_QUESTIONS.filter((q) => selectedTracks.includes(q.track))
      : INTERVIEW_QUESTIONS;

  const startSession = () => {
    const shuffled = [...matchingPool].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, Math.min(questionCount, shuffled.length));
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
      <div className="space-y-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div>
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            {t("interviewLab.mock.setupTitle")}
          </h2>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
            {t("interviewLab.mock.setupNote")}
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3.5 text-xs text-[var(--text-secondary)] sm:grid-cols-3">
          <li>1. {t("interviewLab.mock.step1Hint")}</li>
          <li>2. {t("interviewLab.mock.step2Hint")}</li>
          <li>3. {t("interviewLab.mock.step3Hint")}</li>
        </ol>

        <div className="space-y-2.5">
          <div className="font-mono text-xs font-semibold text-[var(--text-secondary)]">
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
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent-text)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-zinc-600 hover:text-[var(--text-primary)]"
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
              className="mb-1.5 block font-mono text-xs font-semibold text-[var(--text-secondary)]"
            >
              {t("interviewLab.mock.countLabel")}
            </label>
            <select
              id="mock-count"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--text-primary)]"
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={10}>10</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="mock-timer"
              className="mb-1.5 block font-mono text-xs font-semibold text-[var(--text-secondary)]"
            >
              {t("interviewLab.mock.timerLabel")}
            </label>
            <select
              id="mock-timer"
              value={timerSeconds}
              onChange={(e) => setTimerSeconds(Number(e.target.value))}
              className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2.5 text-xs text-[var(--text-primary)]"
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
          className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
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
      <div className="space-y-6 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              {t("interviewLab.mock.summaryTitle")}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {t("interviewLab.mock.summarySubtitle")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPhase("setup")}
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-text)] hover:bg-[var(--accent)]/30"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("interviewLab.mock.restartBtn")}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 p-4">
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {t("interviewLab.mock.ratings.confident")}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
              {confidentCount}
            </div>
          </div>
          <div className="rounded-md border border-amber-500/30 bg-amber-500/10 p-4">
            <div className="text-xs font-medium text-amber-700 dark:text-amber-300">
              {t("interviewLab.mock.ratings.review")}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
              {reviewCount}
            </div>
          </div>
          <div className="rounded-md border border-rose-500/30 bg-rose-500/10 p-4">
            <div className="text-xs font-medium text-rose-700 dark:text-rose-300">
              {t("interviewLab.mock.ratings.missed")}
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[var(--text-primary)]">
              {missedCount}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {sessionQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-4 py-3 text-xs"
            >
              <span className="font-medium text-[var(--text-primary)]">
                {idx + 1}. {q.title[lang]}
              </span>
              <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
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
    <div className="space-y-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      {/* Top Progress & Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--accent-text)]">
          <button
            type="button"
            onClick={() => setPhase("setup")}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t("interviewLab.mock.exitBtn")}</span>
          </button>
          <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 font-semibold">
            {t("interviewLab.mock.questionProgress", {
              current: currentIndex + 1,
              total: sessionQuestions.length,
            })}
          </span>
          <span className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[var(--text-secondary)]">
            {t(`interviewLab.tracks.${currentQuestion.track}.title`)}
          </span>
        </div>

        {timerSeconds > 0 && (
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs text-[var(--text-primary)]">
            <Clock className="h-3.5 w-3.5 text-[var(--accent-text)]" />
            <span>
              {t("interviewLab.mock.timeLeft")}: {formatTime(secondsLeft)}
            </span>
          </div>
        )}
      </div>

      <h2 className="text-lg font-bold text-[var(--text-primary)] sm:text-xl">
        <InlineCodeText text={currentQuestion.title[lang]} />
      </h2>

      <div>
        <label
          htmlFor="mock-answer"
          className="mb-1.5 block font-mono text-xs font-semibold text-[var(--text-secondary)]"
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
          className="w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-sm text-[var(--text-primary)] placeholder-zinc-500 focus:border-[var(--accent)]/70 focus:outline-none"
        />
      </div>

      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="inline-flex items-center gap-2 rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 font-mono text-xs font-semibold text-[var(--accent-text)] hover:bg-[var(--accent)]/30"
        >
          <Eye className="h-4 w-4" />
          <span>{t("interviewLab.mock.revealBtn")}</span>
        </button>
      ) : (
        <div className="space-y-4 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4 text-sm">
          <div>
            <div className="mb-1 font-mono text-xs font-semibold uppercase text-[var(--accent-text)]">
              {t("interviewLab.bank.expectedAnswer")}
            </div>
            <p className="leading-relaxed text-[var(--text-primary)]">
              <InlineCodeText text={currentQuestion.expectedAnswer[lang]} />
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <div className="mb-1 font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                {t("interviewLab.bank.keyConcepts")}
              </div>
              <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                {currentQuestion.keyConcepts[lang].map((kc, idx) => (
                  <li key={idx}>
                    <InlineCodeText text={kc} />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3">
              <div className="mb-1 font-mono text-[11px] font-semibold text-rose-700 dark:text-rose-300">
                {t("interviewLab.bank.commonMistakes")}
              </div>
              <ul className="list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                {currentQuestion.commonMistakes[lang].map((cm, idx) => (
                  <li key={idx}>
                    <InlineCodeText text={cm} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <div className="mb-2 font-mono text-xs font-semibold text-[var(--text-secondary)]">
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
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-zinc-600"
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

      <div className="flex justify-end border-t border-[var(--border-hairline)] pt-4">
        <button
          type="button"
          onClick={handleNextOrFinish}
          className="rounded-md bg-[var(--accent)] px-5 py-2.5 font-mono text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
        >
          {currentIndex + 1 < sessionQuestions.length
            ? t("interviewLab.mock.nextBtn")
            : t("interviewLab.mock.finishBtn")}
        </button>
      </div>
    </div>
  );
}
