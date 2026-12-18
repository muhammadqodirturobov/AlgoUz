"use client";

import { useTranslation } from "react-i18next";

export function TreeAnatomyDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
          {t("dsaHub.binaryTreesLesson.diagrams.anatomyTitle")}
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-emerald)]" />
            {t("dsaHub.binaryTreesLesson.diagrams.rootLabel")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-blue)]" />
            {t("dsaHub.binaryTreesLesson.diagrams.internalLabel")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-amber)]" />
            {t("dsaHub.binaryTreesLesson.diagrams.leafLabel")}
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 640 245"
        className="h-auto w-full"
        role="img"
        aria-label={t("dsaHub.binaryTreesLesson.diagrams.anatomyTitle")}
      >
        {/* Depth markers on right */}
        {[
          { y: 42, depth: 0 },
          { y: 118, depth: 1 },
          { y: 196, depth: 2 },
        ].map((lvl) => (
          <g key={lvl.depth}>
            <line
              x1="70"
              y1={lvl.y}
              x2="560"
              y2={lvl.y}
              stroke="var(--border-hairline)"
              strokeDasharray="4 4"
            />
            <text
              x="568"
              y={lvl.y + 4}
              fill="var(--text-muted)"
              fontSize="10.5"
              fontFamily="monospace"
            >
              depth={lvl.depth}
            </text>
          </g>
        ))}

        {/* Edges */}
        <line x1="280" y1="42" x2="170" y2="118" stroke="var(--text-muted)" strokeWidth="2" />
        <line x1="280" y1="42" x2="390" y2="118" stroke="var(--text-muted)" strokeWidth="2" />
        <line x1="170" y1="118" x2="115" y2="196" stroke="var(--text-muted)" strokeWidth="2" />
        <line x1="170" y1="118" x2="225" y2="196" stroke="var(--text-muted)" strokeWidth="2" />
        <line x1="390" y1="118" x2="335" y2="196" stroke="var(--text-muted)" strokeWidth="2" />

        {/* Sibling bracket between 20 and 40 */}
        <path
          d="M 115 224 L 115 232 L 225 232 L 225 224"
          fill="none"
          stroke="var(--sem-blue)"
          strokeWidth="1.3"
        />
        <text
          x="170"
          y="243"
          textAnchor="middle"
          fill="var(--sem-blue)"
          fontSize="10"
          fontFamily="monospace"
          fontWeight="700"
        >
          {t("dsaHub.binaryTreesLesson.diagrams.siblingsTag")}
        </text>

        {/* Edge annotation */}
        <text
          x="352"
          y="74"
          fill="var(--text-secondary)"
          fontSize="10"
          fontFamily="monospace"
        >
          {t("dsaHub.binaryTreesLesson.diagrams.edgeTag")}
        </text>

        {/* Root 50 */}
        <g transform="translate(280, 42)">
          <circle r="21" fill="var(--sem-emerald-soft)" stroke="var(--sem-emerald)" strokeWidth="2" />
          <text y="5" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">
            50
          </text>
          <text x="-30" y="-12" textAnchor="end" fill="var(--sem-emerald)" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            root
          </text>
        </g>

        {/* Internal 30 & 70 */}
        <g transform="translate(170, 118)">
          <circle r="20" fill="var(--sem-blue-soft)" stroke="var(--sem-blue)" strokeWidth="2" />
          <text y="5" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">
            30
          </text>
          <text x="-26" y="4" textAnchor="end" fill="var(--sem-blue)" fontSize="10" fontFamily="monospace">
            parent
          </text>
        </g>
        <g transform="translate(390, 118)">
          <circle r="20" fill="var(--sem-blue-soft)" stroke="var(--sem-blue)" strokeWidth="2" />
          <text y="5" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">
            70
          </text>
          <text x="26" y="4" fill="var(--text-secondary)" fontSize="10" fontFamily="monospace">
            height=1
          </text>
        </g>

        {/* Leaves 20, 40, 65 */}
        {[
          { x: 115, val: 20 },
          { x: 225, val: 40 },
          { x: 335, val: 65 },
        ].map((leaf) => (
          <g key={leaf.val} transform={`translate(${leaf.x}, 196)`}>
            <circle r="19" fill="var(--sem-amber-soft)" stroke="var(--sem-amber)" strokeWidth="1.8" />
            <text y="5" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">
              {leaf.val}
            </text>
          </g>
        ))}

        {/* Height callout on left */}
        <text
          x="18"
          y="46"
          fill="var(--text-secondary)"
          fontSize="10.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          height = 2
        </text>
      </svg>
    </div>
  );
}

