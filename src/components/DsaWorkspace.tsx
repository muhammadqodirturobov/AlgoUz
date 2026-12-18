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
      <div className="mb-6 w-full border-b border-[var(--border-hairline)]">
        <nav
          role="tablist"
          aria-label={t.tabs.ariaLabel}
          className="flex gap-1 overflow-x-auto whitespace-nowrap"
        >
          {TAB_IDS.map((id) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`relative shrink-0 whitespace-nowrap px-3.5 py-2.5 font-mono text-xs font-medium transition-colors sm:px-4 sm:text-sm focus:outline-none ${
                  isActive
                    ? "font-semibold text-[var(--text-primary)] after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:bg-[var(--accent)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t.tabs[id]}
              </button>
            );
          })}
        </nav>
      </div>

      {/* ── Active visualizer (focused dark lab canvas) ────────────── */}
      <div className="theme-dark rounded-lg border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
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
    </div>
  );
}

export default function DsaWorkspace() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-[360px] rounded-lg border border-zinc-800 bg-zinc-900/40" />
      }
    >
      <DsaWorkspaceInner />
    </Suspense>
  );
}
