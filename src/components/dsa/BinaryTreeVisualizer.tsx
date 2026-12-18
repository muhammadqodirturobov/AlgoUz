"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import {
  buildTreeOperationTrace,
  TREE_OPERATIONS,
  type TreeOperationId,
  type TreePresetId,
} from "@/lib/dsa/treeVisualizerTraces";

const PRESETS: TreePresetId[] = ["balanced-bst", "skewed-bst", "general-binary"];
const OPERATIONS: TreeOperationId[] = [
  "preorder",
  "inorder",
  "postorder",
  "level-order",
  "bst-search",
  "bst-insert",
  "bst-delete",
];

const DELETE_CASE_CHIPS: Array<{
  val: number;
  caseKey: "leaf" | "oneChild" | "twoChildren" | "root";
}> = [
  { val: 20, caseKey: "leaf" },
  { val: 70, caseKey: "oneChild" },
  { val: 30, caseKey: "twoChildren" },
  { val: 50, caseKey: "root" },
];

export default function BinaryTreeVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [preset, setPreset] = useState<TreePresetId>("balanced-bst");
  const [operation, setOperation] = useState<TreeOperationId>("inorder");
  const [targetInput, setTargetInput] = useState<string>("65");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const parsedTarget = useMemo(() => {
    const n = Number.parseInt(targetInput.trim(), 10);
    return Number.isNaN(n) ? 65 : n;
  }, [targetInput]);

  const usingBstFallback =
    operation.startsWith("bst-") && preset === "general-binary";

  const steps = useMemo(
    () => buildTreeOperationTrace(operation, preset, { value: parsedTarget }),
    [operation, preset, parsedTarget]
  );

  const safeStepIdx = Math.min(stepIdx, Math.max(0, steps.length - 1));
  const step = steps[safeStepIdx] ?? steps[0];
  const codeLines = TREE_OPERATIONS[operation].codeLines;

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, 950);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, steps.length]);

  const handleSelectOperation = (op: TreeOperationId) => {
    setIsPlaying(false);
    setOperation(op);
    setStepIdx(0);
    if (op === "bst-search") setTargetInput("65");
    if (op === "bst-insert") setTargetInput("35");
    if (op === "bst-delete") setTargetInput("30");
  };

  const handleSelectPreset = (nextPreset: TreePresetId) => {
    setIsPlaying(false);
    setPreset(nextPreset);
    setStepIdx(0);
    if (nextPreset === "skewed-bst") {
      if (operation === "bst-search") setTargetInput("55");
      if (operation === "bst-insert") setTargetInput("30");
      if (operation === "bst-delete") setTargetInput("40");
    } else if (nextPreset === "balanced-bst") {
      if (operation === "bst-search") setTargetInput("65");
      if (operation === "bst-insert") setTargetInput("35");
      if (operation === "bst-delete") setTargetInput("30");
    }
  };

  const nodeMap = useMemo(() => {
    const map = new Map<string, (typeof step.nodes)[number]>();
    for (const n of step.nodes) map.set(n.id, n);
    return map;
  }, [step.nodes]);

  const needsValueInput = operation.startsWith("bst-");

  return (
    <div className="theme-dark space-y-4 rounded-xl border border-[#252c37] bg-[#090c10] p-4 text-zinc-100 sm:p-5">
      {/* Header & Tree Preset Selector */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#252c37] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10b981]">
            <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t("dsaHub.binaryTreesLesson.visualizer.eyebrow")}</span>
          </div>
          <h3 className="mt-1 text-base font-semibold text-white">
            {t("dsaHub.binaryTreesLesson.visualizer.title")}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => handleSelectPreset(p)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                preset === p
                  ? "border-[#10b981]/60 bg-[#10b981]/15 font-semibold text-emerald-200"
                  : "border-[#252c37] bg-[#141920] text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {t(`dsaHub.binaryTreesLesson.visualizer.presets.${p}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Operation Buttons */}
      <div className="flex flex-wrap gap-1.5">
        {OPERATIONS.map((op) => (
          <button
            key={op}
            type="button"
            onClick={() => handleSelectOperation(op)}
            className={`rounded-md border px-2.5 py-1.5 font-mono text-xs font-medium transition ${
              operation === op
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                : "border-[#252c37] bg-[#141920] text-zinc-300 hover:border-zinc-600 hover:text-white"
            }`}
          >
            {t(`dsaHub.binaryTreesLesson.visualizer.ops.${op}`)}
          </button>
        ))}
      </div>

      {/* Notice if BST op requested on general binary tree */}
      {usingBstFallback && (
        <div className="rounded-md border border-amber-500/35 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          {t("dsaHub.binaryTreesLesson.visualizer.bstFallbackNote")}
        </div>
      )}

      {/* Parameter Bar for Search / Insert / Delete */}
      {needsValueInput && (
        <div className="flex flex-wrap items-center gap-2 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2.5">
          <label className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <span>{t("dsaHub.binaryTreesLesson.visualizer.valueLabel")}:</span>
            <input
              type="number"
              value={targetInput}
              onChange={(e) => {
                setIsPlaying(false);
                setTargetInput(e.target.value);
                setStepIdx(0);
              }}
              className="w-20 rounded border border-[#252c37] bg-[#090c10] px-2 py-1 font-mono text-xs text-white focus:border-[#10b981] focus:outline-none"
            />
          </label>

          {operation === "bst-search" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { val: "65", label: "65" },
                { val: "45", label: "45 (miss)" },
              ].map((chip) => (
                <button
                  key={chip.val}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setTargetInput(chip.val);
                    setStepIdx(0);
                  }}
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] transition ${
                    targetInput === chip.val
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                      : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>
          )}

          {operation === "bst-insert" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {["35", "75", "15"].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setTargetInput(val);
                    setStepIdx(0);
                  }}
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] transition ${
                    targetInput === val
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                      : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  +{val}
                </button>
              ))}
            </div>
          )}

          {operation === "bst-delete" && preset !== "skewed-bst" && (
            <div className="flex flex-wrap items-center gap-1.5">
              {DELETE_CASE_CHIPS.map((chip) => (
                <button
                  key={chip.val}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setTargetInput(String(chip.val));
                    setStepIdx(0);
                  }}
                  className={`rounded border px-2 py-0.5 font-mono text-[11px] transition ${
                    targetInput === String(chip.val)
                      ? "border-rose-400/60 bg-rose-500/15 text-rose-200"
                      : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {t(`dsaHub.binaryTreesLesson.visualizer.deleteChips.${chip.caseKey}`, {
                    val: chip.val,
                  })}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Playback Toolbar */}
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

      {/* Main Split: Tree SVG Canvas + Auxiliary & Code Panel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* SVG Tree Canvas */}
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
            <div className="flex flex-wrap items-center gap-3 text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                {t("dsaHub.binaryTreesLesson.visualizer.legendCurr")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                {t("dsaHub.binaryTreesLesson.visualizer.legendVisited")}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                {t("dsaHub.binaryTreesLesson.visualizer.legendMatch")}
              </span>
            </div>

            {step.comparisonNote && (
              <span className="rounded border border-[#252c37] bg-[#090c10] px-2 py-0.5 text-emerald-300">
                {step.comparisonNote}
              </span>
            )}
          </div>

          <div className="rounded-md border border-[#252c37] bg-[#090c10] p-2">
            {step.nodes.length === 0 ? (
              <div className="flex h-52 items-center justify-center font-mono text-xs text-zinc-500">
                root = None
              </div>
            ) : (
              <svg
                viewBox="0 0 600 280"
                className="h-auto w-full"
                role="img"
                aria-label={t("dsaHub.binaryTreesLesson.visualizer.title")}
              >
                {/* Edges */}
                {step.nodes.map((node) => {
                  const x1 = node.x * 6;
                  const y1 = node.y * 2.8;
                  const children = [node.leftId, node.rightId].filter(
                    (id): id is string => Boolean(id)
                  );
                  return children.map((childId) => {
                    const child = nodeMap.get(childId);
                    if (!child) return null;
                    const x2 = child.x * 6;
                    const y2 = child.y * 2.8;
                    const isActiveEdge =
                      step.highlightEdge &&
                      step.highlightEdge[0] === node.id &&
                      step.highlightEdge[1] === child.id;
                    return (
                      <line
                        key={`${node.id}->${child.id}`}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke={isActiveEdge ? "#fbbf24" : "#334155"}
                        strokeWidth={isActiveEdge ? 3 : 2}
                      />
                    );
                  });
                })}

                {/* Nodes */}
                {step.nodes.map((node) => {
                  const cx = node.x * 6;
                  const cy = node.y * 2.8;
                  const isCurr = step.currId === node.id;
                  const isMatch = step.matchedId === node.id;
                  const isVisited = step.visitedIds.includes(node.id);
                  const isRoot = step.rootId === node.id;

                  let fill = "#141920";
                  let stroke = "#475569";
                  let textColor = "#e4e4e7";
                  if (isMatch) {
                    fill = "rgba(16, 185, 129, 0.25)";
                    stroke = "#10b981";
                    textColor = "#ecfdf5";
                  } else if (isCurr) {
                    fill = "rgba(245, 158, 11, 0.24)";
                    stroke = "#f59e0b";
                    textColor = "#fffbeb";
                  } else if (isVisited) {
                    fill = "rgba(59, 130, 246, 0.2)";
                    stroke = "#60a5fa";
                    textColor = "#dbeafe";
                  }

                  return (
                    <g key={node.id} transform={`translate(${cx}, ${cy})`}>
                      {isRoot && (
                        <text
                          y="-26"
                          textAnchor="middle"
                          fill="#10b981"
                          fontSize="10"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          root
                        </text>
                      )}
                      <circle
                        r="20"
                        fill={fill}
                        stroke={stroke}
                        strokeWidth={isCurr || isMatch ? 2.5 : 1.8}
                      />
                      <text
                        y="5"
                        textAnchor="middle"
                        fill={textColor}
                        fontSize="13"
                        fontFamily="monospace"
                        fontWeight="700"
                      >
                        {node.val}
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
          </div>

          {/* Live Output & Auxiliary Queue/Stack Strip */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                {t("dsaHub.binaryTreesLesson.visualizer.outputLabel")}
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5 text-emerald-300">
                {step.outputValues.length === 0 ? (
                  <span className="text-zinc-500">[]</span>
                ) : (
                  step.outputValues.map((v, idx) => (
                    <span
                      key={`${v}-${idx}`}
                      className="rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[11px]"
                    >
                      {v}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-md border border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs">
              <div className="text-[10px] uppercase tracking-wider text-zinc-400">
                {step.auxLabel[lang]}
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5 text-blue-300">
                {step.auxItems.length === 0 ? (
                  <span className="text-zinc-500">[]</span>
                ) : (
                  step.auxItems.map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="rounded border border-blue-500/35 bg-blue-500/10 px-1.5 py-0.5 text-[11px]"
                    >
                      {item}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Synchronized Code + Step Explanation */}
        <div className="space-y-3 rounded-lg border border-[#252c37] bg-[#141920] p-4 lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            {t("dsaHub.binaryTreesLesson.visualizer.codeTitle")}
          </div>

          <div className="overflow-x-auto rounded-md border border-[#252c37] bg-[#090c10] p-2.5 font-mono text-xs leading-relaxed">
            {codeLines.map((line, idx) => {
              const lineNumber = idx + 1;
              const isActive = step.activeLine === lineNumber;
              return (
                <div
                  key={lineNumber}
                  className={`flex items-start gap-2.5 rounded px-2 py-0.5 ${
                    isActive
                      ? "bg-[#10b981]/18 text-emerald-100"
                      : "text-zinc-400"
                  }`}
                >
                  <span className="w-4 shrink-0 select-none text-right text-[10px] text-zinc-600">
                    {lineNumber}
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
