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
    <section className="flex flex-col gap-3 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-indigo-400" />
          <h3 className="text-xs font-mono font-semibold uppercase text-slate-200">
            {t("codeVizLab.callStack.title")}
          </h3>
        </div>
        {frames.length > 0 && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-slate-300 border border-zinc-700">
            {frames.length}
          </span>
        )}
      </div>

      {orderedFrames.length === 0 ? (
        <p className="text-xs font-mono text-slate-500 py-3">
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
                className={`rounded-xl border p-3 flex flex-col gap-2 ${
                  frame.isUnwinding
                    ? "bg-rose-950/30 border-rose-500/40"
                    : isTop
                    ? "bg-indigo-950/30 border-indigo-500/40"
                    : "bg-zinc-950/80 border-zinc-800"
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
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        {t("codeVizLab.callStack.topFrame")}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-slate-400">
                      {t("codeVizLab.activeLineBadge", { line: frame.line })}
                    </span>
                  </div>
                </div>

                {/* Local Variables */}
                {frame.locals.length === 0 ? (
                  <span className="text-[11px] font-mono text-slate-500">
                    {t("codeVizLab.callStack.noLocals")}
                  </span>
                ) : (
                  <div className="grid grid-cols-1 gap-1">
                    {frame.locals.map((v) => (
                      <div
                        key={v.name}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-zinc-900/90 border border-zinc-800/80 font-mono text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-cyan-300 font-semibold truncate">
                            {v.name}
                          </span>
                          <span className="text-[10px] text-slate-500">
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
                          <span className="text-slate-200 truncate">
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
