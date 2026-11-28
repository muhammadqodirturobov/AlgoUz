"use client";

import React from "react";
import { Database } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { HeapObject } from "@/lib/codeViz/types";

interface MemoryHeapPanelProps {
  heap: Record<string, HeapObject>;
}

export default function MemoryHeapPanel({ heap }: MemoryHeapPanelProps) {
  const { t } = useTranslation("modules");
  const objects = Object.values(heap);

  return (
    <section className="flex flex-col gap-3 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-mono font-semibold uppercase text-slate-200">
            {t("codeVizLab.heap.title")}
          </h3>
        </div>
        {objects.length > 0 && (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-slate-300 border border-zinc-700">
            {objects.length}
          </span>
        )}
      </div>

      {objects.length === 0 ? (
        <p className="text-xs font-mono text-slate-500 py-3">
          {t("codeVizLab.heap.empty")}
        </p>
      ) : (
        <div className="flex flex-col gap-2.5 max-h-[260px] overflow-y-auto pr-1">
          {objects.map((obj) => (
            <div
              key={obj.id}
              className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-3 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between gap-2 font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    {t("codeVizLab.heap.refLabel", { id: obj.id })}
                  </span>
                  <span className="text-xs font-semibold text-cyan-300">
                    {obj.type}
                  </span>
                </div>
                {obj.truncated && (
                  <span className="text-[10px] text-slate-500">
                    {t("codeVizLab.heap.truncatedNote")}
                  </span>
                )}
              </div>

              {obj.entries && obj.entries.length > 0 ? (
                <div className="flex flex-wrap gap-1.5">
                  {obj.entries.map((entry, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-[11px]"
                    >
                      {entry.key !== undefined && (
                        <span className="text-slate-500">{entry.key}:</span>
                      )}
                      <span className="text-slate-200">{entry.value}</span>
                      {entry.refId && (
                        <span className="text-[9px] text-amber-400">
                          → #{entry.refId}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-xs font-mono text-slate-300 break-all">
                  {obj.repr}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
