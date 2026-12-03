"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertTriangle,
  CheckCircle2,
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
  lb: "#8b5cf6",
  server: "#14b8a6",
  cache: "#10b981",
  db: "#f59e0b",
  queue: "#fb7185",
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
      { id: "n1", kind: "client", x: 16, y: 95 },
      { id: "n2", kind: "lb", x: 166, y: 95 },
      { id: "n3", kind: "server", x: 326, y: 40 },
      { id: "n4", kind: "server", x: 326, y: 150 },
      { id: "n5", kind: "cache", x: 486, y: 40 },
      { id: "n6", kind: "db", x: 486, y: 150 },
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

export default function ArchitectureBuilder({
  initialPreset = "cached",
}: {
  initialPreset?: "basic" | "cached" | "scaled";
}) {
  const { t } = useTranslation("modules");

  const [nodes, setNodes] = useState<BuilderNode[]>(
    EXAMPLE_PRESETS[initialPreset].nodes
  );
  const [edges, setEdges] = useState<BuilderEdge[]>(
    EXAMPLE_PRESETS[initialPreset].edges
  );
  const [selectedId, setSelectedId] = useState<string | null>(
    EXAMPLE_PRESETS[initialPreset].nodes[1]?.id ??
      EXAMPLE_PRESETS[initialPreset].nodes[0]?.id ??
      null
  );
  const [connectMode, setConnectMode] = useState(false);
  const [connectSource, setConnectSource] = useState<string | null>(null);
  const [mobileFrom, setMobileFrom] = useState<string>("");
  const [mobileTo, setMobileTo] = useState<string>("");
  const [traceSteps, setTraceSteps] = useState<string[]>([]);

  useEffect(() => {
    const preset = EXAMPLE_PRESETS[initialPreset];
    setNodes(preset.nodes.map((n) => ({ ...n })));
    setEdges(preset.edges.map((e) => ({ ...e })));
    setSelectedId(preset.nodes[0]?.id ?? null);
    setConnectMode(false);
    setConnectSource(null);
    setTraceSteps([]);
  }, [initialPreset]);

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
  const boxW = 128;
  const boxH = 42;

  const topologyChecks = useMemo(() => {
    const hasClient = nodes.some((n) => n.kind === "client");
    const serverCount = nodes.filter((n) => n.kind === "server").length;
    const hasLb = nodes.some((n) => n.kind === "lb");
    const hasCache = nodes.some((n) => n.kind === "cache");
    const hasDb = nodes.some((n) => n.kind === "db");

    const items: Array<{ key: string; tone: "ok" | "warn" }> = [];
    if (nodes.length === 0) return items;
    if (!hasClient) {
      items.push({ key: "noClient", tone: "warn" });
    }
    if (serverCount === 1 && !hasLb) {
      items.push({ key: "singleServer", tone: "warn" });
    } else if (hasLb && serverCount >= 2) {
      items.push({ key: "lbBalanced", tone: "ok" });
    }
    if (hasDb && !hasCache) {
      items.push({ key: "noCache", tone: "warn" });
    } else if (hasDb && hasCache) {
      items.push({ key: "cachedReads", tone: "ok" });
    }
    if (traceSteps.length > 0 && traceSteps.length < nodes.length) {
      items.push({ key: "disconnected", tone: "warn" });
    }
    return items;
  }, [nodes, traceSteps]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            {t("systemDesignLab.builder.title")}
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
            {t("systemDesignLab.builder.subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs text-[var(--text-secondary)]">
            {t("systemDesignLab.builder.examplesLabel")}
          </span>
          {(["basic", "cached", "scaled"] as const).map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => loadExample(ex)}
              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
            >
              {t(`systemDesignLab.builder.examples.${ex}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Component Palette + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-xs text-[var(--text-secondary)]">
            {t("systemDesignLab.builder.addPalette")}:
          </span>
          {COMPONENT_KINDS.map((kind) => (
            <button
              key={kind}
              type="button"
              onClick={() => handleAddNode(kind)}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)] transition hover:border-[var(--accent-border)] hover:text-[var(--text-primary)]"
            >
              <Plus className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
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
                ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-slate-600"
            }`}
          >
            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("systemDesignLab.builder.connectMode")}</span>
          </button>

          <button
            type="button"
            onClick={handleTraceRequest}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("systemDesignLab.builder.traceRequest")}</span>
          </button>

          {selectedId && (
            <button
              type="button"
              onClick={handleRemoveSelected}
              className="inline-flex items-center gap-1 rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1.5 font-mono text-xs text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("systemDesignLab.builder.removeSelected")}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("systemDesignLab.builder.clearCanvas")}</span>
          </button>
        </div>
      </div>

      {connectMode && (
        <div className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2.5 font-mono text-xs text-[var(--accent-text)]">
          {t("systemDesignLab.builder.connectHint")}
        </div>
      )}

      {/* Interactive SVG Canvas (Desktop/Tablet + horizontal scroll) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 lg:col-span-8">
          <div className="w-full overflow-x-auto rounded-md border border-[#252c37] bg-[#090c10] p-2">
            <svg
              viewBox="0 0 640 220"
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
                const nodeLabel = `${idx + 1}. ${t(
                  `systemDesignLab.builder.components.${node.kind}`
                )}`;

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
                      y={boxH / 2 + 3.5}
                      textAnchor="middle"
                      fill="#e2e8f0"
                      fontSize={nodeLabel.length > 16 ? "9" : "10.5"}
                      fontFamily="monospace"
                      fontWeight="600"
                    >
                      {nodeLabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile-friendly selector connection controls */}
          <div className="mt-4 border-t border-[var(--border-hairline)] pt-4">
            <p className="mb-2 text-xs text-[var(--text-secondary)]">
              {t("systemDesignLab.builder.mobileHint")}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={mobileFrom}
                onChange={(e) => setMobileFrom(e.target.value)}
                aria-label={t("systemDesignLab.builder.selectSource")}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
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
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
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
                className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-text)] hover:bg-[var(--accent-hover)]/25"
              >
                + {t("systemDesignLab.builder.connectMode")}
              </button>
            </div>
          </div>
        </div>

        {/* Right Inspector: Component Detail, Connections, and Request Trace */}
        <div className="space-y-4 lg:col-span-4">
          {selectedNode && (
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="font-mono text-xs font-semibold text-[var(--accent-text)]">
                {t(`systemDesignLab.builder.components.${selectedNode.kind}`)}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {t(`systemDesignLab.builder.descriptions.${selectedNode.kind}`)}
              </p>
            </div>
          )}

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t("systemDesignLab.builder.connectionsList")} ({edges.length})
            </h3>
            {edges.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                {t("systemDesignLab.builder.noConnections")}
              </p>
            ) : (
              <ul className="space-y-1.5 font-mono text-xs text-[var(--text-secondary)]">
                {edges.map((e) => {
                  const from = nodeMap.get(e.from);
                  const to = nodeMap.get(e.to);
                  if (!from || !to) return null;
                  return (
                    <li
                      key={e.id}
                      className="flex items-center justify-between rounded-lg bg-[var(--bg-sunken)] px-2.5 py-1.5"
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
                        className="text-[var(--text-muted)] hover:text-rose-600"
                        aria-label={t("systemDesignLab.builder.removeEdge")}
                      >
                        ×
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              {t("systemDesignLab.builder.traceOutput")}
            </h3>
            {traceSteps.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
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
                      className="rounded-lg border border-emerald-500/20 bg-[var(--bg-sunken)] p-2.5"
                    >
                      <div className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                        {idx + 1}.{" "}
                        {t(`systemDesignLab.builder.components.${node.kind}`)}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        {t(`systemDesignLab.builder.descriptions.${node.kind}`)}
                      </p>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>

          {topologyChecks.length > 0 && (
            <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <h3 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                {t("systemDesignLab.builder.feedbackTitle")}
              </h3>
              <ul className="space-y-2 text-xs">
                {topologyChecks.map((item) => (
                  <li
                    key={item.key}
                    className={`flex items-start gap-2 rounded-md border px-2.5 py-2 ${
                      item.tone === "ok"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200"
                    }`}
                  >
                    {item.tone === "ok" ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      {t(`systemDesignLab.builder.feedback.${item.key}`)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
