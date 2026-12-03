"use client";

import type { Lang } from "@/lib/i18n/config";
import type { DiagramEdge, DiagramNode } from "@/lib/systemDesign/lessons";

const KIND_COLORS: Record<
  DiagramNode["kind"],
  { fill: string; stroke: string; text: string }
> = {
  client: { fill: "#0f172a", stroke: "#3b82f6", text: "#93c5fd" },
  lb: { fill: "#0f172a", stroke: "#06b6d4", text: "#67e8f9" },
  server: { fill: "#0f172a", stroke: "#6366f1", text: "#c7d2fe" },
  cache: { fill: "#0f172a", stroke: "#10b981", text: "#6ee7b7" },
  db: { fill: "#0f172a", stroke: "#f59e0b", text: "#fcd34d" },
  queue: { fill: "#0f172a", stroke: "#a855f7", text: "#d8b4fe" },
};

export default function ArchitectureDiagramSvg({
  nodes,
  edges,
  lang,
  title,
}: {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  lang: Lang;
  title?: string;
}) {
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const boxW = 112;
  const boxH = 40;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
      {title && (
        <div className="mb-3 font-mono text-xs font-semibold text-slate-300">
          {title}
        </div>
      )}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 620 190"
          className="h-auto w-full min-w-[300px]"
          role="img"
          aria-label={title || "Architecture diagram"}
        >
          <defs>
            <marker
              id="sd-arrow"
              markerWidth="8"
              markerHeight="8"
              refX="7"
              refY="4"
              orient="auto"
            >
              <path d="M0,1 L7,4 L0,7 Z" fill="#64748b" />
            </marker>
          </defs>

          {edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const x1 = from.x + boxW;
            const y1 = from.y + boxH / 2;
            const x2 = to.x;
            const y2 = to.y + boxH / 2;
            const mx = (x1 + x2) / 2;
            const my = (y1 + y2) / 2 - 6;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#475569"
                  strokeWidth="1.75"
                  markerEnd="url(#sd-arrow)"
                />
                {edge.label && (
                  <text
                    x={mx}
                    y={my}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {nodes.map((node) => {
            const c = KIND_COLORS[node.kind];
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect
                  width={boxW}
                  height={boxH}
                  rx="8"
                  fill={c.fill}
                  stroke={c.stroke}
                  strokeWidth="1.5"
                />
                <text
                  x={boxW / 2}
                  y={boxH / 2 + 4}
                  textAnchor="middle"
                  fill={c.text}
                  fontSize="11"
                  fontFamily="monospace"
                  fontWeight="600"
                >
                  {node.label[lang]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
