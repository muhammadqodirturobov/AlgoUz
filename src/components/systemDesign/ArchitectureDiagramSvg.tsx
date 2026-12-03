"use client";

import type { Lang } from "@/lib/i18n/config";
import type { DiagramEdge, DiagramNode } from "@/lib/systemDesign/lessons";

const KIND_COLORS: Record<
  DiagramNode["kind"],
  { fill: string; stroke: string; text: string }
> = {
  client: { fill: "#141920", stroke: "#3b82f6", text: "#bae6fd" },
  lb: { fill: "#141920", stroke: "#8b5cf6", text: "#ddd6fe" },
  server: { fill: "#141920", stroke: "#14b8a6", text: "#99f6e4" },
  cache: { fill: "#141920", stroke: "#10b981", text: "#a7f3d0" },
  db: { fill: "#141920", stroke: "#f59e0b", text: "#fde68a" },
  queue: { fill: "#141920", stroke: "#fb7185", text: "#fecdd3" },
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
    <div className="rounded-md border border-[#242933] bg-[#090b0e] p-4">
      {title && (
        <div className="mb-3 font-mono text-xs font-semibold text-zinc-300">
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
              <path d="M0,1 L7,4 L0,7 Z" fill="#71717a" />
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
            const isUpward = y2 < y1;
            const isDownward = y2 > y1;
            const my = isUpward
              ? (y1 + y2) / 2 - 10
              : isDownward
              ? (y1 + y2) / 2 + 16
              : (y1 + y2) / 2 - 8;

            const labelText = edge.label ?? "";
            const pillW = Math.max(40, labelText.length * 6.2 + 10);

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#52525b"
                  strokeWidth="1.5"
                  markerEnd="url(#sd-arrow)"
                />
                {edge.label && (
                  <g>
                    <rect
                      x={mx - pillW / 2}
                      y={my - 10}
                      width={pillW}
                      height={14}
                      rx="3"
                      fill="#090b0e"
                      stroke="#242933"
                      strokeWidth="0.75"
                    />
                    <text
                      x={mx}
                      y={my}
                      textAnchor="middle"
                      fill="#a1a1aa"
                      fontSize="9.5"
                      fontFamily="monospace"
                    >
                      {edge.label}
                    </text>
                  </g>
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
                  rx="6"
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
