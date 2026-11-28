"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import SortingVisualizer from "@/components/SortingVisualizer";
import PathfindingVisualizer from "@/components/PathfindingVisualizer";
import GradientDescentVisualizer from "@/components/GradientDescentVisualizer";
import ProblemExplainer from "@/components/ProblemExplainer";
import { useI18n } from "@/lib/I18nProvider";

export type DsaTab = "sorting" | "pathfinding" | "ml" | "aiSolver";

const TAB_IDS: DsaTab[] = ["sorting", "pathfinding", "ml", "aiSolver"];

function isValidTab(val: string | null): val is DsaTab {
  return (
    val === "sorting" ||
    val === "pathfinding" ||
    val === "ml" ||
    val === "aiSolver"
  );
}

function DsaWorkspaceInner() {
  const { t } = useI18n();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState<DsaTab>(() =>
    isValidTab(tabParam) ? tabParam : "sorting"
  );

  useEffect(() => {
    if (isValidTab(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  return (
    <div className="w-full">
      {/* ── Tab bar ────────────────────────────────────────────────── */}
      <div className="w-full mb-7">
        <nav
          role="tablist"
          aria-label={t.tabs.ariaLabel}
          className="inline-flex gap-1 p-1 rounded-xl bg-zinc-900 border border-zinc-800 flex-wrap"
        >
          {TAB_IDS.map((id) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`
                  px-5 py-2 rounded-lg text-xs sm:text-sm font-mono font-semibold transition-all duration-150
                  focus:outline-none focus:ring-2 focus:ring-indigo-500/50
                  ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/40"
                      : "text-slate-400 hover:text-white hover:bg-zinc-800"
                  }
                `}
              >
                {t.tabs[id]}
              </button>
            );
          })}
        </nav>

        <div className="mt-3 border-b border-zinc-800" />
      </div>

      {/* ── Active visualizer ──────────────────────────────────────── */}
      {activeTab === "sorting" ? (
        <SortingVisualizer />
      ) : activeTab === "pathfinding" ? (
        <PathfindingVisualizer />
      ) : activeTab === "ml" ? (
        <GradientDescentVisualizer />
      ) : (
        <ProblemExplainer />
      )}
    </div>
  );
}

export default function DsaWorkspace() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[360px] rounded-2xl border border-zinc-800 bg-zinc-900/40" />
      }
    >
      <DsaWorkspaceInner />
    </Suspense>
  );
}
