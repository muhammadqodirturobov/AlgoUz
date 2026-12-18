"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  Network,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import {
  buildAdjacencyList,
  buildGraphAlgorithmTrace,
  buildPresetGraph,
  GRAPH_ALGORITHMS,
  type GraphAlgorithmId,
  type GraphData,
  type GraphPresetId,
} from "@/lib/dsa/graphVisualizerTraces";

const PRESETS: GraphPresetId[] = [
  "connected-cycle",
  "disconnected",
  "dag-weighted",
  "single",
  "empty",
];

const ALGORITHMS: GraphAlgorithmId[] = [
  "bfs",
  "dfs-recursive",
  "dfs-iterative",
  "bfs-shortest-path",
];

const NEXT_LABELS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export default function GraphVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [preset, setPreset] = useState<GraphPresetId>("connected-cycle");
  const initialConfig = useMemo(() => buildPresetGraph("connected-cycle"), []);

  const [graph, setGraph] = useState<GraphData>(initialConfig.graph);
  const [isDirected, setIsDirected] = useState<boolean>(initialConfig.defaultDirected);
  const [isWeighted, setIsWeighted] = useState<boolean>(initialConfig.defaultWeighted);
  const [algorithm, setAlgorithm] = useState<GraphAlgorithmId>("bfs");
  const [startId, setStartId] = useState<string>(initialConfig.defaultStart);
  const [targetId, setTargetId] = useState<string>(initialConfig.defaultTarget);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [repTab, setRepTab] = useState<"list" | "matrix" | "edges">("list");

  // Editable graph inputs
  const [edgeFrom, setEdgeFrom] = useState<string>("A");
  const [edgeTo, setEdgeTo] = useState<string>("E");
  const [edgeWeight, setEdgeWeight] = useState<string>("2");
  const [removeTarget, setRemoveTarget] = useState<string>("F");

  const applyPreset = (nextPreset: GraphPresetId) => {
    const cfg = buildPresetGraph(nextPreset);
    setIsPlaying(false);
    setPreset(nextPreset);
    setGraph(cfg.graph);
    setIsDirected(cfg.defaultDirected);
    setIsWeighted(cfg.defaultWeighted);
    setStartId(cfg.defaultStart);
    setTargetId(cfg.defaultTarget);
    if (cfg.graph.vertices.length >= 2) {
      setEdgeFrom(cfg.graph.vertices[0].id);
      setEdgeTo(cfg.graph.vertices[cfg.graph.vertices.length - 1].id);
      setRemoveTarget(cfg.graph.vertices[cfg.graph.vertices.length - 1].id);
    } else if (cfg.graph.vertices.length === 1) {
      setEdgeFrom(cfg.graph.vertices[0].id);
      setEdgeTo(cfg.graph.vertices[0].id);
      setRemoveTarget(cfg.graph.vertices[0].id);
    } else {
      setEdgeFrom("");
      setEdgeTo("");
      setRemoveTarget("");
    }
    setStepIdx(0);
  };

  const steps = useMemo(
    () => buildGraphAlgorithmTrace(algorithm, graph, isDirected, startId, targetId),
    [algorithm, graph, isDirected, startId, targetId]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx] ?? steps[0];
  const codeLines = GRAPH_ALGORITHMS[algorithm].codeLines;
  const liveAdj = useMemo(
    () => buildAdjacencyList(graph, isDirected),
    [graph, isDirected]
  );

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length]);

  const handleAddVertex = () => {
    if (graph.vertices.length >= 10) return;
    const used = new Set(graph.vertices.map((v) => v.id));
    const nextLbl =
      Array.from(NEXT_LABELS).find((ch) => !used.has(ch)) ??
      `V${graph.vertices.length + 1}`;
    const angle = (graph.vertices.length * 1.15) % (2 * Math.PI);
    const x = Math.round(300 + Math.cos(angle) * 185);
    const y = Math.round(140 + Math.sin(angle) * 92);
    const nextVertices = [...graph.vertices, { id: nextLbl, label: nextLbl, x, y }];
    setIsPlaying(false);
    setGraph({ ...graph, vertices: nextVertices });
    if (!startId) setStartId(nextLbl);
    if (!targetId) setTargetId(nextLbl);
    setEdgeFrom((prev) => prev || nextLbl);
    setEdgeTo(nextLbl);
    setRemoveTarget(nextLbl);
    setStepIdx(0);
  };

  const handleRemoveVertex = () => {
    if (!removeTarget) return;
    const nextVertices = graph.vertices.filter((v) => v.id !== removeTarget);
    const nextEdges = graph.edges.filter(
      (e) => e.from !== removeTarget && e.to !== removeTarget
    );
    setIsPlaying(false);
    setGraph({ vertices: nextVertices, edges: nextEdges });
    const fallback = nextVertices[0]?.id ?? "";
    const last = nextVertices[nextVertices.length - 1]?.id ?? "";
    if (startId === removeTarget) setStartId(fallback);
    if (targetId === removeTarget) setTargetId(last);
    if (edgeFrom === removeTarget) setEdgeFrom(fallback);
    if (edgeTo === removeTarget) setEdgeTo(last);
    setRemoveTarget(last);
    setStepIdx(0);
  };

  const handleAddEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    const w = Math.max(1, Number.parseInt(edgeWeight, 10) || 1);
    const exists = graph.edges.some((e) =>
      isDirected
        ? e.from === edgeFrom && e.to === edgeTo
        : (e.from === edgeFrom && e.to === edgeTo) ||
          (e.from === edgeTo && e.to === edgeFrom)
    );
    if (exists) return;
    setIsPlaying(false);
    setGraph({
      ...graph,
      edges: [
        ...graph.edges,
        { id: `e-${edgeFrom}-${edgeTo}-${Date.now()}`, from: edgeFrom, to: edgeTo, weight: w },
      ],
    });
    setStepIdx(0);
  };

  const handleRemoveEdge = () => {
    if (!edgeFrom || !edgeTo) return;
    const nextEdges = graph.edges.filter((e) =>
      isDirected
        ? !(e.from === edgeFrom && e.to === edgeTo)
        : !((e.from === edgeFrom && e.to === edgeTo) || (e.from === edgeTo && e.to === edgeFrom))
    );
    setIsPlaying(false);
    setGraph({ ...graph, edges: nextEdges });
    setStepIdx(0);
  };

  const vertexMap = useMemo(
    () => new Map(graph.vertices.map((v) => [v.id, v])),
    [graph.vertices]
  );

  const isPathEdge = (u: string, v: string) =>
    step.pathEdges.some(([a, b]) =>
      isDirected ? a === u && b === v : (a === u && b === v) || (a === v && b === u)
    );

  const isActiveEdge = (u: string, v: string) =>
    step.activeEdge !== null &&
    (isDirected
      ? step.activeEdge[0] === u && step.activeEdge[1] === v
      : (step.activeEdge[0] === u && step.activeEdge[1] === v) ||
        (step.activeEdge[0] === v && step.activeEdge[1] === u));

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#090c10] p-4 text-zinc-100 sm:p-5">
      {/* Header + Directed / Weighted Toggles */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#252c37] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10b981]">
            <Network className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("dsaHub.graphsLesson.visualizer.eyebrow")}</span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-white">
            {t("dsaHub.graphsLesson.visualizer.title")}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setIsDirected((d) => !d);
              setStepIdx(0);
            }}
            className={`rounded-md border px-3 py-1 font-semibold transition ${
              isDirected
                ? "border-[#10b981] bg-[#10b981]/20 text-emerald-200"
                : "border-[#252c37] bg-[#141920] text-zinc-300 hover:text-white"
            }`}
          >
            {isDirected
              ? t("dsaHub.graphsLesson.visualizer.directedOn")
              : t("dsaHub.graphsLesson.visualizer.undirectedOn")}
          </button>

          <button
            type="button"
            onClick={() => setIsWeighted((w) => !w)}
            className={`rounded-md border px-3 py-1 font-semibold transition ${
              isWeighted
                ? "border-amber-400/60 bg-amber-500/20 text-amber-200"
                : "border-[#252c37] bg-[#141920] text-zinc-300 hover:text-white"
            }`}
          >
            {isWeighted
              ? t("dsaHub.graphsLesson.visualizer.weightedOn")
              : t("dsaHub.graphsLesson.visualizer.unweightedOn")}
          </button>
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center gap-1.5">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => applyPreset(p)}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
              preset === p
                ? "border-[#10b981]/60 bg-[#10b981]/15 font-semibold text-emerald-200"
                : "border-[#252c37] bg-[#141920] text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {t(`dsaHub.graphsLesson.visualizer.presets.${p}`)}
          </button>
        ))}
      </div>

      {/* Algorithm Selector & Start/Target Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {ALGORITHMS.map((algo) => (
            <button
              key={algo}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setAlgorithm(algo);
                setStepIdx(0);
              }}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition ${
                algorithm === algo
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                  : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {t(`dsaHub.graphsLesson.visualizer.algos.${algo}`)}
            </button>
          ))}
        </div>

        {graph.vertices.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <label className="flex items-center gap-1.5 text-zinc-300">
              <span>{t("dsaHub.graphsLesson.visualizer.startLabel")}:</span>
              <select
                value={startId}
                onChange={(e) => {
                  setIsPlaying(false);
                  setStartId(e.target.value);
                  setStepIdx(0);
                }}
                className="rounded border border-[#252c37] bg-[#141920] px-2 py-1 text-xs text-white"
              >
                {graph.vertices.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>

            {algorithm === "bfs-shortest-path" && (
              <label className="flex items-center gap-1.5 text-zinc-300">
                <span>{t("dsaHub.graphsLesson.visualizer.targetLabel")}:</span>
                <select
                  value={targetId}
                  onChange={(e) => {
                    setIsPlaying(false);
                    setTargetId(e.target.value);
                    setStepIdx(0);
                  }}
                  className="rounded border border-[#252c37] bg-[#141920] px-2 py-1 text-xs text-white"
                >
                  {graph.vertices.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}
      </div>

      {/* Editable Graph Toolbar */}
      <div className="flex flex-wrap items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2 font-mono text-xs">
        <button
          type="button"
          onClick={handleAddVertex}
          disabled={graph.vertices.length >= 10}
          className="inline-flex items-center gap-1 rounded border border-[#252c37] bg-[#090c10] px-2.5 py-1 text-emerald-300 transition hover:border-emerald-500/50 disabled:opacity-40"
        >
          <Plus className="h-3 w-3" />
          <span>{t("dsaHub.graphsLesson.visualizer.addVertex")}</span>
        </button>

        {graph.vertices.length > 0 && (
          <div className="flex items-center gap-1">
            <select
              aria-label={t("dsaHub.graphsLesson.visualizer.removeVertex")}
              value={removeTarget}
              onChange={(e) => setRemoveTarget(e.target.value)}
              className="rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-white"
            >
              {graph.vertices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleRemoveVertex}
              className="inline-flex items-center gap-1 rounded border border-[#252c37] bg-[#090c10] px-2 py-1 text-rose-300 transition hover:border-rose-500/50"
            >
              <Trash2 className="h-3 w-3" />
              <span>{t("dsaHub.graphsLesson.visualizer.removeVertex")}</span>
            </button>
          </div>
        )}

        {graph.vertices.length >= 2 && (
          <div className="flex flex-wrap items-center gap-1.5 sm:border-l sm:border-[#252c37] sm:pl-2">
            <select
              aria-label="Edge from vertex"
              value={edgeFrom}
              onChange={(e) => setEdgeFrom(e.target.value)}
              className="rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-white"
            >
              {graph.vertices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            <span className="text-zinc-500">{isDirected ? "->" : "-"}</span>
            <select
              aria-label="Edge to vertex"
              value={edgeTo}
              onChange={(e) => setEdgeTo(e.target.value)}
              className="rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-white"
            >
              {graph.vertices.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
            {isWeighted && (
              <input
                type="number"
                min={1}
                value={edgeWeight}
                onChange={(e) => setEdgeWeight(e.target.value)}
                className="w-14 rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-white"
              />
            )}
            <button
              type="button"
              onClick={handleAddEdge}
              className="rounded border border-[#252c37] bg-[#090c10] px-2 py-1 text-blue-300 transition hover:border-blue-500/50"
            >
              {t("dsaHub.graphsLesson.visualizer.addEdge")}
            </button>
            <button
              type="button"
              onClick={handleRemoveEdge}
              className="rounded border border-[#252c37] bg-[#090c10] px-2 py-1 text-zinc-300 transition hover:border-zinc-500"
            >
              {t("dsaHub.graphsLesson.visualizer.removeEdge")}
            </button>
          </div>
        )}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safeStepIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.max(0, p - 1));
            }}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-200 transition hover:bg-[#1f2631] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{t("dsaHub.binaryTreesLesson.visualizer.prev")}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (safeStepIdx >= steps.length - 1) {
                setStepIdx(0);
                setIsPlaying(true);
              } else {
                setIsPlaying((p) => !p);
              }
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#10b981] px-3 font-mono text-xs font-semibold text-white transition hover:bg-[#059669]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>{t("dsaHub.binaryTreesLesson.visualizer.pause")}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>{t("dsaHub.binaryTreesLesson.visualizer.play")}</span>
              </>
            )}
          </button>

          <button
            type="button"
            disabled={safeStepIdx >= steps.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((p) => Math.min(steps.length - 1, p + 1));
            }}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-200 transition hover:bg-[#1f2631] disabled:opacity-40"
          >
            <span>{t("dsaHub.binaryTreesLesson.visualizer.next")}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-300 transition hover:bg-[#1f2631]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("dsaHub.binaryTreesLesson.visualizer.reset")}</span>
          </button>
        </div>

        <span className="font-mono text-xs text-zinc-400">
          {t("practiceLab.flagship.animation.stepCounter", {
            current: safeStepIdx + 1,
            total: steps.length,
          })}
        </span>
      </div>

      {/* Main Split: SVG Canvas + Queue/Stack + Code + Representations */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span>V={graph.vertices.length}, E={graph.edges.length}</span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t("dsaHub.binaryTreesLesson.visualizer.legendCurr")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                visited
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                path
              </span>
            </div>
            {step.statusNote && (
              <span className="rounded border border-[#252c37] bg-[#090c10] px-2 py-0.5 text-emerald-300">
                {step.statusNote}
              </span>
            )}
          </div>

          {/* Graph SVG */}
          <div className="rounded-md border border-[#252c37] bg-[#090c10] p-2">
            {graph.vertices.length === 0 ? (
              <div className="flex h-52 items-center justify-center font-mono text-xs text-zinc-500">
                G = (V = ∅, E = ∅)
              </div>
            ) : (
              <svg
                viewBox="0 0 600 280"
                className="h-auto w-full"
                role="img"
                aria-label={t("dsaHub.graphsLesson.visualizer.title")}
              >
                <defs>
                  <marker
                    id="gv-arrow-default"
                    markerWidth="7"
                    markerHeight="7"
                    refX="21"
                    refY="3.5"
                    orient="auto"
                  >
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b" />
                  </marker>
                  <marker
                    id="gv-arrow-active"
                    markerWidth="7"
                    markerHeight="7"
                    refX="21"
                    refY="3.5"
                    orient="auto"
                  >
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#fbbf24" />
                  </marker>
                  <marker
                    id="gv-arrow-path"
                    markerWidth="7"
                    markerHeight="7"
                    refX="21"
                    refY="3.5"
                    orient="auto"
                  >
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
                  </marker>
                </defs>

                {graph.edges.map((e) => {
                  const fromV = vertexMap.get(e.from);
                  const toV = vertexMap.get(e.to);
                  if (!fromV || !toV) return null;
                  const active = isActiveEdge(e.from, e.to);
                  const onPath = isPathEdge(e.from, e.to);
                  const stroke = onPath ? "#10b981" : active ? "#fbbf24" : "#475569";
                  const marker = !isDirected
                    ? undefined
                    : onPath
                    ? "url(#gv-arrow-path)"
                    : active
                    ? "url(#gv-arrow-active)"
                    : "url(#gv-arrow-default)";

                  const mx = (fromV.x + toV.x) / 2;
                  const my = (fromV.y + toV.y) / 2;

                  return (
                    <g key={e.id}>
                      <line
                        x1={fromV.x}
                        y1={fromV.y}
                        x2={toV.x}
                        y2={toV.y}
                        stroke={stroke}
                        strokeWidth={onPath || active ? 3.2 : 2}
                        markerEnd={marker}
                      />
                      {isWeighted && (
                        <g transform={`translate(${mx}, ${my})`}>
                          <rect
                            x="-10"
                            y="-9"
                            width="20"
                            height="16"
                            rx="4"
                            fill="#090c10"
                            stroke="#334155"
                          />
                          <text
                            y="3"
                            textAnchor="middle"
                            fill="#fbbf24"
                            fontSize="10.5"
                            fontFamily="monospace"
                            fontWeight="700"
                          >
                            {e.weight}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {graph.vertices.map((v) => {
                  const isCurr = step.currVertex === v.id;
                  const onPath = step.pathVertices.includes(v.id);
                  const isVisited = step.visitedVertices.includes(v.id);

                  let fill = "#141920";
                  let stroke = "#64748b";
                  let textColor = "#e4e4e7";
                  if (onPath) {
                    fill = "rgba(16, 185, 129, 0.28)";
                    stroke = "#10b981";
                    textColor = "#ecfdf5";
                  } else if (isCurr) {
                    fill = "rgba(245, 158, 11, 0.25)";
                    stroke = "#f59e0b";
                    textColor = "#fffbeb";
                  } else if (isVisited) {
                    fill = "rgba(59, 130, 246, 0.22)";
                    stroke = "#60a5fa";
                    textColor = "#dbeafe";
                  }

                  return (
                    <g key={v.id} transform={`translate(${v.x}, ${v.y})`}>
                      <circle
                        r="19"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr || onPath ? 2.8 : 2}
                      />
                      <text
                        y="5"
                        textAnchor="middle"
                        fill={textColor}
                        fontSize="13.5"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {v.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* Traversal Order & Queue/Stack Strip */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 font-mono text-xs">
            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                {t("dsaHub.graphsLesson.visualizer.orderLabel")}
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5 text-emerald-300">
                {step.traversalOrder.length === 0
                  ? "[]"
                  : step.traversalOrder.map((v, i) => (
                      <span
                        key={`${v}-${i}`}
                        className="rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[11px]"
                      >
                        {v}
                      </span>
                    ))}
              </div>
            </div>

            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2">
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                {step.structureLabel[lang]}
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5 text-blue-300">
                {step.structureItems.length === 0
                  ? "[]"
                  : step.structureItems.map((item, i) => (
                      <span
                        key={`${item}-${i}`}
                        className="rounded border border-blue-500/35 bg-blue-500/10 px-1.5 py-0.5 text-[11px]"
                      >
                        {item}
                      </span>
                    ))}
              </div>
            </div>
          </div>

          {/* Live Graph Representation Inspector */}
          <div className="rounded-md border border-[#252c37] bg-[#090c10] p-3 font-mono text-xs">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400">
                {t("dsaHub.graphsLesson.visualizer.repTitle")}
              </span>
              <div className="flex gap-1">
                {(["list", "matrix", "edges"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setRepTab(tab)}
                    className={`rounded px-2 py-0.5 text-[10px] transition ${
                      repTab === tab
                        ? "bg-[#10b981] font-semibold text-white"
                        : "bg-[#141920] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {t(`dsaHub.graphsLesson.visualizer.repTabs.${tab}`)}
                  </button>
                ))}
              </div>
            </div>

            {repTab === "list" && (
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-2 text-[11px] text-zinc-300">
                {graph.vertices.length === 0 ? (
                  <span className="text-zinc-500">{"{}"}</span>
                ) : (
                  graph.vertices.map((v) => (
                    <div key={v.id}>
                      <span className="text-emerald-300">{v.label}</span>: [
                      {(liveAdj[v.id] ?? [])
                        .map((e) => (isWeighted ? `(${e.to}, ${e.weight})` : e.to))
                        .join(", ")}
                      ]
                    </div>
                  ))
                )}
              </div>
            )}

            {repTab === "matrix" && (
              <div className="overflow-x-auto">
                {graph.vertices.length === 0 ? (
                  <span className="text-zinc-500">[]</span>
                ) : (
                  <table className="text-center text-[11px]">
                    <thead>
                      <tr className="text-zinc-500">
                        <th className="px-1.5"></th>
                        {graph.vertices.map((c) => (
                          <th key={c.id} className="px-1.5">
                            {c.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {graph.vertices.map((r) => (
                        <tr key={r.id}>
                          <td className="px-1.5 font-bold text-emerald-300">{r.label}</td>
                          {graph.vertices.map((c) => {
                            const match = (liveAdj[r.id] ?? []).find((e) => e.to === c.id);
                            const cell = match ? (isWeighted ? match.weight : 1) : 0;
                            return (
                              <td
                                key={c.id}
                                className={`px-1.5 ${
                                  cell !== 0 ? "font-bold text-blue-300" : "text-zinc-600"
                                }`}
                              >
                                {cell}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}

            {repTab === "edges" && (
              <div className="flex flex-wrap gap-1.5 text-[11px] text-zinc-300">
                {graph.edges.length === 0 ? (
                  <span className="text-zinc-500">[]</span>
                ) : (
                  graph.edges.map((e) => (
                    <span
                      key={e.id}
                      className="rounded border border-[#252c37] bg-[#141920] px-1.5 py-0.5"
                    >
                      ({e.from} {isDirected ? "->" : "-"} {e.to}
                      {isWeighted ? `, w=${e.weight}` : ""})
                    </span>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Synchronized Code & Explanation */}
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            {t("dsaHub.binaryTreesLesson.visualizer.codeTitle")}
          </div>

          <div className="overflow-x-auto rounded-md border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-xs leading-relaxed">
            {codeLines.map((line, idx) => {
              const lineNum = idx + 1;
              const active = step.activeLine === lineNum;
              return (
                <div
                  key={lineNum}
                  className={`flex items-start gap-2.5 rounded px-2 py-0.5 ${
                    active ? "bg-[#10b981]/18 text-emerald-100" : "text-zinc-400"
                  }`}
                >
                  <span className="w-4 shrink-0 select-none text-right text-[10px] text-zinc-600">
                    {lineNum}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </div>
              );
            })}
          </div>

          <div className="rounded-md border border-[#10b981]/30 bg-[#10b981]/8 p-3">
            <p className="text-xs leading-relaxed text-zinc-100">
              <InlineCodeText text={step.explanation[lang]} />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
