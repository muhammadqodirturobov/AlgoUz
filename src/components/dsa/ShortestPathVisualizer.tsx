"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Route,
  Trash2,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  buildShortestPathPreset,
  buildShortestPathTrace,
  SHORTEST_PATH_ALGORITHMS,
  type ShortestPathAlgorithmId,
  type ShortestPathPresetId,
  type WeightedGraphData,
} from "@/lib/dsa/shortestPathVisualizerTraces";
import { InlineCodeText } from "@/components/ui/primitives";

const PRESETS: ShortestPathPresetId[] = [
  "positive-weighted",
  "negative-no-cycle",
  "disconnected",
  "negative-cycle",
  "single",
  "empty",
];

const EXTRA_COORDS = [
  { x: 145, y: 115 },
  { x: 265, y: 145 },
  { x: 385, y: 65 },
  { x: 470, y: 215 },
  { x: 160, y: 225 },
  { x: 525, y: 75 },
];

export default function ShortestPathVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [preset, setPreset] = useState<ShortestPathPresetId>("positive-weighted");
  const initial = useMemo(() => buildShortestPathPreset("positive-weighted"), []);
  const [graph, setGraph] = useState<WeightedGraphData>(initial.graph);
  const [isDirected, setIsDirected] = useState<boolean>(initial.defaultDirected);
  const [algorithm, setAlgorithm] = useState<ShortestPathAlgorithmId>("dijkstra");

  const [startId, setStartId] = useState<string>(initial.defaultStart);
  const [targetId, setTargetId] = useState<string>(initial.defaultTarget);
  const [edgeFrom, setEdgeFrom] = useState<string>("A");
  const [edgeTo, setEdgeTo] = useState<string>("F");
  const [edgeWeight, setEdgeWeight] = useState<number>(3);
  const [removeTarget, setRemoveTarget] = useState<string>("F");

  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const steps = useMemo(
    () => buildShortestPathTrace(algorithm, graph, isDirected, startId, targetId),
    [algorithm, graph, isDirected, startId, targetId]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx];
  const codeLines = SHORTEST_PATH_ALGORITHMS[algorithm].codeLines;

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

  const applyPreset = (id: ShortestPathPresetId) => {
    setIsPlaying(false);
    setPreset(id);
    const next = buildShortestPathPreset(id);
    setGraph(next.graph);
    setIsDirected(next.defaultDirected);
    setStartId(next.defaultStart);
    setTargetId(next.defaultTarget);
    const ids = next.graph.vertices.map((v) => v.id);
    setEdgeFrom(ids[0] ?? "");
    setEdgeTo(ids[ids.length - 1] ?? "");
    setRemoveTarget(ids[ids.length - 1] ?? "");
    setStepIdx(0);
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
    if (!startId) setStartId(nextChar);
    setTargetId(nextChar);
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
    if (!ids.includes(startId)) setStartId(ids[0] ?? "");
    if (!ids.includes(targetId)) setTargetId(ids[ids.length - 1] ?? "");
    setRemoveTarget(ids[ids.length - 1] ?? "");
    setEdgeFrom(ids[0] ?? "");
    setEdgeTo(ids[ids.length - 1] ?? "");
    setStepIdx(0);
  };

  const handleUpsertEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    const clampedWeight = Number.isFinite(edgeWeight)
      ? Math.max(-25, Math.min(99, Math.trunc(edgeWeight)))
      : 1;
    setIsPlaying(false);
    setGraph((prev) => {
      const idx = prev.edges.findIndex((e) =>
        isDirected
          ? e.from === edgeFrom && e.to === edgeTo
          : (e.from === edgeFrom && e.to === edgeTo) ||
            (e.from === edgeTo && e.to === edgeFrom)
      );
      if (idx >= 0) {
        const updated = [...prev.edges];
        updated[idx] = { ...updated[idx], weight: clampedWeight };
        return { ...prev, edges: updated };
      }
      return {
        ...prev,
        edges: [
          ...prev.edges,
          { id: `e-${edgeFrom}-${edgeTo}`, from: edgeFrom, to: edgeTo, weight: clampedWeight },
        ],
      };
    });
    setStepIdx(0);
  };

  const handleRemoveEdge = () => {
    if (!edgeFrom || !edgeTo) return;
    setIsPlaying(false);
    setGraph((prev) => ({
      ...prev,
      edges: prev.edges.filter((e) =>
        isDirected
          ? !(e.from === edgeFrom && e.to === edgeTo)
          : !(
              (e.from === edgeFrom && e.to === edgeTo) ||
              (e.from === edgeTo && e.to === edgeFrom)
            )
      ),
    }));
    setStepIdx(0);
  };

  const vertexMap = useMemo(() => {
    const m = new Map<string, { x: number; y: number; label: string }>();
    for (const v of graph.vertices) m.set(v.id, v);
    return m;
  }, [graph.vertices]);

  const sortedIds = useMemo(
    () => graph.vertices.map((v) => v.id).sort(),
    [graph.vertices]
  );

  const isActiveEdge = (from: string, to: string) => {
    if (!step.activeEdge) return false;
    const [a, b] = step.activeEdge;
    return isDirected
      ? a === from && b === to
      : (a === from && b === to) || (a === to && b === from);
  };

  const isPathEdge = (from: string, to: string) =>
    step.pathEdges.some(([a, b]) =>
      isDirected
        ? a === from && b === to
        : (a === from && b === to) || (a === to && b === from)
    );

  const isCycleEdge = (from: string, to: string) =>
    step.negativeCycleDetected &&
    step.cycleVertices.includes(from) &&
    step.cycleVertices.includes(to);

  const targetCost = targetId ? step.distances[targetId] : null;

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
      {/* Header + Directed Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252c37] pb-3.5">
        <div className="flex items-center gap-2">
          <Route className="h-4 w-4 text-emerald-400" />
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("dsaHub.shortestPathsLesson.visualizer.eyebrow")}
            </div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              {t("dsaHub.shortestPathsLesson.visualizer.title")}
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsPlaying(false);
            setIsDirected((prev) => !prev);
            setStepIdx(0);
          }}
          className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
            isDirected
              ? "border-blue-400/50 bg-blue-500/15 text-blue-200"
              : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-500"
          }`}
        >
          {isDirected
            ? t("dsaHub.graphsLesson.visualizer.directedOn")
            : t("dsaHub.graphsLesson.visualizer.undirectedOn")}
        </button>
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
            {t(`dsaHub.shortestPathsLesson.visualizer.presets.${id}`)}
          </button>
        ))}
      </div>

      {/* Algorithm Switcher + Source/Destination Selectors */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["dijkstra", "bellman-ford"] as ShortestPathAlgorithmId[]).map((algo) => (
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
              {t(`dsaHub.shortestPathsLesson.visualizer.algos.${algo}`)}
            </button>
          ))}
        </div>

        {sortedIds.length > 0 && (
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
                {sortedIds.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </label>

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
                {sortedIds.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
      </div>

      {/* Editable Weighted Graph Toolbar */}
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

        {sortedIds.length > 0 && (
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

        {sortedIds.length >= 2 && (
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
            <span className="text-zinc-400">{isDirected ? "->" : "-"}</span>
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
            <label className="flex items-center gap-1 text-zinc-400">
              <span>w:</span>
              <input
                type="number"
                aria-label={t("dsaHub.shortestPathsLesson.visualizer.weightLabel")}
                value={edgeWeight}
                onChange={(e) => setEdgeWeight(Number(e.target.value))}
                min={-25}
                max={99}
                className="w-14 rounded border border-[#252c37] bg-[#090c10] px-1.5 py-1 text-xs text-amber-300"
              />
            </label>
            <button
              type="button"
              onClick={handleUpsertEdge}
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
            disabled={steps.length <= 1}
            onClick={() => {
              if (safeStepIdx >= steps.length - 1) setStepIdx(0);
              setIsPlaying((prev) => !prev);
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-3 font-mono text-xs font-medium text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-40"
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

      {/* Main Split: SVG Canvas + Dist/PQ/Path + Code */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span>V={graph.vertices.length}, E={graph.edges.length}</span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t("dsaHub.shortestPathsLesson.visualizer.legendActive")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                {t("dsaHub.shortestPathsLesson.visualizer.legendPath")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                {t("dsaHub.shortestPathsLesson.visualizer.legendNegCycle")}
              </span>
            </div>
            {step.statusNote && (
              <span
                className={`rounded border px-2 py-0.5 ${
                  step.dijkstraBlocked || step.negativeCycleDetected
                    ? "border-rose-500/45 bg-rose-500/15 text-rose-200"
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
                aria-label={t("dsaHub.shortestPathsLesson.visualizer.title")}
              >
                <defs>
                  <marker id="spv-arrow-default" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748b" />
                  </marker>
                  <marker id="spv-arrow-active" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#fbbf24" />
                  </marker>
                  <marker id="spv-arrow-path" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#10b981" />
                  </marker>
                  <marker id="spv-arrow-neg" markerWidth="7" markerHeight="7" refX="21" refY="3.5" orient="auto">
                    <path d="M0,0 L7,3.5 L0,7 Z" fill="#f43f5e" />
                  </marker>
                </defs>

                {graph.edges.map((e) => {
                  const fromV = vertexMap.get(e.from);
                  const toV = vertexMap.get(e.to);
                  if (!fromV || !toV) return null;

                  const onPath = isPathEdge(e.from, e.to);
                  const active = isActiveEdge(e.from, e.to);
                  const negWarn =
                    isCycleEdge(e.from, e.to) ||
                    (step.dijkstraBlocked && step.negativeEdgeIds.includes(e.id));

                  const stroke = negWarn
                    ? "#f43f5e"
                    : onPath
                    ? "#10b981"
                    : active
                    ? "#fbbf24"
                    : e.weight < 0
                    ? "#fb7185"
                    : "#475569";

                  const marker = !isDirected
                    ? undefined
                    : negWarn
                    ? "url(#spv-arrow-neg)"
                    : onPath
                    ? "url(#spv-arrow-path)"
                    : active
                    ? "url(#spv-arrow-active)"
                    : "url(#spv-arrow-default)";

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
                        strokeWidth={onPath || active || negWarn ? 3 : 2}
                        strokeDasharray={negWarn ? "5 3" : undefined}
                        markerEnd={marker}
                      />
                      <g transform={`translate(${mx}, ${my})`}>
                        <rect
                          x="-13"
                          y="-9"
                          width="26"
                          height="16"
                          rx="4"
                          fill="#090c10"
                          stroke={e.weight < 0 ? "#e11d48" : "#334155"}
                        />
                        <text
                          y="3"
                          textAnchor="middle"
                          fill={e.weight < 0 ? "#fda4af" : "#fbbf24"}
                          fontSize="10.5"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          {e.weight}
                        </text>
                      </g>
                    </g>
                  );
                })}

                {graph.vertices.map((v) => {
                  const isCurr = step.currVertex === v.id;
                  const onPath = step.pathVertices.includes(v.id);
                  const isCycle = step.negativeCycleDetected && step.cycleVertices.includes(v.id);
                  const isFinalized = step.finalizedVertices.includes(v.id);
                  const dVal = step.distances[v.id];

                  let fill = "#141920";
                  let stroke = "#64748b";
                  let textColor = "#e4e4e7";
                  if (isCycle) {
                    fill = "rgba(244, 63, 94, 0.25)";
                    stroke = "#f43f5e";
                    textColor = "#ffe4e6";
                  } else if (onPath) {
                    fill = "rgba(16, 185, 129, 0.28)";
                    stroke = "#10b981";
                    textColor = "#ecfdf5";
                  } else if (isCurr) {
                    fill = "rgba(245, 158, 11, 0.25)";
                    stroke = "#f59e0b";
                    textColor = "#fffbeb";
                  } else if (isFinalized) {
                    fill = "rgba(56, 189, 248, 0.16)";
                    stroke = "#38bdf8";
                    textColor = "#e0f2fe";
                  }

                  return (
                    <g key={v.id}>
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r="20"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr || onPath || isCycle ? "3" : "2"}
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
                        fill={dVal === null ? "#64748b" : "#34d399"}
                        fontSize="10"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        d:{dVal === null ? "∞" : dVal}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {step.dijkstraBlocked && (
            <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-md border border-rose-500/45 bg-rose-500/12 px-3 py-2.5 text-xs text-rose-100">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                <div>
                  <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                    {t("dsaHub.shortestPathsLesson.visualizer.dijkstraBlockedTitle")}
                  </div>
                  <p className="text-rose-100/90">
                    {t("dsaHub.shortestPathsLesson.visualizer.dijkstraBlockedBody")}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setAlgorithm("bellman-ford");
                  setStepIdx(0);
                }}
                className="rounded border border-rose-400/50 bg-rose-500/20 px-2.5 py-1 font-mono text-[11px] font-semibold text-white transition hover:bg-rose-500/35"
              >
                {t("dsaHub.shortestPathsLesson.visualizer.switchToBellman")}
              </button>
            </div>
          )}

          {step.negativeCycleDetected && (
            <div className="flex items-start gap-2.5 rounded-md border border-rose-500/45 bg-rose-500/12 px-3 py-2.5 text-xs text-rose-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <div className="space-y-0.5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-300">
                  {t("dsaHub.shortestPathsLesson.visualizer.negCycleTitle")}
                </div>
                <p className="text-rose-100/90">
                  {t("dsaHub.shortestPathsLesson.visualizer.negCycleBody")}
                </p>
              </div>
            </div>
          )}

          {/* Queue / Pass Info + Reconstructed Path */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {algorithm === "dijkstra"
                  ? t("dsaHub.shortestPathsLesson.visualizer.pqLabel")
                  : t("dsaHub.shortestPathsLesson.visualizer.passLabel")}
              </div>
              {algorithm === "dijkstra" ? (
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  {step.pqSnapshot.length === 0 ? (
                    <span className="text-zinc-500">[]</span>
                  ) : (
                    step.pqSnapshot.map((item, i) => (
                      <span
                        key={`${item.vertex}-${item.dist}-${i}`}
                        className={`rounded border px-1.5 py-0.5 ${
                          item.stale
                            ? "border-zinc-700 bg-zinc-900 text-zinc-500 line-through"
                            : "border-amber-500/35 bg-amber-500/12 text-amber-200"
                        }`}
                      >
                        ({item.dist}, {item.vertex})
                      </span>
                    ))
                  )}
                </div>
              ) : (
                <div className="text-sky-300">
                  {t("dsaHub.shortestPathsLesson.visualizer.passStatus", {
                    pass: step.passNumber ?? 0,
                    maxPasses: Math.max(0, (step.totalPasses ?? 1) - 1),
                    checkPass: step.totalPasses ?? 0,
                  })}
                </div>
              )}
            </div>

            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {t("dsaHub.shortestPathsLesson.visualizer.reconstructedLabel")} ({startId || "—"} -&gt; {targetId || "—"})
              </div>
              <div className={step.negativeCycleDetected || step.dijkstraBlocked ? "text-rose-300" : "text-emerald-300"}>
                {step.dijkstraBlocked
                  ? t("dsaHub.shortestPathsLesson.visualizer.blockedShort")
                  : step.negativeCycleDetected
                  ? t("dsaHub.shortestPathsLesson.visualizer.negCycleShort")
                  : step.pathVertices.length > 0
                  ? `${step.pathVertices.join(" -> ")} (${t("dsaHub.shortestPathsLesson.visualizer.costLabel")} = ${targetCost ?? 0})`
                  : step.isComplete
                  ? t("dsaHub.shortestPathsLesson.visualizer.unreachableShort")
                  : "…"}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Live Dist/Parent Table + Synchronized Code + Explanation */}
        <div className="flex flex-col justify-between space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              {t("dsaHub.shortestPathsLesson.visualizer.distTableTitle")}
            </div>
            <div className="flex flex-wrap gap-1.5 rounded-md border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-[11px]">
              {sortedIds.length === 0 ? (
                <span className="text-zinc-500">{"{}"}</span>
              ) : (
                sortedIds.map((id) => {
                  const d = step.distances[id];
                  const p = step.parents[id];
                  const inPath = step.pathVertices.includes(id);
                  return (
                    <span
                      key={id}
                      className={`rounded border px-2 py-0.5 ${
                        step.cycleVertices.includes(id)
                          ? "border-rose-500/45 bg-rose-500/15 text-rose-200"
                          : inPath
                          ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-200"
                          : d !== null
                          ? "border-sky-500/35 bg-sky-500/10 text-sky-200"
                          : "border-[#252c37] bg-[#141920] text-zinc-400"
                      }`}
                    >
                      {id}:{d === null ? "∞" : d} ({p ?? "—"})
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
              step.dijkstraBlocked || step.negativeCycleDetected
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
