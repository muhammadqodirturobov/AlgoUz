"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import {
  buildMstPreset,
  buildMstTrace,
  hasAlternativeMstTie,
  MST_ALGORITHMS,
  type MstAlgorithmId,
  type MstPresetId,
  type UndirectedWeightedGraph,
} from "@/lib/dsa/mstVisualizerTraces";
import { InlineCodeText } from "@/components/ui/primitives";

const PRESETS: MstPresetId[] = [
  "simple-connected",
  "dense-graph",
  "equal-weights",
  "disconnected",
  "single",
  "empty",
];

const EXTRA_COORDS = [
  { x: 145, y: 120 },
  { x: 265, y: 140 },
  { x: 385, y: 65 },
  { x: 470, y: 215 },
  { x: 160, y: 225 },
  { x: 525, y: 75 },
];

export default function MstVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [preset, setPreset] = useState<MstPresetId>("simple-connected");
  const initial = useMemo(() => buildMstPreset("simple-connected"), []);
  const [graph, setGraph] = useState<UndirectedWeightedGraph>(initial.graph);
  const [algorithm, setAlgorithm] = useState<MstAlgorithmId>("prim");
  const [startId, setStartId] = useState<string>(initial.defaultStart);

  const [edgeFrom, setEdgeFrom] = useState<string>("A");
  const [edgeTo, setEdgeTo] = useState<string>("F");
  const [edgeWeight, setEdgeWeight] = useState<number>(3);
  const [removeTarget, setRemoveTarget] = useState<string>("F");

  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const steps = useMemo(
    () => buildMstTrace(algorithm, graph, startId),
    [algorithm, graph, startId]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx];
  const codeLines = MST_ALGORITHMS[algorithm].codeLines;
  const hasTieAlt = useMemo(() => hasAlternativeMstTie(graph), [graph]);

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

  const applyPreset = (id: MstPresetId) => {
    setIsPlaying(false);
    setPreset(id);
    const next = buildMstPreset(id);
    setGraph(next.graph);
    setStartId(next.defaultStart);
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
    setRemoveTarget(ids[ids.length - 1] ?? "");
    setEdgeFrom(ids[0] ?? "");
    setEdgeTo(ids[ids.length - 1] ?? "");
    setStepIdx(0);
  };

  const handleUpsertEdge = () => {
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) return;
    const clampedWeight = Number.isFinite(edgeWeight)
      ? Math.max(-20, Math.min(99, Math.trunc(edgeWeight)))
      : 1;
    setIsPlaying(false);
    setGraph((prev) => {
      const idx = prev.edges.findIndex(
        (e) =>
          (e.from === edgeFrom && e.to === edgeTo) ||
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
      edges: prev.edges.filter(
        (e) =>
          !(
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

  const matchUndirected = (a: string, b: string, u: string, v: string) =>
    (a === u && b === v) || (a === v && b === u);

  const isMstEdge = (from: string, to: string) =>
    step.mstEdges.some((e) => matchUndirected(e.from, e.to, from, to));

  const isActiveEdge = (from: string, to: string) =>
    Boolean(step.activeEdge && matchUndirected(step.activeEdge[0], step.activeEdge[1], from, to));

  const isRejectedEdge = (from: string, to: string) =>
    Boolean(
      (step.rejectedEdge &&
        matchUndirected(step.rejectedEdge[0], step.rejectedEdge[1], from, to)) ||
        step.rejectedEdges.some(([a, b]) => matchUndirected(a, b, from, to))
    );

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#0d1015] p-4 text-zinc-100 sm:p-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252c37] pb-3.5">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-emerald-400" />
          <div>
            <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {t("dsaHub.mstLesson.visualizer.eyebrow")}
            </div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              {t("dsaHub.mstLesson.visualizer.title")}
            </h3>
          </div>
        </div>

        <span className="rounded border border-[#252c37] bg-[#141920] px-2.5 py-1 font-mono text-[11px] text-zinc-300">
          {t("dsaHub.mstLesson.visualizer.undirectedBadge")}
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
            {t(`dsaHub.mstLesson.visualizer.presets.${id}`)}
          </button>
        ))}
      </div>

      {/* Algorithm Switcher + Source selector (Prim) + Tie Note */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["prim", "kruskal"] as MstAlgorithmId[]).map((algo) => (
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
              {t(`dsaHub.mstLesson.visualizer.algos.${algo}`)}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {algorithm === "prim" && sortedIds.length > 0 && (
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
          )}

          {hasTieAlt && (
            <span className="rounded border border-violet-500/35 bg-violet-500/12 px-2.5 py-1 text-[11px] text-violet-200">
              {t("dsaHub.mstLesson.visualizer.tieBadge")}
            </span>
          )}
        </div>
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
            <span className="text-zinc-400">--</span>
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
                min={-20}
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

      {/* Main Split: Canvas + State Strips + Code */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span>V={graph.vertices.length}, E={graph.edges.length}</span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                {t("dsaHub.mstLesson.visualizer.legendMst")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t("dsaHub.mstLesson.visualizer.legendActive")}
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                {t("dsaHub.mstLesson.visualizer.legendRejected")}
              </span>
            </div>
            {step.statusNote && (
              <span
                className={`rounded border px-2 py-0.5 ${
                  step.rejectedEdge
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
                aria-label={t("dsaHub.mstLesson.visualizer.title")}
              >
                {graph.edges.map((e) => {
                  const fromV = vertexMap.get(e.from);
                  const toV = vertexMap.get(e.to);
                  if (!fromV || !toV) return null;

                  const inMst = isMstEdge(e.from, e.to);
                  const active = isActiveEdge(e.from, e.to);
                  const rejected = isRejectedEdge(e.from, e.to);

                  const stroke = active
                    ? "#fbbf24"
                    : inMst
                    ? "#10b981"
                    : rejected
                    ? "#f43f5e"
                    : "#475569";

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
                        strokeWidth={active || inMst ? 3.2 : rejected ? 2.2 : 1.8}
                        strokeDasharray={rejected ? "5 4" : undefined}
                      />
                      <g transform={`translate(${mx}, ${my})`}>
                        <rect
                          x="-12"
                          y="-9"
                          width="24"
                          height="16"
                          rx="4"
                          fill="#090c10"
                          stroke={inMst ? "#10b981" : rejected ? "#e11d48" : "#334155"}
                        />
                        <text
                          y="3"
                          textAnchor="middle"
                          fill={inMst ? "#6ee7b7" : rejected ? "#fda4af" : "#fbbf24"}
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
                  const inTree = step.mstVertices.includes(v.id);

                  let fill = "#141920";
                  let stroke = "#64748b";
                  let textColor = "#e4e4e7";
                  if (isCurr) {
                    fill = "rgba(245, 158, 11, 0.25)";
                    stroke = "#f59e0b";
                    textColor = "#fffbeb";
                  } else if (inTree) {
                    fill = "rgba(16, 185, 129, 0.24)";
                    stroke = "#10b981";
                    textColor = "#ecfdf5";
                  }

                  return (
                    <g key={v.id}>
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r="20"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr || inTree ? "3" : "2"}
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
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* Summary Row: Total Weight + Edges / Forest + Frontier or Sorted Edges */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {step.isForest
                  ? t("dsaHub.mstLesson.visualizer.forestTotalLabel")
                  : t("dsaHub.mstLesson.visualizer.mstTotalLabel")}
              </div>
              <div className="text-emerald-300">
                {step.totalWeight} ({step.mstEdges.length} / {Math.max(0, graph.vertices.length - 1)}{" "}
                {t("dsaHub.mstLesson.visualizer.edgesUnit")})
              </div>
            </div>

            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-500">
                {t("dsaHub.mstLesson.visualizer.selectedEdgesLabel")}
              </div>
              <div className="text-sky-300">
                {step.mstEdges.length === 0
                  ? "[]"
                  : step.mstEdges.map((e) => `${e.from}-${e.to}(${e.weight})`).join(", ")}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Frontier / DSU + Code + Explanation */}
        <div className="flex flex-col justify-between space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          {algorithm === "prim" ? (
            <div className="space-y-1.5">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                {t("dsaHub.mstLesson.visualizer.primPqTitle")}
              </div>
              <div className="flex flex-wrap gap-1.5 rounded-md border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-[11px]">
                {step.pqSnapshot.length === 0 ? (
                  <span className="text-zinc-500">[]</span>
                ) : (
                  step.pqSnapshot.map((item, i) => (
                    <span
                      key={`${item.from}-${item.to}-${item.weight}-${i}`}
                      className={`rounded border px-1.5 py-0.5 ${
                        item.stale
                          ? "border-rose-500/35 bg-rose-500/10 text-rose-300 line-through"
                          : "border-amber-500/35 bg-amber-500/12 text-amber-200"
                      }`}
                    >
                      ({item.weight}: {item.from}-{item.to})
                    </span>
                  ))
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="space-y-1.5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {t("dsaHub.mstLesson.visualizer.dsuTitle")}
                </div>
                <div className="flex flex-wrap gap-1.5 rounded-md border border-[#252c37] bg-[#090c10] p-2 font-mono text-[11px]">
                  {sortedIds.length === 0 ? (
                    <span className="text-zinc-500">{"{}"}</span>
                  ) : (
                    sortedIds.map((id) => (
                      <span
                        key={id}
                        className="rounded border border-[#252c37] bg-[#141920] px-1.5 py-0.5 text-sky-200"
                      >
                        {id}-&gt;{step.dsuParents[id] ?? id}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                  {t("dsaHub.mstLesson.visualizer.sortedEdgesTitle")}
                </div>
                <div className="flex max-h-24 flex-wrap gap-1.5 overflow-y-auto rounded-md border border-[#252c37] bg-[#090c10] p-2 font-mono text-[11px]">
                  {step.sortedEdges.length === 0 ? (
                    <span className="text-zinc-500">[]</span>
                  ) : (
                    step.sortedEdges.map((row) => (
                      <span
                        key={row.id}
                        className={`rounded border px-1.5 py-0.5 ${
                          row.status === "accepted"
                            ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-200"
                            : row.status === "rejected"
                            ? "border-rose-500/40 bg-rose-500/15 text-rose-300 line-through"
                            : row.status === "active"
                            ? "border-amber-500/50 bg-amber-500/20 text-amber-200"
                            : "border-[#252c37] bg-[#141920] text-zinc-400"
                        }`}
                      >
                        {row.from}-{row.to}:{row.weight}
                      </span>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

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
              step.rejectedEdge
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
