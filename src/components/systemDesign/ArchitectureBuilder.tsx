"use client";

import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Link2,
  Play,
  Plus,
  Trash2,
  RotateCcw,
} from "lucide-react";

export type ComponentKind = "client" | "lb" | "server" | "cache" | "db" | "queue";

interface BuilderNode {
  id: string;
  kind: ComponentKind;
  x: number;
  y: number;
}

interface BuilderEdge {
  id: string;
  from: string;
  to: string;
}

const COMPONENT_KINDS: ComponentKind[] = [
  "client",
  "lb",
  "server",
  "cache",
  "db",
  "queue",
];

const KIND_STYLES: Record<ComponentKind, string> = {
  client: "#3b82f6",
  lb: "#06b6d4",
  server: "#6366f1",
  cache: "#10b981",
  db: "#f59e0b",
  queue: "#a855f7",
};

const EXAMPLE_PRESETS: Record<
  "basic" | "cached" | "scaled",
  { nodes: BuilderNode[]; edges: BuilderEdge[] }
> = {
  basic: {
    nodes: [
      { id: "n1", kind: "client", x: 30, y: 95 },
      { id: "n2", kind: "server", x: 240, y: 95 },
      { id: "n3", kind: "db", x: 450, y: 95 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n2", to: "n3" },
    ],
  },
  cached: {
    nodes: [
      { id: "n1", kind: "client", x: 30, y: 95 },
      { id: "n2", kind: "server", x: 225, y: 95 },
      { id: "n3", kind: "cache", x: 435, y: 40 },
      { id: "n4", kind: "db", x: 435, y: 150 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n2", to: "n3" },
      { id: "e3", from: "n2", to: "n4" },
    ],
  },
  scaled: {
    nodes: [
      { id: "n1", kind: "client", x: 20, y: 95 },
      { id: "n2", kind: "lb", x: 165, y: 95 },
      { id: "n3", kind: "server", x: 320, y: 40 },
      { id: "n4", kind: "server", x: 320, y: 150 },
      { id: "n5", kind: "cache", x: 475, y: 40 },
      { id: "n6", kind: "db", x: 475, y: 150 },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2" },
      { id: "e2", from: "n2", to: "n3" },
      { id: "e3", from: "n2", to: "n4" },
      { id: "e4", from: "n3", to: "n5" },
      { id: "e5", from: "n4", to: "n6" },
    ],
  },
};

export default function ArchitectureBuilder() {
  const { t } = useTranslation("modules");

  const [nodes, setNodes] = useState<BuilderNode[]>(EXAMPLE_PRESETS.cached.nodes);
  const [edges, setEdges] = useState<BuilderEdge[]>(EXAMPLE_PRESETS.cached.edges);
  const [selectedId, setSelectedId] = useState<string | null>("n2");
  const [connectMode, setConnectMode] = useState(false);
  const [connectSource, setConnectSource] = useState<string | null>(null);
  const [mobileFrom, setMobileFrom] = useState<string>("");
  const [mobileTo, setMobileTo] = useState<string>("");
  const [traceSteps, setTraceSteps] = useState<string[]>([]);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedId) ?? null,
    [nodes, selectedId]
  );

  const loadExample = (key: "basic" | "cached" | "scaled") => {
    const preset = EXAMPLE_PRESETS[key];
    setNodes(preset.nodes.map((n) => ({ ...n })));
    setEdges(preset.edges.map((e) => ({ ...e })));
    setSelectedId(preset.nodes[0]?.id ?? null);
    setConnectMode(false);
    setConnectSource(null);
    setTraceSteps([]);
  };

  const handleAddNode = (kind: ComponentKind) => {
    const idx = nodes.length;
    const col = idx % 4;
    const row = Math.floor(idx / 4) % 2;
    const newNode: BuilderNode = {
      id: `n_${Date.now()}_${idx}`,
      kind,
      x: 35 + col * 145,
      y: 45 + row * 105,
    };
    setNodes((prev) => [...prev, newNode]);
    setSelectedId(newNode.id);
    setTraceSteps([]);
  };

  const addEdge = (fromId: string, toId: string) => {
    if (!fromId || !toId || fromId === toId) return;
    if (edges.some((e) => e.from === fromId && e.to === toId)) return;
    setEdges((prev) => [
      ...prev,
      { id: `e_${Date.now()}`, from: fromId, to: toId },
    ]);
    setTraceSteps([]);
  };

  const handleNodeClick = (nodeId: string) => {
    if (connectMode) {
      if (!connectSource) {
        setConnectSource(nodeId);
      } else if (connectSource !== nodeId) {
        addEdge(connectSource, nodeId);
        setConnectSource(null);
        setConnectMode(false);
      } else {
        setConnectSource(null);
      }
      return;
    }
    setSelectedId(nodeId);
  };

  const handleRemoveSelected = () => {
    if (!selectedId) return;
    setNodes((prev) => prev.filter((n) => n.id !== selectedId));
    setEdges((prev) =>
      prev.filter((e) => e.from !== selectedId && e.to !== selectedId)
    );
    setSelectedId(null);
    setTraceSteps([]);
  };

  const handleClear = () => {
    setNodes([]);
    setEdges([]);
    setSelectedId(null);
    setConnectMode(false);
    setConnectSource(null);
    setTraceSteps([]);
  };

  const handleTraceRequest = () => {
    const startNodes = nodes.filter((n) => n.kind === "client");
    const entry = startNodes[0] ?? nodes[0];
    if (!entry) {
      setTraceSteps([]);
      return;
    }

    // BFS traversal from entry node to show request flow order
    const visited = new Set<string>([entry.id]);
    const queue: string[] = [entry.id];
    const order: string[] = [];

    while (queue.length > 0) {
      const cur = queue.shift()!;
      order.push(cur);
      for (const e of edges) {
        if (e.from === cur && !visited.has(e.to)) {
          visited.add(e.to);
          queue.push(e.to);
        }
      }
    }

    setTraceSteps(order);
  };

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const boxW = 114;
  const boxH = 42;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
        <div>
          <h2 className="text-lg font-bold text-white">
            {t("systemDesignLab.builder.title")}
          </h2>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            {t("systemDesignLab.builder.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-slate-400">
            {t("systemDesignLab.builder.examplesLabel")}
          </span>
          {(["basic", "cached", "scaled"] as const).map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => loadExample(ex)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-blue-500/50 hover:text-white"
            >
              {t(`systemDesignLab.builder.examples.${ex}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Component Palette + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs text-slate-400">
            {t("systemDesignLab.builder.addPalette")}:
          </span>
          {COMPONENT_KINDS.map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => handleAddNode(kind)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-200 transition hover:border-blue-500/50 hover:text-white"
            >
              <Plus className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{t(`systemDesignLab.builder.components.${kind}`)}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setConnectMode((m) => !m);
              setConnectSource(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
              connectMode
                ? "border-blue-400 bg-blue-600 text-white"
                : "border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600"
            }`}
          >
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("systemDesignLab.builder.connectMode")}</span>
          </button>

          <button
            type="button"
            onClick={handleTraceRequest}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-blue-500"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("systemDesignLab.builder.traceRequest")}</span>
          </button>

          {selectedId && (
            <button
              type="button"
              onClick={handleRemoveSelected}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 font-mono text-xs text-rose-300 transition hover:bg-rose-500/20"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("systemDesignLab.builder.removeSelected")}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 font-mono text-xs text-slate-400 transition hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("systemDesignLab.builder.clearCanvas")}</span>
          </button>
        </div>
      </div>

      {connectMode && (
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 px-4 py-2.5 font-mono text-xs text-blue-200">
          {t("systemDesignLab.builder.connectHint")}
        </div>
      )}

      {/* Interactive SVG Canvas (Desktop/Tablet + horizontal scroll) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 lg:col-span-8">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 620 220"
              className="h-auto w-full min-w-[300px]"
              role="img"
              aria-label={t("systemDesignLab.builder.title")}
            >
              <defs>
                <marker
                  id="builder-arrow"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,1 L7,4 L0,7 Z" fill="#60a5fa" />
                </marker>
              </defs>

              {edges.map((edge) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;
                return (
                  <line
                    key={edge.id}
                    x1={from.x + boxW}
                    y1={from.y + boxH / 2}
                    x2={to.x}
                    y2={to.y + boxH / 2}
                    stroke="#3b82f6"
                    strokeWidth="1.75"
                    strokeOpacity="0.7"
                    markerEnd="url(#builder-arrow)"
                  />
                );
              })}

              {nodes.map((node, idx) => {
                const isSelected = node.id === selectedId || node.id === connectSource;
                const isTraced = traceSteps.includes(node.id);
                const stroke = isSelected
                  ? "#ffffff"
                  : isTraced
                  ? "#34d399"
                  : KIND_STYLES[node.kind];

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => handleNodeClick(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      width={boxW}
                      height={boxH}
                      rx="8"
                      fill="#0f172a"
                      stroke={stroke}
                      strokeWidth={isSelected ? "2.5" : "1.5"}
                    />
                    <text
                      x={boxW / 2}
                      y={boxH / 2 + 4}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize="10.5"
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      {`${idx + 1}. ${t(`systemDesignLab.builder.components.${node.kind}`)}`}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile-friendly selector connection controls */}
          <div className="mt-4 border-t border-slate-800 pt-4">
            <p className="mb-2 text-xs text-slate-400">
              {t("systemDesignLab.builder.mobileHint")}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={mobileFrom}
                onChange={(e) => setMobileFrom(e.target.value)}
                aria-label={t("systemDesignLab.builder.selectSource")}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-200"
              >
                <option value="">{t("systemDesignLab.builder.selectSource")}</option>
                {nodes.map((n, idx) => (
                  <option key={n.id} value={n.id}>
                    {`${idx + 1}. ${t(`systemDesignLab.builder.components.${n.kind}`)}`}
                  </option>
                ))}
              </select>

              <select
                value={mobileTo}
                onChange={(e) => setMobileTo(e.target.value)}
                aria-label={t("systemDesignLab.builder.selectTarget")}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-200"
              >
                <option value="">{t("systemDesignLab.builder.selectTarget")}</option>
                {nodes.map((n, idx) => (
                  <option key={n.id} value={n.id}>
                    {`${idx + 1}. ${t(`systemDesignLab.builder.components.${n.kind}`)}`}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  addEdge(mobileFrom, mobileTo);
                  setMobileFrom("");
                  setMobileTo("");
                }}
                className="rounded-lg border border-blue-500/40 bg-blue-500/15 px-3 py-1.5 font-mono text-xs font-medium text-blue-200 hover:bg-blue-500/25"
              >
                + {t("systemDesignLab.builder.connectMode")}
              </button>
            </div>
          </div>
        </div>

        {/* Right Inspector: Component Detail, Connections, and Request Trace */}
        <div className="space-y-4 lg:col-span-4">
          {selectedNode && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="font-mono text-xs font-semibold text-blue-300">
                {t(`systemDesignLab.builder.components.${selectedNode.kind}`)}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {t(`systemDesignLab.builder.descriptions.${selectedNode.kind}`)}
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
              {t("systemDesignLab.builder.connectionsList")} ({edges.length})
            </h3>
            {edges.length === 0 ? (
              <p className="text-xs text-slate-500">
                {t("systemDesignLab.builder.noConnections")}
              </p>
            ) : (
              <ul className="space-y-1.5 font-mono text-xs text-slate-300">
                {edges.map((e) => {
                  const from = nodeMap.get(e.from);
                  const to = nodeMap.get(e.to);
                  if (!from || !to) return null;
                  return (
                    <li
                      key={e.id}
                      className="flex items-center justify-between rounded-lg bg-slate-950/70 px-2.5 py-1.5"
                    >
                      <span>
                        {t(`systemDesignLab.builder.components.${from.kind}`)} →{" "}
                        {t(`systemDesignLab.builder.components.${to.kind}`)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setEdges((prev) => prev.filter((item) => item.id !== e.id))
                        }
                        className="text-slate-500 hover:text-rose-400"
                        aria-label="Remove edge"
                      >
                        ×
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
              {t("systemDesignLab.builder.traceOutput")}
            </h3>
            {traceSteps.length === 0 ? (
              <p className="text-xs text-slate-500">
                {t("systemDesignLab.builder.traceEmpty")}
              </p>
            ) : (
              <ol className="space-y-2 text-xs">
                {traceSteps.map((id, idx) => {
                  const node = nodeMap.get(id);
                  if (!node) return null;
                  return (
                    <li
                      key={id}
                      className="rounded-lg border border-emerald-500/20 bg-slate-950/80 p-2.5"
                    >
                      <div className="font-mono font-semibold text-emerald-300">
                        {idx + 1}.{" "}
                        {t(`systemDesignLab.builder.components.${node.kind}`)}
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {t(`systemDesignLab.builder.descriptions.${node.kind}`)}
                      </p>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
