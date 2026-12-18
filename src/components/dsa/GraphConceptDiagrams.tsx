"use client";

import { useTranslation } from "react-i18next";

export function GraphTypesDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {[
        {
          id: "undirected",
          title: t("dsaHub.graphsLesson.diagrams.undirected"),
          stroke: "var(--sem-blue)",
          content: (
            <g>
              <line x1="40" y1="36" x2="120" y2="36" stroke="var(--text-muted)" strokeWidth="2" />
              <line x1="40" y1="36" x2="80" y2="96" stroke="var(--text-muted)" strokeWidth="2" />
              <line x1="120" y1="36" x2="80" y2="96" stroke="var(--text-muted)" strokeWidth="2" />
              {[
                [40, 36, "A"],
                [120, 36, "B"],
                [80, 96, "C"],
              ].map(([x, y, lbl]) => (
                <g key={String(lbl)} transform={`translate(${x}, ${y})`}>
                  <circle r="13" fill="var(--sem-blue-soft)" stroke="var(--sem-blue)" strokeWidth="1.8" />
                  <text y="4" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
                    {lbl}
                  </text>
                </g>
              ))}
            </g>
          ),
        },
        {
          id: "directed",
          title: t("dsaHub.graphsLesson.diagrams.directed"),
          stroke: "var(--sem-emerald)",
          content: (
            <g>
              <defs>
                <marker id="diag-arrow" markerWidth="6" markerHeight="6" refX="15" refY="3" orient="auto">
                  <path d="M0,0 L6,3 L0,6 Z" fill="var(--sem-emerald)" />
                </marker>
              </defs>
              <line x1="40" y1="36" x2="120" y2="36" stroke="var(--sem-emerald)" strokeWidth="1.8" markerEnd="url(#diag-arrow)" />
              <line x1="120" y1="36" x2="80" y2="96" stroke="var(--sem-emerald)" strokeWidth="1.8" markerEnd="url(#diag-arrow)" />
              <line x1="80" y1="96" x2="40" y2="36" stroke="var(--sem-emerald)" strokeWidth="1.8" markerEnd="url(#diag-arrow)" />
              {[
                [40, 36, "A"],
                [120, 36, "B"],
                [80, 96, "C"],
              ].map(([x, y, lbl]) => (
                <g key={String(lbl)} transform={`translate(${x}, ${y})`}>
                  <circle r="13" fill="var(--sem-emerald-soft)" stroke="var(--sem-emerald)" strokeWidth="1.8" />
                  <text y="4" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
                    {lbl}
                  </text>
                </g>
              ))}
            </g>
          ),
        },
        {
          id: "weighted",
          title: t("dsaHub.graphsLesson.diagrams.weighted"),
          stroke: "var(--sem-amber)",
          content: (
            <g>
              <line x1="40" y1="36" x2="120" y2="36" stroke="var(--text-muted)" strokeWidth="2" />
              <line x1="40" y1="36" x2="80" y2="96" stroke="var(--text-muted)" strokeWidth="2" />
              <text x="80" y="28" textAnchor="middle" fill="var(--sem-amber)" fontSize="10" fontFamily="monospace" fontWeight="700">
                5
              </text>
              <text x="48" y="72" textAnchor="middle" fill="var(--sem-amber)" fontSize="10" fontFamily="monospace" fontWeight="700">
                2
              </text>
              {[
                [40, 36, "A"],
                [120, 36, "B"],
                [80, 96, "C"],
              ].map(([x, y, lbl]) => (
                <g key={String(lbl)} transform={`translate(${x}, ${y})`}>
                  <circle r="13" fill="var(--sem-amber-soft)" stroke="var(--sem-amber)" strokeWidth="1.8" />
                  <text y="4" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
                    {lbl}
                  </text>
                </g>
              ))}
            </g>
          ),
        },
        {
          id: "disconnected",
          title: t("dsaHub.graphsLesson.diagrams.disconnected"),
          stroke: "var(--sem-teal)",
          content: (
            <g>
              <line x1="36" y1="40" x2="82" y2="86" stroke="var(--text-muted)" strokeWidth="2" />
              {[
                [36, 40, "A"],
                [82, 86, "B"],
                [128, 56, "C"],
              ].map(([x, y, lbl]) => (
                <g key={String(lbl)} transform={`translate(${x}, ${y})`}>
                  <circle r="13" fill="var(--sem-teal-soft)" stroke="var(--sem-teal)" strokeWidth="1.8" />
                  <text y="4" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
                    {lbl}
                  </text>
                </g>
              ))}
            </g>
          ),
        },
      ].map((card) => (
        <div
          key={card.id}
          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3"
        >
          <div className="mb-1 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
            {card.title}
          </div>
          <svg viewBox="0 0 160 120" className="h-auto w-full" role="img" aria-label={card.title}>
            {card.content}
          </svg>
        </div>
      ))}
    </div>
  );
}

export function GraphRepresentationsDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3.5 font-mono text-xs">
        <div className="mb-2 font-semibold text-emerald-700">
          {t("dsaHub.graphsLesson.diagrams.adjListTitle")}
        </div>
        <div className="space-y-1 text-[var(--text-primary)]">
          <div>A: [B, C]</div>
          <div>B: [A, D]</div>
          <div>C: [A, D]</div>
          <div>D: [B, C]</div>
        </div>
      </div>

      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3.5 font-mono text-xs">
        <div className="mb-2 font-semibold text-blue-700">
          {t("dsaHub.graphsLesson.diagrams.adjMatrixTitle")}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-center text-[11px]">
            <thead>
              <tr className="text-[var(--text-muted)]">
                <th></th><th>A</th><th>B</th><th>C</th><th>D</th>
              </tr>
            </thead>
            <tbody className="text-[var(--text-primary)]">
              <tr><td className="font-bold">A</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
              <tr><td className="font-bold">B</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
              <tr><td className="font-bold">C</td><td>1</td><td>0</td><td>0</td><td>1</td></tr>
              <tr><td className="font-bold">D</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3.5 font-mono text-xs">
        <div className="mb-2 font-semibold text-amber-700">
          {t("dsaHub.graphsLesson.diagrams.edgeListTitle")}
        </div>
        <div className="space-y-1 text-[var(--text-primary)]">
          <div>(A, B)</div>
          <div>(A, C)</div>
          <div>(B, D)</div>
          <div>(C, D)</div>
        </div>
      </div>
    </div>
  );
}
