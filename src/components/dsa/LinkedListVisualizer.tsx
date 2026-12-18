"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useI18n } from "@/lib/I18nProvider";
import { InlineCodeText } from "@/components/ui/primitives";
import {
  buildLinkedListOperationTrace,
  LINKED_LIST_OPERATIONS,
  type LinkedListOpKind,
  type VisualListNode,
} from "@/lib/dsa/linkedListVisualizerTraces";

const SPEED_OPTIONS = [
  { label: "0.5x", ms: 2000 },
  { label: "1x", ms: 1200 },
  { label: "1.5x", ms: 800 },
  { label: "2x", ms: 500 },
] as const;

const PRESET_LISTS = [
  { id: "standard", label: "[10, 20, 30, 40]", values: [10, 20, 30, 40] },
  { id: "short", label: "[5, 12, 24]", values: [5, 12, 24] },
  { id: "single", label: "[7]", values: [7] },
] as const;

const OPERATION_ORDER: LinkedListOpKind[] = [
  "traverse",
  "search",
  "insert-head",
  "insert-tail",
  "insert-after",
  "delete",
];

function getNodeTargetLabel(
  nodes: VisualListNode[],
  nextId: string | null,
  pendingNode?: { id: string; val: number } | null
): string {
  if (nextId === null) return "None";
  if (pendingNode && pendingNode.id === nextId) return String(pendingNode.val);
  const found = nodes.find((n) => n.id === nextId);
  return found ? String(found.val) : "None";
}

