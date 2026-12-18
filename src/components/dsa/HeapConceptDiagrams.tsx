"use client";

import { useTranslation } from "react-i18next";

export function HeapArrayTreeMappingDiagram() {
  const { t } = useTranslation("modules");

  const sample = [
    { idx: 0, val: 7, x: 300, y: 36, parent: null as number | null },
    { idx: 1, val: 12, x: 170, y: 108, parent: 0 },
    { idx: 2, val: 9, x: 430, y: 108, parent: 0 },
    { idx: 3, val: 35, x: 105, y: 180, parent: 1 },
    { idx: 4, val: 25, x: 235, y: 180, parent: 1 },
    { idx: 5, val: 18, x: 365, y: 180, parent: 2 },
  ];

  return (
    <div className="space-y-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
          {t("dsaHub.heapsLesson.diagrams.mappingTitle")}
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-emerald)]" />
            {t("dsaHub.heapsLesson.diagrams.minRootTag")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-amber)]" />
            i = 1
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-blue)]" />
            2i+1, 2i+2
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 600 220"
        className="h-auto w-full"
        role="img"
        aria-label={t("dsaHub.heapsLesson.diagrams.mappingTitle")}
      >
        {sample.map((node) => {
          if (node.parent === null) return null;
          const p = sample[node.parent];
          return (
            <line
              key={`edge-${node.idx}`}
              x1={p.x}
              y1={p.y}
              x2={node.x}
              y2={node.y}
              stroke="var(--text-muted)"
              strokeWidth="2"
            />
          );
        })}

        {sample.map((node) => {
          const stroke =
            node.idx === 0
              ? "var(--sem-emerald)"
              : node.idx === 1
              ? "var(--sem-amber)"
              : node.idx === 3 || node.idx === 4
              ? "var(--sem-blue)"
              : "var(--border-hairline)";
          const fill =
            node.idx === 0
              ? "var(--sem-emerald-soft)"
              : node.idx === 1
              ? "var(--sem-amber-soft)"
              : node.idx === 3 || node.idx === 4
              ? "var(--sem-blue-soft)"
              : "var(--bg-surface)";

          return (
            <g key={`n-${node.idx}`} transform={`translate(${node.x}, ${node.y})`}>
              <circle r="21" fill={fill} stroke={stroke} strokeWidth="2" />
              <text
                y="4"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="13"
                fontFamily="monospace"
                fontWeight="700"
              >
                {node.val}
              </text>
              <text
                y="-26"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="10"
                fontFamily="monospace"
              >
                [{node.idx}]
              </text>
            </g>
          );
        })}
      </svg>

      {/* Array Row */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {sample.map((node) => (
          <div
            key={`cell-${node.idx}`}
            className={`rounded-md border px-2 py-1.5 text-center font-mono text-xs ${
              node.idx === 0
                ? "border-[var(--sem-emerald)] bg-[var(--sem-emerald-soft)]"
                : node.idx === 1
                ? "border-[var(--sem-amber)] bg-[var(--sem-amber-soft)]"
                : node.idx === 3 || node.idx === 4
                ? "border-[var(--sem-blue)] bg-[var(--sem-blue-soft)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
            }`}
          >
            <div className="text-[10px] text-[var(--text-muted)]">heap[{node.idx}]</div>
            <div className="font-bold text-[var(--text-primary)]">{node.val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BottomUpBuildHeapCostDiagram() {
  const { t } = useTranslation("modules");

  const tiers = [
    {
      levelKey: "rootTier",
      nodes: "1",
      swaps: "<= h swaps",
      pct: 18,
      tone: "border-rose-500/40 bg-rose-500/10 text-rose-800",
    },
    {
      levelKey: "midTier",
      nodes: "n / 8 .. n / 4",
      swaps: "1 - 2 swaps",
      pct: 48,
      tone: "border-amber-500/40 bg-amber-500/10 text-amber-800",
    },
    {
      levelKey: "leafTier",
      nodes: "n / 2 (leaves)",
      swaps: "0 swaps",
      pct: 100,
      tone: "border-emerald-500/40 bg-emerald-500/10 text-emerald-800",
    },
  ] as const;

  return (
    <div className="space-y-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <div className="font-mono text-xs font-semibold text-[var(--text-primary)]">
        {t("dsaHub.heapsLesson.diagrams.tierTitle")}
      </div>
      <div className="space-y-2">
        {tiers.map((tier) => (
          <div
            key={tier.levelKey}
            className="grid grid-cols-1 items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-sunken)] px-3 py-2 text-xs sm:grid-cols-12"
          >
            <span className="font-mono font-semibold text-[var(--text-primary)] sm:col-span-4">
              {t(`dsaHub.heapsLesson.diagrams.${tier.levelKey}`)} ({tier.nodes})
            </span>
            <div className="sm:col-span-5">
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
                <div
                  className="h-full rounded-full bg-[var(--accent)]"
                  style={{ width: `${tier.pct}%` }}
                />
              </div>
            </div>
            <span
              className={`inline-flex justify-center rounded border px-2 py-0.5 font-mono text-[11px] font-semibold sm:col-span-3 ${tier.tone}`}
            >
              {tier.swaps}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
