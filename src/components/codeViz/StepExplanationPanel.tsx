"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { TraceStep } from "@/lib/codeViz/types";

interface StepExplanationPanelProps {
  step: TraceStep | null;
}

export default function StepExplanationPanel({
  step,
}: StepExplanationPanelProps) {
  const { t } = useTranslation("modules");

  if (!step) {
    return (
      <div className="flex items-start gap-3 px-4 py-3.5 rounded-lg border border-[#252c37] bg-[#141920]">
        <ChevronRight className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
          {t("codeVizLab.stepExpl.idlePrompt")}
        </p>
      </div>
    );
  }

  const topFrame = step.callStack[step.callStack.length - 1];
  const funcName = topFrame?.funcName || "<module>";

  let eventLabel = t("codeVizLab.stepExpl.eventLine");
  let badgeClass =
    "bg-[#10b981]/12 text-rose-300 border-[#10b981]/30";
  let description = t("codeVizLab.stepExpl.descLine", {
    func: funcName,
    line: step.line,
  });

  if (step.event === "call") {
    eventLabel = t("codeVizLab.stepExpl.eventCall");
    badgeClass = "bg-cyan-500/15 text-cyan-300 border-cyan-500/30";
    description = t("codeVizLab.stepExpl.descCall", {
      func: funcName,
      line: step.line,
    });
  } else if (step.event === "return") {
    eventLabel = t("codeVizLab.stepExpl.eventReturn");
    badgeClass = "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    description = t("codeVizLab.stepExpl.descReturn", {
      func: funcName,
      line: step.line,
      val: topFrame?.returnValue?.value ?? "None",
    });
  } else if (step.event === "exception") {
    eventLabel = t("codeVizLab.stepExpl.eventException");
    badgeClass = "bg-rose-500/15 text-rose-300 border-rose-500/30";
    description = t("codeVizLab.stepExpl.descException", {
      type: step.error?.type ?? "Exception",
      msg: step.error?.message ?? "",
      line: step.line,
    });
  }

  return (
    <div className="flex flex-col gap-2 px-4 py-3.5 rounded-lg border border-[#252c37] bg-[#141920]/70">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
          {t("codeVizLab.stepExpl.title")}
        </span>
        <span
          className={`text-[10px] font-mono px-2 py-0.5 rounded border ${badgeClass}`}
        >
          {eventLabel}
        </span>
      </div>

      <div className="flex items-start gap-2.5">
        <ChevronRight className="w-4 h-4 text-[#10b981] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-mono">
          {description}
        </p>
      </div>
    </div>
  );
}