export default function LinkedListVisualizer() {
  const { t } = useTranslation("modules");
  const { lang } = useI18n();

  const [op, setOp] = useState<LinkedListOpKind>("traverse");
  const [presetId, setPresetId] = useState<string>(PRESET_LISTS[0].id);
  const [targetVal, setTargetVal] = useState<number>(20);
  const [newVal, setNewVal] = useState<number>(25);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState<number>(1200);

  const activePreset = useMemo(
    () => PRESET_LISTS.find((p) => p.id === presetId) ?? PRESET_LISTS[0],
    [presetId]
  );

  // Keep sensible default target when preset or op changes
  const handleSelectOp = (nextOp: LinkedListOpKind) => {
    setIsPlaying(false);
    setOp(nextOp);
    setStepIndex(0);
    const defaultTarget =
      activePreset.values[Math.min(1, activePreset.values.length - 1)] ?? 10;
    if (nextOp === "search") {
      setTargetVal(activePreset.values[activePreset.values.length - 1] ?? 10);
    } else if (nextOp === "insert-after" || nextOp === "delete") {
      setTargetVal(defaultTarget);
    }
    if (nextOp === "insert-head") setNewVal(5);
    if (nextOp === "insert-tail") setNewVal(50);
    if (nextOp === "insert-after") setNewVal(25);
  };

  const handleSelectPreset = (nextId: string) => {
    const found = PRESET_LISTS.find((p) => p.id === nextId) ?? PRESET_LISTS[0];
    setIsPlaying(false);
    setPresetId(nextId);
    setStepIndex(0);
    setTargetVal(found.values[Math.min(1, found.values.length - 1)] ?? found.values[0]);
  };

  const steps = useMemo(
    () =>
      buildLinkedListOperationTrace(op, [...activePreset.values], {
        target: targetVal,
        newValue: newVal,
      }),
    [op, activePreset.values, targetVal, newVal]
  );

  const safeStepIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[safeStepIndex] ?? steps[0];
  const codeLines = LINKED_LIST_OPERATIONS[op].codeLines;

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIndex >= steps.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIndex, steps.length, speedMs]);

  const handleTogglePlay = () => {
    if (safeStepIndex >= steps.length - 1) {
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  };

  const needsTargetSelector =
    op === "search" || op === "insert-after" || op === "delete";
  const needsNewValSelector =
    op === "insert-head" || op === "insert-tail" || op === "insert-after";

  const targetChoices = useMemo(() => {
    if (op === "search" || op === "delete") {
      return [...activePreset.values, 99];
    }
    return [...activePreset.values];
  }, [op, activePreset.values]);

  const newValChoices = [5, 25, 50, 99];

  return (
    <div className="space-y-4 rounded-lg border border-[#252c37] bg-[#090c10] p-4 sm:p-5">
      {/* Header & Operation Tabs */}
      <div className="flex flex-col gap-3 border-b border-[#252c37] pb-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#10b981]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t("dsaHub.linkedListsLesson.visualizer.title")}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-zinc-400">
              {t("dsaHub.linkedListsLesson.visualizer.subtitle")}
            </p>
          </div>

          {/* Preset List Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono text-[11px] text-zinc-500">
              {t("dsaHub.linkedListsLesson.visualizer.listLabel")}:
            </span>
            {PRESET_LISTS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.id)}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] transition ${
                  preset.id === presetId
                    ? "border-[#10b981]/50 bg-[#10b981]/12 font-semibold text-emerald-200"
                    : "border-[#252c37] bg-[#141920] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Operation Selector */}
        <div className="flex flex-wrap items-center gap-1.5">
          {OPERATION_ORDER.map((opId) => (
            <button
              key={opId}
              type="button"
              onClick={() => handleSelectOp(opId)}
              className={`rounded-md border px-2.5 py-1.5 font-mono text-xs transition ${
                op === opId
                  ? "border-blue-400/60 bg-blue-500/15 font-semibold text-blue-200"
                  : "border-[#252c37] bg-[#141920] text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
              }`}
            >
              {t(`dsaHub.linkedListsLesson.visualizer.ops.${opId}`)}
            </button>
          ))}
        </div>

        {/* Contextual Parameters */}
        {(needsTargetSelector || needsNewValSelector) && (
          <div className="flex flex-wrap items-center gap-4 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2 font-mono text-xs">
            {needsTargetSelector && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-zinc-400">
                  {op === "insert-after"
                    ? t("dsaHub.linkedListsLesson.visualizer.afterNodeLabel")
                    : t("dsaHub.linkedListsLesson.visualizer.targetLabel")}
                  :
                </span>
                {targetChoices.map((choice) => (
                  <button
                    key={`t-${choice}`}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setTargetVal(choice);
                      setStepIndex(0);
                    }}
                    className={`rounded border px-2 py-0.5 text-[11px] transition ${
                      targetVal === choice
                        ? "border-amber-400 bg-amber-500/15 font-semibold text-amber-200"
                        : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}

            {needsNewValSelector && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-zinc-400">
                  {t("dsaHub.linkedListsLesson.visualizer.newValLabel")}:
                </span>
                {newValChoices.map((choice) => (
                  <button
                    key={`nv-${choice}`}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setNewVal(choice);
                      setStepIndex(0);
                    }}
                    className={`rounded border px-2 py-0.5 text-[11px] transition ${
                      newVal === choice
                        ? "border-violet-400 bg-violet-500/15 font-semibold text-violet-200"
                        : "border-[#252c37] bg-[#090c10] text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {choice}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Playback Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#252c37] bg-[#141920] px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex((prev) => Math.max(0, prev - 1));
            }}
            disabled={safeStepIndex === 0}
            aria-label={t("practiceLab.flagship.animation.prev")}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#090c10] px-2.5 text-xs text-zinc-200 transition hover:bg-[#1b1f26] disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {t("dsaHub.linkedListsLesson.visualizer.prevBtn")}
            </span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#10b981] px-3 text-xs font-semibold text-white transition hover:bg-[#059669]"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>{t("practiceLab.flagship.animation.pause")}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{t("practiceLab.flagship.animation.play")}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
            }}
            disabled={safeStepIndex >= steps.length - 1}
            aria-label={t("practiceLab.flagship.animation.next")}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#090c10] px-2.5 text-xs text-zinc-200 transition hover:bg-[#1b1f26] disabled:opacity-40"
          >
            <span className="hidden sm:inline">
              {t("dsaHub.linkedListsLesson.visualizer.nextBtn")}
            </span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(0);
            }}
            aria-label={t("practiceLab.flagship.animation.reset")}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-[#252c37] bg-[#090c10] px-2.5 text-xs text-zinc-300 transition hover:bg-[#1b1f26]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">
              {t("practiceLab.flagship.animation.reset")}
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 rounded-md border border-[#252c37] bg-[#090c10] p-0.5">
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSpeedMs(opt.ms)}
                className={`rounded-md px-2 py-1 font-mono text-[11px] transition ${
                  speedMs === opt.ms
                    ? "bg-[#10b981] font-semibold text-white"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-zinc-400">
            {t("practiceLab.flagship.animation.stepCounter", {
              current: safeStepIndex + 1,
              total: steps.length,
            })}
          </span>
        </div>
      </div>

      {/* Visual Linked List Stage */}
      <div className="space-y-4 rounded-md border border-[#252c37] bg-[#141920] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="uppercase tracking-wider text-teal-300">
            {t("practiceLab.flagship.animation.stages.linkedListNodes")}
          </span>
          <div className="flex flex-wrap items-center gap-3 text-[11px]">
            <span className="text-blue-300">
              head ={" "}
              {currentStep.headId
                ? currentStep.nodes.find((n) => n.id === currentStep.headId)?.val ??
                  "None"
                : "None"}
            </span>
            {currentStep.prevId && (
              <span className="text-blue-300">
                prev ={" "}
                {currentStep.nodes.find((n) => n.id === currentStep.prevId)?.val ??
                  "None"}
              </span>
            )}
            <span className="text-amber-300">
              curr ={" "}
              {currentStep.currId
                ? currentStep.nodes.find((n) => n.id === currentStep.currId)?.val ??
                  "None"
                : "None"}
            </span>
            {currentStep.pendingNode && (
              <span className="text-violet-300">
                new_node = {currentStep.pendingNode.val}
              </span>
            )}
          </div>
        </div>

        {/* Pending Node Staging Area (before splice) */}
        {currentStep.pendingNode && (
          <div className="flex flex-wrap items-center gap-3 rounded-md border border-dashed border-violet-500/45 bg-violet-500/10 px-3 py-2.5 font-mono text-xs">
            <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[11px] font-semibold text-violet-200">
              new_node
            </span>
            <div className="flex items-center gap-2">
              <div className="flex h-11 min-w-[68px] flex-col items-center justify-center rounded-md border border-violet-400 bg-[#090c10] px-2.5">
                <span className="text-sm font-bold text-white">
                  {currentStep.pendingNode.val}
                </span>
                <span className="text-[10px] text-violet-300">
                  next →{" "}
                  {getNodeTargetLabel(
                    currentStep.nodes,
                    currentStep.pendingNode.nextId,
                    currentStep.pendingNode
                  )}
                </span>
              </div>
              <span className="text-[11px] text-violet-200">
                {currentStep.pendingNode.nextId === null
                  ? t("dsaHub.linkedListsLesson.visualizer.unlinkedNote")
                  : t("dsaHub.linkedListsLesson.visualizer.linkedNextNote", {
                      target: getNodeTargetLabel(
                        currentStep.nodes,
                        currentStep.pendingNode.nextId
                      ),
                    })}
              </span>
            </div>
          </div>
        )}

        {/* Main Chain Canvas */}
        <div className="overflow-x-auto pb-1">
          <div className="flex min-w-max items-center gap-2 py-3">
            {/* head pointer indicator */}
            <div className="flex items-center gap-1.5">
              <span className="rounded border border-blue-500/45 bg-blue-500/15 px-2 py-1 font-mono text-[11px] font-bold text-blue-200">
                head
              </span>
              <ArrowRight className="h-4 w-4 text-blue-400" aria-hidden="true" />
            </div>

            {currentStep.headId === null && (
              <span className="rounded-md border border-dashed border-[#252c37] bg-[#090c10] px-3 py-2 font-mono text-xs text-zinc-400">
                None
              </span>
            )}

            {currentStep.nodes.map((node, idx) => {
              const isHead = currentStep.headId === node.id;
              const isCurr = currentStep.currId === node.id;
              const isPrev = currentStep.prevId === node.id;
              const isNew = currentStep.newNodeId === node.id && !currentStep.pendingNode;
              const isMatched = currentStep.matchedId === node.id;
              const isRemoved = currentStep.removedId === node.id;
              const isVisited = node.status === "visited";
              const isLinkHighlighted =
                currentStep.highlightedLink?.fromId === node.id;
              const nextLabel = getNodeTargetLabel(
                currentStep.nodes,
                node.nextId,
                currentStep.pendingNode
              );

              return (
                <div key={node.id} className="flex items-center gap-2">
                  <div className="flex flex-col items-center">
                    {/* Pointer Badges Above Node */}
                    <div className="mb-1.5 flex h-4 flex-wrap justify-center gap-1 font-mono text-[10px]">
                      {isHead && (
                        <span className="rounded bg-blue-500/20 px-1.5 text-blue-300">
                          head
                        </span>
                      )}
                      {isPrev && (
                        <span className="rounded bg-blue-500/20 px-1.5 text-blue-300">
                          prev
                        </span>
                      )}
                      {isCurr && (
                        <span className="rounded bg-amber-500/20 px-1.5 text-amber-300">
                          curr
                        </span>
                      )}
                      {isNew && (
                        <span className="rounded bg-violet-500/20 px-1.5 text-violet-300">
                          new
                        </span>
                      )}
                      {isRemoved && (
                        <span className="rounded bg-rose-500/20 px-1.5 text-rose-300">
                          unlinked
                        </span>
                      )}
                    </div>

                    {/* Node Box */}
                    <div
                      className={`flex h-14 min-w-[74px] flex-col items-center justify-center rounded-md border px-2.5 font-mono transition-all motion-reduce:transition-none ${
                        isRemoved
                          ? "border-rose-500/50 bg-rose-500/10 text-rose-200 opacity-50 line-through"
                          : isMatched
                          ? "border-emerald-400 bg-emerald-500/20 text-white"
                          : isCurr
                          ? "border-amber-400 bg-amber-500/15 text-white"
                          : isPrev
                          ? "border-blue-400 bg-blue-500/15 text-blue-100"
                          : isVisited
                          ? "border-teal-400/70 bg-teal-500/10 text-teal-100"
                          : "border-teal-500/40 bg-[#090c10] text-zinc-200"
                      }`}
                    >
                      <span className="text-sm font-bold">{node.val}</span>
                      <span className="text-[10px] text-zinc-400">
                        next → {nextLabel}
                      </span>
                    </div>
                  </div>

                  {/* Connector to Next */}
                  {idx < currentStep.nodes.length - 1 && (
                    <div className="mt-5 flex items-center">
                      {isRemoved ? (
                        <span className="font-mono text-xs text-rose-400">×</span>
                      ) : currentStep.nodes[idx + 1]?.id ===
                          currentStep.removedId &&
                        node.nextId !== currentStep.nodes[idx + 1]?.id ? (
                        <span
                          title="Bypassed"
                          className="rounded border border-emerald-500/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-emerald-300"
                        >
                          ↷ {nextLabel}
                        </span>
                      ) : (
                        <ArrowRight
                          className={`h-4 w-4 ${
                            isLinkHighlighted
                              ? "text-emerald-400"
                              : "text-teal-400/75"
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Final None Terminator when list is non-empty */}
            {currentStep.headId !== null && (
              <div className="mt-5 flex items-center gap-2">
                <ArrowRight
                  className="h-4 w-4 text-teal-400/75"
                  aria-hidden="true"
                />
                <span className="rounded-md border border-dashed border-[#252c37] bg-[#090c10] px-2.5 py-1.5 font-mono text-xs text-zinc-400">
                  None
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Variables Inspection */}
      <div className="rounded-md border border-[#252c37] bg-[#141920] p-3.5">
        <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-300">
          {t("practiceLab.flagship.animation.variablesTitle")}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(currentStep.variables).map(([k, v]) => (
            <div
              key={k}
              className="rounded-md border border-violet-500/25 bg-[#090c10] px-2.5 py-1 font-mono text-[11px]"
            >
              <span className="text-zinc-400">{k}: </span>
              <span className="text-violet-300">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Synchronized Python Code & Explanation */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-md border border-[#252c37] bg-[#090c10] p-3.5 lg:col-span-6">
          <div className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            {t("practiceLab.flagship.animation.codeSyncTitle")}
          </div>
          <div className="overflow-x-auto font-mono text-xs">
            {codeLines.map((line, idx) => {
              const lineNum = idx + 1;
              const isActive = currentStep.activeLine === lineNum;
              return (
                <div
                  key={lineNum}
                  className={`flex items-center gap-3 rounded px-2 py-0.5 transition-colors motion-reduce:transition-none ${
                    isActive
                      ? "border-l-2 border-[#10b981] bg-[#10b981]/14 text-white"
                      : "text-zinc-400"
                  }`}
                >
                  <span className="w-4 select-none text-right text-[11px] text-zinc-600">
                    {lineNum}
                  </span>
                  <code className="whitespace-pre">{line}</code>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-md border border-[#10b981]/25 bg-[#10b981]/5 p-4 lg:col-span-6">
          <div>
            <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
              {t("practiceLab.flagship.animation.explanationTitle")}
            </div>
            <p className="text-sm leading-relaxed text-zinc-200">
              <InlineCodeText text={currentStep.explanation[lang]} />
            </p>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#242933]">
            <div
              className="h-full rounded-full bg-[#10b981] transition-all duration-300 motion-reduce:transition-none"
              style={{
                width: `${((safeStepIndex + 1) / steps.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
