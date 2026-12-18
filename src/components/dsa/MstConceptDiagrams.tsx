"use client";

import { useTranslation } from "react-i18next";
import { InlineCodeText } from "@/components/ui/primitives";

export function MstVsShortestPathDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Minimum Spanning Tree */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
          {t("dsaHub.mstLesson.diagrams.mstSideTitle")}
        </div>
        <svg
          viewBox="0 0 320 135"
          className="h-auto w-full"
          role="img"
          aria-label={t("dsaHub.mstLesson.diagrams.mstSideTitle")}
        >
          <line x1="65" y1="70" x2="235" y2="30" stroke="#10b981" strokeWidth="3" />
          <line x1="65" y1="70" x2="235" y2="108" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="235" y1="30" x2="235" y2="108" stroke="#10b981" strokeWidth="3" />

          <text x="145" y="42" fill="#047857" fontSize="11" fontFamily="monospace" fontWeight="700">4</text>
          <text x="145" y="102" fill="#94a3b8" fontSize="10.5" fontFamily="monospace" fontWeight="600">4 (skip)</text>
          <text x="252" y="73" fill="#047857" fontSize="11" fontFamily="monospace" fontWeight="700">1</text>

          {[
            { id: "A", x: 65, y: 70 },
            { id: "B", x: 235, y: 30 },
            { id: "C", x: 235, y: 108 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="17" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-1 font-mono text-[11px] text-emerald-800">
          {t("dsaHub.mstLesson.diagrams.mstSideCaption")}
        </p>
      </div>

      {/* Dijkstra Shortest Path Tree from A */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-700">
          {t("dsaHub.mstLesson.diagrams.sptSideTitle")}
        </div>
        <svg
          viewBox="0 0 320 135"
          className="h-auto w-full"
          role="img"
          aria-label={t("dsaHub.mstLesson.diagrams.sptSideTitle")}
        >
          <line x1="65" y1="70" x2="235" y2="30" stroke="#2563eb" strokeWidth="3" />
          <line x1="65" y1="70" x2="235" y2="108" stroke="#2563eb" strokeWidth="3" />
          <line x1="235" y1="30" x2="235" y2="108" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="4 3" />

          <text x="145" y="42" fill="#1d4ed8" fontSize="11" fontFamily="monospace" fontWeight="700">4</text>
          <text x="145" y="102" fill="#1d4ed8" fontSize="11" fontFamily="monospace" fontWeight="700">4</text>
          <text x="252" y="73" fill="#94a3b8" fontSize="10.5" fontFamily="monospace" fontWeight="600">1</text>

          {[
            { id: "A", x: 65, y: 70 },
            { id: "B", x: 235, y: 30 },
            { id: "C", x: 235, y: 108 },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="17" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-1 font-mono text-[11px] text-blue-800">
          {t("dsaHub.mstLesson.diagrams.sptSideCaption")}
        </p>
      </div>
    </div>
  );
}

export function PrimVsKruskalConceptDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        {t("dsaHub.mstLesson.diagrams.compareTitle")}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-md border border-emerald-500/30 bg-emerald-500/8 p-3 font-mono text-xs">
          <div className="mb-1.5 font-semibold text-emerald-800">
            {t("dsaHub.mstLesson.diagrams.primColLabel")}
          </div>
          <div className="space-y-1 text-[11px] text-[var(--text-primary)]">
            <div><InlineCodeText text={t("dsaHub.mstLesson.diagrams.primStep1")} /></div>
            <div><InlineCodeText text={t("dsaHub.mstLesson.diagrams.primStep2")} /></div>
            <div><InlineCodeText text={t("dsaHub.mstLesson.diagrams.primStep3")} /></div>
          </div>
        </div>

        <div className="rounded-md border border-blue-500/30 bg-blue-500/8 p-3 font-mono text-xs">
          <div className="mb-1.5 font-semibold text-blue-800">
            {t("dsaHub.mstLesson.diagrams.kruskalColLabel")}
          </div>
          <div className="space-y-1 text-[11px] text-[var(--text-primary)]">
            <div><InlineCodeText text={t("dsaHub.mstLesson.diagrams.kruskalStep1")} /></div>
            <div><InlineCodeText text={t("dsaHub.mstLesson.diagrams.kruskalStep2")} /></div>
            <div><InlineCodeText text={t("dsaHub.mstLesson.diagrams.kruskalStep3")} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
