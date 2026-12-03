"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Bot,
  Bug,
  Clock,
  Code2,
  Compass,
  GitCompare,
  Lightbulb,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import type { PracticeProblem } from "@/lib/practice/types";
import type { ActiveStepSnapshot } from "@/components/practice/AlgorithmAnimationPlayer";
import type { TutorAction } from "@/app/api/problem-tutor/route";

interface TutorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: "gemini-live" | "offline-tutor";
  note?: string;
}

interface AiProblemTutorProps {
  problem: PracticeProblem;
  studentCode: string;
  activeStep?: ActiveStepSnapshot | null;
}

export default function AiProblemTutor({
  problem,
  studentCode,
  activeStep = null,
}: AiProblemTutorProps) {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [hintLevel, setHintLevel] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [question, setQuestion] = useState("");

  const actionButtons: Array<{
    action: Exclude<TutorAction, "followup">;
    label: string;
    icon: typeof Lightbulb;
  }> = [
    {
      action: "hint",
      label: t("practiceLab.flagship.tutor.actions.hint", {
        level: Math.min(hintLevel, 3),
      }),
      icon: Lightbulb,
    },
    {
      action: "approach",
      label: t("practiceLab.flagship.tutor.actions.approach"),
      icon: Compass,
    },
    ...(activeStep
      ? [
          {
            action: "explain_step" as const,
            label: t("practiceLab.flagship.tutor.actions.explainStep"),
            icon: Sparkles,
          },
        ]
      : []),
    {
      action: "explain_code",
      label: t("practiceLab.flagship.tutor.actions.explainCode"),
      icon: Code2,
    },
    {
      action: "find_bug",
      label: t("practiceLab.flagship.tutor.actions.findBug"),
      icon: Bug,
    },
    {
      action: "compare_optimal",
      label: t("practiceLab.flagship.tutor.actions.compareOptimal"),
      icon: GitCompare,
    },
    {
      action: "complexity",
      label: t("practiceLab.flagship.tutor.actions.complexity"),
      icon: Clock,
    },
  ];

  const runTutorAction = async (
    action: TutorAction,
    userLabel: string,
    customQuestion?: string
  ) => {
    if (loading) return;
    setErrorMsg(null);
    setLoading(true);

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: userLabel,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);

    const activeHintLevel = action === "hint" ? Math.min(hintLevel, 3) : 1;

    try {
      const res = await fetch("/api/problem-tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
          lang,
          hintLevel: activeHintLevel,
          question: customQuestion,
          studentCode,
          stepContext: activeStep,
          problem: {
            slug: problem.slug,
            title: problem.title[lang],
            statement: problem.statement[lang],
            constraints: problem.constraints[lang],
            functionName: problem.functionName,
            sampleCases: problem.sampleCases.map((sc) => ({
              displayInput: sc.displayInput,
              displayExpected: sc.displayExpected,
            })),
          },
          history: messages.slice(-4).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Tutor request failed");
      }

      if (action === "hint") {
        setHintLevel((prev) => Math.min(prev + 1, 3));
      }

      const assistantMsg: TutorMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: String(data.reply ?? ""),
        provider: data.provider,
        note: data.note,
      };
      setMessages([...nextMessages, assistantMsg]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : t("practiceLab.flagship.tutor.errorFallback")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFollowUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed || loading) return;
    setQuestion("");
    void runTutorAction("followup", trimmed, trimmed);
  };

  return (
    <div className="space-y-4 rounded-lg border border-[#252c37] bg-[#141920] p-4 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#252c37] pb-3.5">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-300">
            <Bot className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
            <span>{t("practiceLab.flagship.tutor.title")}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
            {t("practiceLab.flagship.tutor.subtitle")}
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setHintLevel(1);
              setErrorMsg(null);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-[#252c37] bg-[#141920] px-2.5 py-1 text-[11px] text-zinc-400 transition hover:text-white"
          >
            <Trash2 className="h-3 w-3" />
            <span>{t("practiceLab.flagship.tutor.clear")}</span>
          </button>
        )}
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap gap-2">
        {actionButtons.map(({ action, label, icon: Icon }) => (
          <button
            key={action}
            type="button"
            disabled={loading}
            onClick={() => void runTutorAction(action, label)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#252c37] bg-[#090c10] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-[#10b981]/50 hover:bg-[#059669]/10 hover:text-emerald-200 disabled:opacity-50"
          >
            <Icon className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Conversation Thread */}
      <div className="max-h-[380px] space-y-3 overflow-y-auto rounded-md border border-[#252c37] bg-[#090c10] p-3.5">
        {messages.length === 0 ? (
          <div className="py-8 text-center text-xs text-zinc-500">
            {t("practiceLab.flagship.tutor.emptyState")}
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-md border p-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "ml-6 border-[#10b981]/30 bg-[#10b981]/10 text-zinc-100"
                  : "mr-4 border-[#252c37] bg-[#141920] text-zinc-200"
              }`}
            >
              <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                <span>
                  {msg.role === "user"
                    ? t("practiceLab.flagship.tutor.youLabel")
                    : t("practiceLab.flagship.tutor.tutorLabel")}
                </span>
                {msg.provider && (
                  <span
                    className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 ${
                      msg.provider === "gemini-live"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-[#242933] text-zinc-400"
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    {msg.provider === "gemini-live"
                      ? "Gemini 2.5 Flash"
                      : "AlgoUZ Offline"}
                  </span>
                )}
              </div>
              <p className="whitespace-pre-line">{msg.content}</p>
              {msg.note && (
                <p className="mt-2 border-t border-[#252c37] pt-1.5 text-[11px] text-zinc-500">
                  {msg.note}
                </p>
              )}
            </div>
          ))
        )}

        {loading && (
          <div className="flex items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] p-3 text-xs text-zinc-400">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#10b981]" />
            <span>{t("practiceLab.flagship.tutor.thinking")}</span>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="rounded-md border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Follow-up Input */}
      <form onSubmit={handleFollowUpSubmit} className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={t("practiceLab.flagship.tutor.inputPlaceholder")}
          disabled={loading}
          className="flex-1 rounded-md border border-[#252c37] bg-[#090c10] px-3.5 py-2 text-xs text-white placeholder-zinc-500 focus:border-[#10b981]/70 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          aria-label={t("practiceLab.flagship.tutor.send")}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#10b981] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#059669] disabled:opacity-40"
        >
          <Send className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {t("practiceLab.flagship.tutor.send")}
          </span>
        </button>
      </form>
    </div>
  );
}
