"use client";

import React from "react";
import { Layers } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { StackFrameSnapshot } from "@/lib/codeViz/types";

interface CallStackPanelProps {
  frames: StackFrameSnapshot[];
}

export default function CallStackPanel({ frames }: CallStackPanelProps) {
  const { t } = useTranslation("modules");

  // Display top-of-stack first so learners immediately see the active frame
  const orderedFrames = [...frames].reverse();

  return (
    <section className="flex flex-col gap-3 p-4 rounded-lg bg-[#141920] border border-[#252c37]">
      <div className="flex items-center justify-between border-b border-[#252c37] pb-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#10b981]" />
          <h3 className="text-xs font-mono font-semibold uppercase text-zinc-200">
            {t("codeVizLab.callStack.title")}
          </h3>
        </div>
        {frames.length > 0 && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-[#252c37]">
            {frames.length}
          </span>
        )}
      </div>

      {orderedFrames.length === 0 ? (
        <p className="text-xs font-mono text-zinc-500 py-3">
          {t("codeVizLab.callStack.empty")}
        </p>
      ) : (
        <div className="flex flex-col gap-2.5 max-h-[300px] overflow-y-auto pr-1">
          {orderedFrames.map((frame, idx) => {
            const isTop = idx === 0;
            const displayName =
              frame.funcName === "<module>"
                ? t("codeVizLab.callStack.moduleFrame")
                : `${frame.funcName}()`;

            return (
              <div
                key={frame.frameId}
                className={`rounded-md border p-3 flex flex-col gap-2 ${
                  frame.isUnwinding
                    ? "bg-rose-950/30 border-rose-500/40"
                    : isTop
                    ? "bg-[#10b981]/10 border-[#10b981]/40"
                    : "bg-[#090c10] border-[#252c37]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-white">
                    {displayName}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {frame.isUnwinding && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {t("codeVizLab.callStack.unwindingBadge")}
                      </span>
                    )}
                    {isTop && !frame.isUnwinding && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#10b981]/20 text-emerald-300 border border-[#10b981]/30">
                        {t("codeVizLab.callStack.topFrame")}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-zinc-400">
                      {t("codeVizLab.activeLineBadge", { line: frame.line })}
                    </span>
                  </div>
                </div>

                {/* Local Variables */}
                {frame.locals.length === 0 ? (
                  <span className="text-[11px] font-mono text-zinc-500">
                    {t("codeVizLab.callStack.noLocals")}
                  </span>
                ) : (
                  <div className="grid grid-cols-1 gap-1">
                    {frame.locals.map((v) => (
                      <div
                        key={v.name}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-[#141920]/90 border border-[#252c37]/80 font-mono text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-cyan-300 font-semibold truncate">
                            {v.name}
                          </span>
                          <span className="text-[10px] text-zinc-500">
                            {v.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 max-w-[60%]">
                          {v.refId && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                              {t("codeVizLab.callStack.refBadge", {
                                id: v.refId,
                              })}
                            </span>
                          )}
                          <span className="text-zinc-200 truncate">
                            {v.value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Return Value */}
                {frame.returnValue && (
                  <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 font-mono text-xs">
                    <span className="text-emerald-300 font-semibold">
                      {t("codeVizLab.callStack.returnBadge")}
                    </span>
                    <span className="text-emerald-200 truncate">
                      {frame.returnValue.value}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
