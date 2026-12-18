"use client";

import { useTranslation } from "react-i18next";
import { InlineCodeText } from "@/components/ui/primitives";

export function RelaxationConceptDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
        <InlineCodeText text={t("dsaHub.shortestPathsLesson.diagrams.relaxTitle")} />
      </div>
      <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12">
        <div className="md:col-span-7">
          <svg
            viewBox="0 0 380 140"
            className="h-auto w-full"
            role="img"
            aria-label={t("dsaHub.shortestPathsLesson.diagrams.relaxTitle")}
          >
            <defs>
              <marker id="sp-arrow-ok" markerWidth="6" markerHeight="6" refX="16" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#10b981" />
              </marker>
              <marker id="sp-arrow-stale" markerWidth="6" markerHeight="6" refX="16" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#94a3b8" />
              </marker>
            </defs>

            <line x1="55" y1="70" x2="185" y2="30" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#sp-arrow-stale)" />
            <line x1="55" y1="70" x2="185" y2="110" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sp-arrow-ok)" />
            <line x1="185" y1="110" x2="185" y2="30" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sp-arrow-ok)" />
            <line x1="185" y1="30" x2="325" y2="70" stroke="#10b981" strokeWidth="2.4" markerEnd="url(#sp-arrow-ok)" />

            <text x="115" y="40" fill="#64748b" fontSize="10" fontFamily="monospace" fontWeight="700">w=4</text>
            <text x="115" y="106" fill="#047857" fontSize="10" fontFamily="monospace" fontWeight="700">w=2</text>
            <text x="200" y="74" fill="#047857" fontSize="10" fontFamily="monospace" fontWeight="700">w=1</text>
            <text x="260" y="42" fill="#047857" fontSize="10" fontFamily="monospace" fontWeight="700">w=3</text>

            {[
              { id: "A", x: 55, y: 70, dist: "d=0", fill: "#ecfdf5", stroke: "#10b981", dColor: "#047857" },
              { id: "B", x: 185, y: 30, dist: "4->3", fill: "#ecfdf5", stroke: "#10b981", dColor: "#047857" },
              { id: "C", x: 185, y: 110, dist: "d=2", fill: "#eff6ff", stroke: "#0284c7", dColor: "#0369a1" },
              { id: "D", x: 325, y: 70, dist: "d=6", fill: "#ecfdf5", stroke: "#10b981", dColor: "#047857" },
            ].map((n) => (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r="17" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                  {n.id}
                </text>
                <text x={n.x} y={n.y + 27} textAnchor="middle" fill={n.dColor} fontSize="9.5" fontFamily="monospace" fontWeight="700">
                  {n.dist}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="space-y-1.5 font-mono text-[11px] text-[var(--text-primary)] md:col-span-5">
          <div><InlineCodeText text={t("dsaHub.shortestPathsLesson.diagrams.relaxStep1")} /></div>
          <div><InlineCodeText text={t("dsaHub.shortestPathsLesson.diagrams.relaxStep2")} /></div>
          <div><InlineCodeText text={t("dsaHub.shortestPathsLesson.diagrams.relaxStep3")} /></div>
        </div>
      </div>
    </div>
  );
}

export function NegativeEdgeVsCycleDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Why Dijkstra fails on negative edge */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-800">
          <span>{t("dsaHub.shortestPathsLesson.diagrams.negEdgeTitle")}</span>
        </div>
        <svg viewBox="0 0 320 135" className="h-auto w-full" role="img" aria-label={t("dsaHub.shortestPathsLesson.diagrams.negEdgeTitle")}>
          <defs>
            <marker id="nec-arrow-gray" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#64748b" />
            </marker>
            <marker id="nec-arrow-amber" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#d97706" />
            </marker>
          </defs>
          <line x1="50" y1="68" x2="165" y2="30" stroke="#64748b" strokeWidth="2.2" markerEnd="url(#nec-arrow-gray)" />
          <line x1="50" y1="68" x2="265" y2="105" stroke="#64748b" strokeWidth="2.2" markerEnd="url(#nec-arrow-gray)" />
          <line x1="165" y1="30" x2="265" y2="105" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#nec-arrow-amber)" />

          <text x="102" y="42" fill="#334155" fontSize="10" fontFamily="monospace" fontWeight="700">+5</text>
          <text x="148" y="102" fill="#334155" fontSize="10" fontFamily="monospace" fontWeight="700">+2</text>
          <text x="225" y="60" fill="#b45309" fontSize="10.5" fontFamily="monospace" fontWeight="700">-6</text>

          {[
            { id: "A", x: 50, y: 68, sub: "d=0", border: "#64748b", fill: "#f8fafc" },
            { id: "B", x: 165, y: 30, sub: "d=5", border: "#64748b", fill: "#f8fafc" },
            { id: "C", x: 265, y: 105, sub: "2 vs -1", border: "#d97706", fill: "#fffbeb" },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="17" fill={n.fill} stroke={n.border} strokeWidth="2" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                {n.id}
              </text>
              <text x={n.x} y={n.y + 27} textAnchor="middle" fill="#475569" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                {n.sub}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-1 font-mono text-[11px] text-amber-900">
          {t("dsaHub.shortestPathsLesson.diagrams.negEdgeCaption")}
        </p>
      </div>

      {/* Negative Cycle */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-700">
          <span>{t("dsaHub.shortestPathsLesson.diagrams.negCycleTitle")}</span>
        </div>
        <svg viewBox="0 0 320 135" className="h-auto w-full" role="img" aria-label={t("dsaHub.shortestPathsLesson.diagrams.negCycleTitle")}>
          <defs>
            <marker id="nec-arrow-g2" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#64748b" />
            </marker>
            <marker id="nec-arrow-rose" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#e11d48" />
            </marker>
          </defs>
          <line x1="45" y1="68" x2="135" y2="30" stroke="#64748b" strokeWidth="2.2" markerEnd="url(#nec-arrow-g2)" />
          <line x1="135" y1="30" x2="250" y2="30" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#nec-arrow-rose)" />
          <line x1="250" y1="30" x2="195" y2="104" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#nec-arrow-rose)" />
          <line x1="195" y1="104" x2="135" y2="30" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="4 3" markerEnd="url(#nec-arrow-rose)" />

          <text x="82" y="42" fill="#475569" fontSize="10" fontFamily="monospace" fontWeight="700">+2</text>
          <text x="192" y="22" fill="#be123c" fontSize="10" fontFamily="monospace" fontWeight="700">+3</text>
          <text x="234" y="75" fill="#be123c" fontSize="10" fontFamily="monospace" fontWeight="700">-7</text>
          <text x="148" y="75" fill="#be123c" fontSize="10" fontFamily="monospace" fontWeight="700">+1</text>

          {[
            { id: "A", x: 45, y: 68, cyc: false },
            { id: "B", x: 135, y: 30, cyc: true },
            { id: "C", x: 250, y: 30, cyc: true },
            { id: "D", x: 195, y: 104, cyc: true },
          ].map((n) => (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r="17"
                fill={n.cyc ? "#fff1f2" : "#f8fafc"}
                stroke={n.cyc ? "#e11d48" : "#64748b"}
                strokeWidth="2"
              />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                {n.id}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-1 font-mono text-[11px] text-rose-800">
          {t("dsaHub.shortestPathsLesson.diagrams.negCycleCaption")}
        </p>
      </div>
    </div>
  );
}
