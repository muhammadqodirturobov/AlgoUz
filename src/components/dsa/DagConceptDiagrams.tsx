"use client";

import { useTranslation } from "react-i18next";
import { InlineCodeText } from "@/components/ui/primitives";

export function DagVsCycleDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {/* Valid DAG */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
          <span>{t("dsaHub.topoLesson.diagrams.validDagTitle")}</span>
          <span className="rounded bg-emerald-500/12 px-2 py-0.5 text-[10px]">
            A -&gt; B -&gt; D, A -&gt; C -&gt; D
          </span>
        </div>
        <svg viewBox="0 0 320 140" className="h-auto w-full" role="img" aria-label={t("dsaHub.topoLesson.diagrams.validDagTitle")}>
          <defs>
            <marker id="dvc-arrow-ok" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#10b981" />
            </marker>
          </defs>
          <line x1="48" y1="70" x2="145" y2="34" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#dvc-arrow-ok)" />
          <line x1="48" y1="70" x2="145" y2="106" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#dvc-arrow-ok)" />
          <line x1="145" y1="34" x2="255" y2="70" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#dvc-arrow-ok)" />
          <line x1="145" y1="106" x2="255" y2="70" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#dvc-arrow-ok)" />

          {[
            { id: "A", x: 48, y: 70, indeg: "in=0", fill: "#ecfdf5", stroke: "#10b981", subColor: "#047857" },
            { id: "B", x: 145, y: 34, indeg: "in=1", fill: "#f8fafc", stroke: "#0284c7", subColor: "#0369a1" },
            { id: "C", x: 145, y: 106, indeg: "in=1", fill: "#f8fafc", stroke: "#0284c7", subColor: "#0369a1" },
            { id: "D", x: 255, y: 70, indeg: "in=2", fill: "#f8fafc", stroke: "#64748b", subColor: "#475569" },
          ].map((n) => (
            <g key={n.id}>
              <circle cx={n.x} cy={n.y} r="17" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                {n.id}
              </text>
              <text x={n.x} y={n.y + 28} textAnchor="middle" fill={n.subColor} fontSize="9.5" fontFamily="monospace" fontWeight="600">
                {n.indeg}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-1 font-mono text-[11px] text-emerald-800">
          {t("dsaHub.topoLesson.diagrams.validDagCaption")}
        </p>
      </div>

      {/* Directed Cycle */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-700">
          <span>{t("dsaHub.topoLesson.diagrams.cycleTitle")}</span>
          <span className="rounded bg-rose-500/12 px-2 py-0.5 text-[10px]">
            B -&gt; C -&gt; D -&gt; B
          </span>
        </div>
        <svg viewBox="0 0 320 140" className="h-auto w-full" role="img" aria-label={t("dsaHub.topoLesson.diagrams.cycleTitle")}>
          <defs>
            <marker id="dvc-arrow-gray" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#64748b" />
            </marker>
            <marker id="dvc-arrow-rose" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
              <path d="M0,0 L6,3 L0,6 Z" fill="#e11d48" />
            </marker>
          </defs>
          <line x1="48" y1="70" x2="140" y2="34" stroke="#64748b" strokeWidth="2.2" markerEnd="url(#dvc-arrow-gray)" />
          <line x1="140" y1="34" x2="250" y2="34" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#dvc-arrow-rose)" />
          <line x1="250" y1="34" x2="195" y2="108" stroke="#e11d48" strokeWidth="2.4" markerEnd="url(#dvc-arrow-rose)" />
          <line x1="195" y1="108" x2="140" y2="34" stroke="#e11d48" strokeWidth="2.4" strokeDasharray="4 3" markerEnd="url(#dvc-arrow-rose)" />

          {[
            { id: "A", x: 48, y: 70, indeg: "in=0", isCycle: false },
            { id: "B", x: 140, y: 34, indeg: "in=2", isCycle: true },
            { id: "C", x: 250, y: 34, indeg: "in=1", isCycle: true },
            { id: "D", x: 195, y: 108, indeg: "in=1", isCycle: true },
          ].map((n) => (
            <g key={n.id}>
              <circle
                cx={n.x}
                cy={n.y}
                r="17"
                fill={n.isCycle ? "#fff1f2" : "#f8fafc"}
                stroke={n.isCycle ? "#e11d48" : "#64748b"}
                strokeWidth="2"
              />
              <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#0f172a" fontSize="12" fontFamily="monospace" fontWeight="700">
                {n.id}
              </text>
              <text x={n.x} y={n.y + 28} textAnchor="middle" fill={n.isCycle ? "#be123c" : "#475569"} fontSize="9.5" fontFamily="monospace" fontWeight="600">
                {n.indeg}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-1 font-mono text-[11px] text-rose-800">
          {t("dsaHub.topoLesson.diagrams.cycleCaption")}
        </p>
      </div>
    </div>
  );
}

export function KahnVsDfsDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
        {t("dsaHub.topoLesson.diagrams.kahnVsDfsTitle")}
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-md border border-blue-500/30 bg-blue-500/8 p-3 font-mono text-xs">
          <div className="mb-1.5 font-semibold text-blue-800">
            {t("dsaHub.topoLesson.diagrams.kahnFlowLabel")}
          </div>
          <div className="space-y-1 text-[11px] text-[var(--text-primary)]">
            <div><InlineCodeText text={t("dsaHub.topoLesson.diagrams.kahnStep1")} /></div>
            <div><InlineCodeText text={t("dsaHub.topoLesson.diagrams.kahnStep2")} /></div>
            <div><InlineCodeText text={t("dsaHub.topoLesson.diagrams.kahnStep3")} /></div>
          </div>
        </div>

        <div className="rounded-md border border-amber-500/30 bg-amber-500/8 p-3 font-mono text-xs">
          <div className="mb-1.5 font-semibold text-amber-800">
            {t("dsaHub.topoLesson.diagrams.dfsFlowLabel")}
          </div>
          <div className="space-y-1 text-[11px] text-[var(--text-primary)]">
            <div><InlineCodeText text={t("dsaHub.topoLesson.diagrams.dfsStep1")} /></div>
            <div><InlineCodeText text={t("dsaHub.topoLesson.diagrams.dfsStep2")} /></div>
            <div><InlineCodeText text={t("dsaHub.topoLesson.diagrams.dfsStep3")} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