export function TreeShapesAndArrayDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            id: "full",
            label: t("dsaHub.binaryTreesLesson.diagrams.fullTitle"),
            edges: [
              [80, 24, 46, 62],
              [80, 24, 114, 62],
              [46, 62, 26, 102],
              [46, 62, 66, 102],
            ],
            nodes: [
              [80, 24],
              [46, 62],
              [114, 62],
              [26, 102],
              [66, 102],
            ],
            stroke: "var(--sem-blue)",
          },
          {
            id: "complete",
            label: t("dsaHub.binaryTreesLesson.diagrams.completeTitle"),
            edges: [
              [80, 24, 46, 62],
              [80, 24, 114, 62],
              [46, 62, 28, 102],
              [46, 62, 64, 102],
              [114, 62, 98, 102],
            ],
            nodes: [
              [80, 24],
              [46, 62],
              [114, 62],
              [28, 102],
              [64, 102],
              [98, 102],
            ],
            stroke: "var(--sem-emerald)",
          },
          {
            id: "balanced",
            label: t("dsaHub.binaryTreesLesson.diagrams.balancedTitle"),
            edges: [
              [80, 24, 46, 62],
              [80, 24, 114, 62],
              [46, 62, 28, 102],
              [114, 62, 98, 102],
            ],
            nodes: [
              [80, 24],
              [46, 62],
              [114, 62],
              [28, 102],
              [98, 102],
            ],
            stroke: "var(--sem-teal)",
          },
          {
            id: "skewed",
            label: t("dsaHub.binaryTreesLesson.diagrams.skewedTitle"),
            edges: [
              [40, 22, 68, 52],
              [68, 52, 96, 82],
              [96, 82, 124, 110],
            ],
            nodes: [
              [40, 22],
              [68, 52],
              [96, 82],
              [124, 110],
            ],
            stroke: "var(--sem-amber)",
          },
        ].map((shape) => (
          <div
            key={shape.id}
            className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3"
          >
            <div className="mb-1.5 font-mono text-[11px] font-semibold text-[var(--text-primary)]">
              {shape.label}
            </div>
            <svg viewBox="0 0 160 124" className="h-auto w-full" role="img" aria-label={shape.label}>
              {shape.edges.map(([x1, y1, x2, y2], idx) => (
                <line
                  key={idx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="var(--text-muted)"
                  strokeWidth="1.6"
                />
              ))}
              {shape.nodes.map(([cx, cy], idx) => (
                <circle
                  key={idx}
                  cx={cx}
                  cy={cy}
                  r="10"
                  fill="var(--bg-surface)"
                  stroke={shape.stroke}
                  strokeWidth="2"
                />
              ))}
            </svg>
          </div>
        ))}
      </div>

      {/* Array Index Representation */}
      <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
            {t("dsaHub.binaryTreesLesson.diagrams.arrayMapTitle")}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            left = 2i + 1 | right = 2i + 2 | parent = (i - 1) // 2
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {[50, 30, 70, 20, 40, 65].map((val, idx) => (
            <div
              key={idx}
              className={`rounded-md border px-2.5 py-2 text-center font-mono text-xs ${
                idx === 1
                  ? "border-[var(--sem-amber)] bg-[var(--sem-amber-soft)]"
                  : idx === 3 || idx === 4
                  ? "border-[var(--sem-blue)] bg-[var(--sem-blue-soft)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              }`}
            >
              <div className="text-[10px] text-[var(--text-muted)]">[{idx}]</div>
              <div className="font-bold text-[var(--text-primary)]">{val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
