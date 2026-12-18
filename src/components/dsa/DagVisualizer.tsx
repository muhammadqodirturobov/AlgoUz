"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  GitFork,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  buildDagAlgorithmTrace,
  buildDagPreset,
  computeAlternativeTopologicalOrder,
  DAG_ALGORITHMS,
  type DagAlgorithmId,
  type DagGraphData,
  type DagPresetId,
} from "@/lib/dsa/dagVisualizerTraces";
import { InlineCodeText } from "@/components/ui/primitives";

const PRESETS: DagPresetId[] = [
  "simple-dag",
  "complex-dag",
  "disconnected-dag",
  "cyclic-graph",
  "single",
  "empty",
];

const EXTRA_COORDS = [
  { x: 140, y: 120 },
  { x: 260, y: 140 },
  { x: 380, y: 65 },
  { x: 460, y: 215 },
  { x: 155, y: 225 },
  { x: 525, y: 75 },
];

export default function DagVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [preset, setPreset] = useState<DagPresetId>("simple-dag");
  const [graph, setGraph] = useState<DagGraphData>(() => buildDagPreset("simple-dag"));
  const [algorithm, setAlgorithm] = useState<DagAlgorithmId>("kahn");

  const [edgeFrom, setEdgeFrom] = useState<string>("A");
  const [edgeTo, setEdgeTo] = useState<string>("E");
  const [removeTarget, setRemoveTarget] = useState<string>("E");

  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const steps = useMemo(
    () => buildDagAlgorithmTrace(algorithm, graph),
    [algorithm, graph]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx];
  const lastStep = steps[steps.length - 1];
  const codeLines = DAG_ALGORITHMS[algorithm].codeLines;

  const altOrder = useMemo(() => {
    if (!lastStep || lastStep.cycleDetected || lastStep.order.length !== graph.vertices.length) {
      return null;
    }
    return computeAlternativeTopologicalOrder(graph, lastStep.order);
  }, [graph, lastStep]);

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length]);

  const applyPreset = (id: DagPresetId) => {
    setIsPlaying(false);
    setPreset(id);
    const nextGraph = buildDagPreset(id);
    setGraph(nextGraph);
    setStepIdx(0);
    const ids = nextGraph.vertices.map((v) => v.id);
    setEdgeFrom(ids[0] ?? "");
    setEdgeTo(ids[ids.length - 1] ?? "");
    setRemoveTarget(ids[ids.length - 1] ?? "");
  };

  const handleAddVertex = () => {
    const existing = new Set(graph.vertices.map((v) => v.id));
    const letters = "ABCDEFGHIJ".split("");
    const nextChar = letters.find((ch) => !existing.has(ch));
    if (!nextChar) return;

    const spot = EXTRA_COORDS[graph.vertices.length % EXTRA_COORDS.length];
    setIsPlaying(false);
    setGraph((prev) => ({
      ...prev,
      vertices: [...prev.vertices, { id: nextChar, label: nextChar, x: spot.x, y: spot.y }],
    }));
    setRemoveTarget(nextChar);
    if (!edgeFrom) setEdgeFrom(nextChar);
    setEdgeTo(nextChar);
    setStepIdx(0);
  };

  const handleRemoveVertex = () => {
    if (!removeTarget || graph.vertices.length === 0) return;
    setIsPlaying(false);
    const nextVertices = graph.vertices.filter((v) => v.id !== removeTarget);
    const nextEdges = graph.edges.filter(
      (e) => e.from !== removeTarget && e.to !== removeTarget
    );
    setGraph({ vertices: nextVertices, edges: nextEdges });
    const ids = nextVertices.map((v) => v.id);
    setRemoveTarget(ids[ids.length - 1] ?? "");
    setEdgeFrom(ids[0] ?? "");
    setEdgeTo(ids[ids.length - 1] ?? "");
    setStepIdx(0);
  };

  const handleAddEdge = () => {
    if (!edgeFrom || !edgeTo) return;
    const exists = graph.edges.some(
      (e) => e.from === edgeFrom && e.to === edgeTo
    );
    if (exists) return;
    setIsPlaying(false);
    setGraph((prev) => ({
      ...prev,
      edges: [
        ...prev.edges,
        { id: `e-${edgeFrom}-${edgeTo}`, from: edgeFrom, to: edgeTo, weight: 1 },
      ],
    }));
    setStepIdx(0);
  };

  const handleRemoveEdge = () => {
    if (!edgeFrom || !edgeTo) return;
    setIsPlaying(false);
    setGraph((prev) => ({
      ...prev,
      edges: prev.edges.filter(
        (e) => !(e.from === edgeFrom && e.to === edgeTo)
      ),
    }));
    setStepIdx(0);
  };

  const vertexMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number; label: string }>();
    for (const v of graph.vertices) map.set(v.id, v);
    return map;
  }, [graph.vertices]);

  const sortedIds = useMemo(
    () => graph.vertices.map((v) => v.id).sort(),
    [graph.vertices]
  );

  const isActiveEdge = (from: string, to: string) =>
    Boolean(step.activeEdge && step.activeEdge[0] === from && step.activeEdge[1] === to);

  const isCycleEdge = (from: string, to: string) => {
    if (step.cycleEdge && step.cycleEdge[0] === from && step.cycleEdge[1] === to) {
      return true;
    }
    return (
      step.cycleDetected &&
      step.cycleVertices.includes(from) &&
      step.cycleVertices.includes(to)
    );
  };

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252c37] pb-3.5">
        <div className="flex items-center gap-2">
          <GitFork className="h-4 w-4 text-emerald-400" />
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("dsaHub.topoLesson.visualizer.eyebrow")}
            </div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              {t("dsaHub.topoLesson.visualizer.title")}
            </h3>
          </div>
        </div>

        <span className="rounded border border-blue-500/35 bg-blue-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-blue-200">
          {t("dsaHub.topoLesson.visualizer.directedBadge")}
        </span>
      </div>

      {/* Presets Row */}
      <div className="flex flex-wrap items-center gap-1.5">
        {PRESETS.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => applyPreset(id)}
            className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
              preset === id
                ? "border-blue-400/50 bg-blue-500/15 text-blue-200"
                : "border-[#252c37] bg-[#141920] text-zinc-400 hover:border-zinc-600 hover:text-white"
            }`}
          >
            {t(`dsaHub.topoLesson.visualizer.presets.${id}`)}
          </button>
        ))}
      </div>

      {/* Algorithm Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["kahn", "dfs-topo"] as DagAlgorithmId[]).map((algo) => (
            <button
              key={algo}
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setAlgorithm(algo);
                setStepIdx(0);
              }}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition ${
                algorithm === algo
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                  : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-600 hover:text-white"
              }`}
            >
              {t(`dsaHub.topoLesson.visualizer.algos.${algo}`)}
            </button>
          ))}
        </div>

        {altOrder && (
          <div className="rounded border border-violet-500/35 bg-violet-500/12 px-2.5 py-1 font-mono text-[11px] text-violet-200">
            {t("dsaHub.topoLesson.visualizer.altOrderLabel")}: [{altOrder.join(", ")}]
          </div>
        )}
      </div>

      {/* Editable Directed Graph Toolbar */}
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
              {sortedIds.map((id) => (
                <option key={id} value={id}>
                  {id}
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

        {graph.vertices.length >= 1 && (
          <div className="flex flex-wrap items-center gap-1.5 sm:border-l sm:border-[#252c37] sm:pl-2">
            <select
              aria-label={t("dsaHub.topoLesson.visualizer.fromLabel")}
              value={edgeFrom}
              onChange={(e) => setEdgeFrom(e.target.value)}
              className="rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-white"
            >
              {sortedIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
            <span className="text-zinc-400">-&gt;</span>
            <select
              aria-label={t("dsaHub.topoLesson.visualizer.toLabel")}
              value={edgeTo}
              onChange={(e) => setEdgeTo(e.target.value)}
              className="rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-white"
            >
              {sortedIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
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
              className="rounded border border-[#252c37] bg-[#090c10] px-2 py-1 text-zinc-400 transition hover:border-rose-500/50 hover:text-rose-300"
            >
              {t("dsaHub.graphsLesson.visualizer.removeEdge")}
            </button>
          </div>
        )}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#252c37] bg-[#141920]/70 px-3 py-2.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            disabled={safeStepIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.max(0, prev - 1));
            }}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#141920] px-2.5 font-mono text-xs text-zinc-200 transition hover:bg-[#1f2631] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>{t("dsaHub.binaryTreesLesson.visualizer.prev")}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (safeStepIdx >= steps.length - 1) setStepIdx(0);
              setIsPlaying((prev) => !prev);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-3 font-mono text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25"
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>
              {isPlaying
                ? t("dsaHub.binaryTreesLesson.visualizer.pause")
                : t("dsaHub.binaryTreesLesson.visualizer.play")}
            </span>
          </button>

          <button
            type="button"
            disabled={safeStepIdx >= steps.length - 1}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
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

      {/* Main Split: Canvas + Degrees + Order + Code */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span>V={graph.vertices.length}, E={graph.edges.length}</span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t("dsaHub.topoLesson.visualizer.legendActive")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                {t("dsaHub.topoLesson.visualizer.legendDone")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                {t("dsaHub.topoLesson.visualizer.legendCycle")}
              </span>
            </div>
            {step.statusNote && (
              <span
                className={`rounded border px-2 py-0.5 ${
                  step.cycleDetected
                    ? "border-rose-500/40 bg-rose-500/15 text-rose-200"
                    : "border-[#252c37] bg-[#090c10] text-emerald-300"
                }`}
              >
                {step.statusNote[lang]}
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
                aria-label={t("dsaHub.topoLesson.visualizer.title")}
              >
                <defs>
                  <marker id="dv-arrow-default" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b" />
                  </marker>
                  <marker id="dv-arrow-active" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#fbbf24" />
                  </marker>
                  <marker id="dv-arrow-cycle" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
                  </marker>
                </defs>

                {graph.edges.map((e) => {
                  const fromV = vertexMap.get(e.from);
                  const toV = vertexMap.get(e.to);
                  if (!fromV || !toV) return null;

                  const active = isActiveEdge(e.from, e.to);
                  const cyclic = isCycleEdge(e.from, e.to);
                  const stroke = cyclic ? "#f43f5e" : active ? "#fbbf24" : "#475569";
                  const marker = cyclic
                    ? "url(#dv-arrow-cycle)"
                    : active
                    ? "url(#dv-arrow-active)"
                    : "url(#dv-arrow-default)";

                  if (e.from === e.to) {
                    return (
                      <path
                        key={e.id}
                        d={`M ${fromV.x - 10} ${fromV.y - 16} C ${fromV.x - 24} ${fromV.y - 46}, ${fromV.x + 24} ${fromV.y - 46}, ${fromV.x + 10} ${fromV.y - 16}`}
                        fill="none"
                        stroke={stroke}
                        strokeWidth={cyclic || active ? 3 : 2}
                        markerEnd={marker}
                      />
                    );
                  }

                  return (
                    <line
                      key={e.id}
                      x1={fromV.x}
                      y1={fromV.y}
                      x2={toV.x}
                      y2={toV.y}
                      stroke={stroke}
                      strokeWidth={cyclic || active ? 3 : 2}
                      strokeDasharray={cyclic ? "5 3" : undefined}
                      markerEnd={marker}
                    />
                  );
                })}

                {graph.vertices.map((v) => {
                  const isCurr = step.currVertex === v.id;
                  const state = step.nodeStates[v.id] ?? 0;
                  const isCycleNode = step.cycleDetected && step.cycleVertices.includes(v.id);
                  const isDone = state === 2 || step.processedVertices.includes(v.id);

                  let fill = "#141920";
                  let stroke = "#64748b";
                  let textColor = "#e4e4e7";
                  if (isCycleNode) {
                    fill = "rgba(244, 63, 94, 0.25)";
                    stroke = "#f43f5e";
                    textColor = "#ffe4e6";
                  } else if (isCurr || state === 1) {
                    fill = "rgba(245, 158, 11, 0.25)";
                    stroke = "#f59e0b";
                    textColor = "#fffbeb";
                  } else if (isDone) {
                    fill = "rgba(16, 185, 129, 0.24)";
                    stroke = "#10b981";
                    textColor = "#ecfdf5";
                  }

                  const liveIn = step.indegrees[v.id] ?? 0;
                  return (
                    <g key={v.id}>
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r="20"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr || isCycleNode ? "3" : "2"}
                      />
                      <text
                        x={v.x}
                        y={v.y + 4}
                        textAnchor="middle"
                        fill={textColor}
                        fontSize="13"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {v.label}
                      </text>
                      <text
                        x={v.x}
                        y={v.y + 32}
                        textAnchor="middle"
                        fill={liveIn === 0 && !isDone ? "#38bdf8" : "#94a3b8"}
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        in:{liveIn}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {step.cycleDetected && (
            <div className="flex items-start gap-2.5 rounded-md border border-rose-500/45 bg-rose-500/12 px-3 py-2.5 text-xs text-rose-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <div className="space-y-0.5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                  {t("dsaHub.topoLesson.visualizer.cycleBannerTitle")}
                </div>
                <p className="text-rose-100/90">
                  {t("dsaHub.topoLesson.visualizer.cycleBannerBody")}
                </p>
              </div>
            </div>
          )}

          {/* Queue / Stack + Evolving Order */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {algorithm === "kahn"
                  ? t("dsaHub.topoLesson.visualizer.queueLabel")
                  : t("dsaHub.topoLesson.visualizer.stackLabel")}
              </div>
              <div className="text-sky-300">
                [{(algorithm === "kahn" ? step.queue : step.callStack).join(", ") || "—"}]
              </div>
            </div>

            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {algorithm === "dfs-topo" && step.order.length === 0
                  ? t("dsaHub.topoLesson.visualizer.postorderLabel")
                  : t("dsaHub.topoLesson.visualizer.orderLabel")}
              </div>
              <div className="text-emerald-300">
                [
                {(algorithm === "dfs-topo" && step.order.length === 0
                  ? step.postOrder
                  : step.order
                ).join(" -> ") || "—"}
                ]
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Live Indegrees / States + Python Code + Explanation */}
        <div className="flex flex-col justify-between space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          {/* Live Degrees Strip */}
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t("dsaHub.topoLesson.visualizer.degreesTitle")}
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-md border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-[11px]">
              {sortedIds.length === 0 ? (
                <span className="text-zinc-500">{"{}"}</span>
              ) : (
                sortedIds.map((id) => {
                  const indeg = step.indegrees[id] ?? 0;
                  const outdeg = step.outdegrees[id] ?? 0;
                  const st = step.nodeStates[id] ?? 0;
                  return (
                    <span
                      key={id}
                      className={`rounded border px-2 py-0.5 ${
                        step.cycleVertices.includes(id)
                          ? "border-rose-500/45 bg-rose-500/15 text-rose-200"
                          : st === 2
                          ? "border-emerald-500/35 bg-emerald-500/12 text-emerald-200"
                          : st === 1
                          ? "border-amber-500/45 bg-amber-500/15 text-amber-200"
                          : indeg === 0
                          ? "border-sky-500/40 bg-sky-500/12 text-sky-200"
                          : "border-[#252c37] bg-[#141920] text-zinc-300"
                      }`}
                    >
                      {id}: in={indeg}, out={outdeg}
                    </span>
                  );
                })
              )}
            </div>
          </div>

          {/* Code */}
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t("dsaHub.binaryTreesLesson.visualizer.codeTitle")}
            </div>
            <div className="overflow-x-auto rounded-md border border-[#252c37] bg-[#090c10] py-2 font-mono text-xs">
              {codeLines.map((line, idx) => {
                const active = step.codeLine === idx;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-2.5 px-3 py-0.5 ${
                      active
                        ? "border-l-2 border-emerald-400 bg-emerald-500/15 text-emerald-100"
                        : "border-l-2 border-transparent text-zinc-400"
                    }`}
                  >
                    <span className="w-4 shrink-0 select-none text-right text-[11px] text-zinc-600">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre">{line}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`rounded-md border p-3 text-xs leading-relaxed ${
              step.cycleDetected
                ? "border-rose-500/40 bg-rose-500/12 text-rose-100"
                : "border-emerald-500/30 bg-emerald-500/10 text-emerald-100"
            }`}
          >
            <InlineCodeText text={step.explanation[lang]} />
          </div>
        </div>
      </div>
    </div>
  );
}
