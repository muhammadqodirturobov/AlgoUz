"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useI18n } from "@/lib/I18nProvider";
import type {
  BinarySearchState,
  ClimbingStairsState,
  MergeIntervalsState,
  ReverseLinkedListState,
  ValidBracketsState,
} from "@/lib/practice/traces";
import type { StepWalkthroughState } from "@/lib/practice/walkthroughTraces";

export function BinarySearchStage({ state }: { state: BinarySearchState }) {
  const { t } = useTranslation("modules");
  const { nums, target, lo, hi, mid, foundIndex } = state;

  return (
    <div className="space-y-4 rounded-md border border-[#252c37] bg-[#141920] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="uppercase tracking-wider text-blue-300">
          {t("practiceLab.flagship.animation.stages.sortedArray")}
        </span>
        <span className="rounded border border-amber-500/35 bg-amber-500/12 px-2 py-0.5 text-amber-300">
          target = {target}
        </span>
      </div>

      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: `repeat(${Math.max(1, nums.length)}, minmax(0, 1fr))` }}
      >
        {nums.map((val, idx) => {
          const inWindow = idx >= lo && idx <= hi;
          const isMid = mid === idx;
          const isFound = foundIndex === idx;

          return (
            <div
              key={`${idx}-${val}`}
              className={`flex flex-col items-center rounded-md border p-2 transition-all motion-reduce:transition-none ${
                isFound
                  ? "border-emerald-400 bg-emerald-500/20 text-white"
                  : isMid
                  ? "border-amber-400 bg-amber-500/15 text-white"
                  : inWindow
                  ? "border-blue-500/50 bg-[#090c10] text-zinc-200"
                  : "border-[#252c37] bg-[#090c10]/40 text-zinc-600 opacity-40"
              }`}
            >
              <span className="font-mono text-[10px] text-blue-400/80">[{idx}]</span>
              <span className="mt-1 font-mono text-sm font-bold sm:text-base">
                {val}
              </span>
              <div className="mt-1 flex flex-wrap justify-center gap-0.5 font-mono text-[9px]">
                {idx === lo && (
                  <span className="rounded bg-blue-500/20 px-1 text-blue-300">lo</span>
                )}
                {isMid && (
                  <span className="rounded bg-amber-500/20 px-1 text-amber-300">
                    mid
                  </span>
                )}
                {idx === hi && (
                  <span className="rounded bg-blue-500/20 px-1 text-blue-300">hi</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {foundIndex !== null && (
        <div
          className={`flex items-center justify-between rounded-md border px-3 py-2 font-mono text-xs ${
            foundIndex >= 0
              ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-300"
              : "border-rose-500/40 bg-rose-500/12 text-rose-300"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {foundIndex >= 0 ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <span>
              {foundIndex >= 0
                ? t("practiceLab.flagship.animation.stages.found")
                : t("practiceLab.flagship.animation.stages.notFound")}
            </span>
          </span>
          <span className="font-bold">return {foundIndex}</span>
        </div>
      )}
    </div>
  );
}

export function ValidBracketsStage({ state }: { state: ValidBracketsState }) {
  const { t } = useTranslation("modules");
  const { chars, currentIndex, stack, action, isValid } = state;

  return (
    <div className="grid grid-cols-1 gap-4 rounded-md border border-[#252c37] bg-[#141920] p-4 sm:grid-cols-12">
      {/* Left: Input String Stream */}
      <div className="space-y-3 sm:col-span-7">
        <div className="font-mono text-xs uppercase tracking-wider text-blue-300">
          {t("practiceLab.flagship.animation.stages.inputStream")}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {chars.map((ch, idx) => {
            const isCurr = currentIndex === idx;
            const isPast = currentIndex !== null && idx < currentIndex;
            const isErr = isCurr && action === "mismatch";
            const isPopMatch = isCurr && action === "pop_match";
            return (
              <div
                key={`${idx}-${ch}`}
                className={`flex h-11 w-10 flex-col items-center justify-center rounded-md border font-mono transition-all motion-reduce:transition-none ${
                  isErr
                    ? "border-rose-400 bg-rose-500/20 text-rose-200"
                    : isPopMatch
                    ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                    : isCurr
                    ? "border-amber-400 bg-amber-500/15 text-white"
                    : isPast
                    ? "border-[#252c37] bg-[#090c10]/50 text-zinc-500"
                    : "border-[#252c37] bg-[#090c10] text-zinc-200"
                }`}
              >
                <span className="text-[9px] text-zinc-500">{idx}</span>
                <span className="text-sm font-bold">{ch}</span>
              </div>
            );
          })}
        </div>

        {isValid !== null && (
          <div
            className={`flex items-center justify-between rounded-md border px-3 py-2 font-mono text-xs ${
              isValid
                ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-300"
                : "border-rose-500/40 bg-rose-500/12 text-rose-300"
            }`}
          >
            <span className="flex items-center gap-1.5">
              {isValid ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <XCircle className="h-4 w-4" />
              )}
              <span>
                {isValid
                  ? t("practiceLab.flagship.animation.stages.valid")
                  : t("practiceLab.flagship.animation.stages.invalid")}
              </span>
            </span>
            <span className="font-bold">return {isValid ? "True" : "False"}</span>
          </div>
        )}
      </div>

      {/* Right: LIFO Stack Pile (Teal data structure) */}
      <div className="space-y-2 sm:col-span-5">
        <div className="flex items-center justify-between font-mono text-xs">
          <span className="uppercase tracking-wider text-teal-300">
            {t("practiceLab.flagship.animation.stages.stackLifo")}
          </span>
          <span className="text-zinc-500">size = {stack.length}</span>
        </div>
        <div className="flex min-h-[120px] flex-col-reverse justify-start gap-1.5 rounded-md border-x-2 border-b-2 border-teal-500/35 bg-[#090c10] p-2.5">
          {stack.length === 0 ? (
            <div className="my-auto text-center font-mono text-xs text-zinc-600">
              []
            </div>
          ) : (
            stack.map((item, i) => {
              const isTop = i === stack.length - 1;
              return (
                <div
                  key={`${i}-${item}`}
                  className={`flex items-center justify-between rounded border px-3 py-1 font-mono text-xs ${
                    isTop
                      ? "border-teal-400 bg-teal-500/15 text-teal-200"
                      : "border-[#252c37] bg-[#141920] text-zinc-300"
                  }`}
                >
                  <span className="font-bold">{item}</span>
                  {isTop && (
                    <span className="text-[10px] text-teal-300">top</span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export function ReverseLinkedListStage({
  state,
}: {
  state: ReverseLinkedListState;
}) {
  const { t } = useTranslation("modules");
  const { nodes, prevIdx, currIdx, nextIdx, edges } = state;

  return (
    <div className="space-y-3 rounded-md border border-[#252c37] bg-[#141920] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
        <span className="uppercase tracking-wider text-teal-300">
          {t("practiceLab.flagship.animation.stages.linkedListNodes")}
        </span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-blue-300">
            prev = {prevIdx !== null ? nodes[prevIdx] : "None"}
          </span>
          <span className="text-amber-300">
            curr = {currIdx !== null ? nodes[currIdx] : "None"}
          </span>
          <span className="text-violet-300">
            next = {nextIdx !== null ? nodes[nextIdx] : "None"}
          </span>
        </div>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="flex min-w-max items-center gap-2 py-4">
          {nodes.map((val, idx) => {
            const edge = edges.find(([from]) => from === idx);
            const targetIdx = edge ? edge[1] : -1;
            const pointsBackward = targetIdx !== -1 && targetIdx < idx;
            const pointsToNone = targetIdx === -1;

            return (
              <div key={`${idx}-${val}`} className="flex items-center gap-2">
                <div className="flex flex-col items-center">
                  <div className="mb-1 flex h-4 gap-1 font-mono text-[10px]">
                    {prevIdx === idx && (
                      <span className="rounded bg-blue-500/20 px-1 text-blue-300">
                        prev
                      </span>
                    )}
                    {currIdx === idx && (
                      <span className="rounded bg-amber-500/20 px-1 text-amber-300">
                        curr
                      </span>
                    )}
                    {nextIdx === idx && (
                      <span className="rounded bg-violet-500/20 px-1 text-violet-300">
                        next
                      </span>
                    )}
                  </div>
                  <div
                    className={`flex h-12 w-14 flex-col items-center justify-center rounded-md border font-mono transition-colors motion-reduce:transition-none ${
                      currIdx === idx
                        ? "border-amber-400 bg-amber-500/15 text-white"
                        : prevIdx === idx
                        ? "border-blue-400 bg-blue-500/15 text-blue-100"
                        : nextIdx === idx
                        ? "border-violet-400 bg-violet-500/15 text-violet-100"
                        : "border-teal-500/40 bg-[#090c10] text-zinc-200"
                    }`}
                  >
                    <span className="text-sm font-bold">{val}</span>
                    <span className="text-[9px] text-zinc-500">
                      → {pointsToNone ? "None" : nodes[targetIdx]}
                    </span>
                  </div>
                </div>
                {idx < nodes.length - 1 && (
                  <span
                    className={`font-mono text-sm font-bold ${
                      pointsBackward ? "text-emerald-400" : "text-teal-400/70"
                    }`}
                  >
                    {pointsBackward ? "←" : pointsToNone ? "×" : "→"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function MergeIntervalsStage({
  state,
}: {
  state: MergeIntervalsState;
}) {
  const { t } = useTranslation("modules");
  const { sortedIntervals, currentIndex, merged, minCoord, maxCoord, action } =
    state;
  const span = Math.max(1, maxCoord - minCoord);

  const toPct = (val: number) => ((val - minCoord) / span) * 100;

  return (
    <div className="space-y-4 rounded-md border border-[#252c37] bg-[#141920] p-4 font-mono text-xs">
      <div className="space-y-2">
        <div className="uppercase tracking-wider text-blue-300">
          {t("practiceLab.flagship.animation.stages.sortedIntervals")}
        </div>
        <div className="space-y-1.5">
          {sortedIntervals.map(([s, e], idx) => {
            const left = toPct(s);
            const width = Math.max(4, toPct(e) - left);
            const isCurr = currentIndex === idx;
            return (
              <div
                key={`${idx}-${s}-${e}`}
                className="relative h-6 rounded bg-[#090c10]"
              >
                <div
                  style={{ left: `${left}%`, width: `${width}%` }}
                  className={`absolute top-0.5 flex h-5 min-w-[44px] items-center justify-center whitespace-nowrap rounded border px-1.5 text-[10px] font-semibold transition-all motion-reduce:transition-none ${
                    isCurr
                      ? "border-amber-400 bg-amber-500/20 text-amber-100"
                      : "border-blue-500/40 bg-blue-500/10 text-blue-200"
                  }`}
                >
                  [{s}, {e}]
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-[#252c37] pt-3">
        <div className="uppercase tracking-wider text-teal-300">
          {t("practiceLab.flagship.animation.stages.mergedOutput")}
        </div>
        <div className="flex flex-wrap gap-2">
          {merged.map(([s, e], idx) => (
            <span
              key={`m-${idx}-${s}-${e}`}
              className={`rounded border px-2.5 py-1 font-semibold ${
                action === "done"
                  ? "border-emerald-500/45 bg-emerald-500/15 text-emerald-200"
                  : "border-teal-500/45 bg-teal-500/15 text-teal-200"
              }`}
            >
              [{s}, {e}]
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClimbingStairsStage({
  state,
}: {
  state: ClimbingStairsState;
}) {
  const { t } = useTranslation("modules");
  const { dp, currentStep, fromOne, fromTwo, n } = state;

  return (
    <div className="space-y-4 rounded-md border border-[#252c37] bg-[#141920] p-4 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="uppercase tracking-wider text-violet-300">
          {t("practiceLab.flagship.animation.stages.dpTable")} (dp[i] = dp[i-1] + dp[i-2])
        </span>
        <span className="text-emerald-300">n = {n}</span>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {dp.map((val, idx) => {
          const isCurr = currentStep === idx;
          const isFinal = isCurr && idx === n && val !== null;
          const isSource = fromOne === idx || fromTwo === idx;
          const isKnown = val !== null;
          return (
            <div
              key={idx}
              className={`flex flex-col items-center rounded-md border p-2 transition-colors motion-reduce:transition-none ${
                isFinal
                  ? "border-emerald-400 bg-emerald-500/20 text-white"
                  : isCurr
                  ? "border-amber-400 bg-amber-500/15 text-white"
                  : isSource
                  ? "border-violet-400/70 bg-violet-500/15 text-violet-200"
                  : isKnown
                  ? "border-teal-500/40 bg-teal-500/10 text-teal-200"
                  : "border-[#252c37] bg-[#090c10] text-zinc-500"
              }`}
            >
              <span className="text-[10px] text-zinc-400">dp[{idx}]</span>
              <span className="mt-1 text-base font-bold">
                {val === null ? "?" : val}
              </span>
              {isCurr && (
                <span
                  className={`mt-0.5 text-[9px] ${
                    isFinal ? "text-emerald-300" : "text-amber-300"
                  }`}
                >
                  {isFinal ? "done" : "curr"}
                </span>
              )}
              {!isCurr && fromOne === idx && (
                <span className="mt-0.5 text-[9px] text-violet-300">+1 src</span>
              )}
              {!isCurr && fromTwo === idx && (
                <span className="mt-0.5 text-[9px] text-violet-300">+2 src</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const WALKTHROUGH_ROLE_STYLES: Record<
  NonNullable<StepWalkthroughState["items"][number]["role"]>,
  string
> = {
  default: "border-[#252c37] bg-[#090c10] text-zinc-200",
  active: "border-amber-400 bg-amber-500/15 text-white",
  pointer: "border-blue-500/50 bg-blue-500/10 text-blue-100",
  match: "border-emerald-400 bg-emerald-500/20 text-emerald-100",
  memory: "border-violet-400/70 bg-violet-500/15 text-violet-100",
  rejected: "border-rose-400/60 bg-rose-500/15 text-rose-200",
  muted: "border-[#252c37] bg-[#090c10]/40 text-zinc-500 opacity-50",
};

export function StepWalkthroughStage({
  state,
}: {
  state: StepWalkthroughState;
}) {
  const { lang } = useI18n();
  const { stageTitle, items, secondaryLabel, secondaryItems, resultBanner } =
    state;

  return (
    <div className="space-y-4 rounded-md border border-[#252c37] bg-[#141920] p-4 font-mono text-xs">
      <div className="uppercase tracking-wider text-teal-300">
        {stageTitle[lang]}
      </div>

      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => {
          const roleClass = WALKTHROUGH_ROLE_STYLES[item.role ?? "default"];
          return (
            <div
              key={`${idx}-${item.value}`}
              className={`flex min-w-[54px] flex-col items-center rounded-md border px-2.5 py-2 transition-all motion-reduce:transition-none ${roleClass}`}
            >
              {item.label && (
                <span className="text-[10px] text-zinc-400">{item.label}</span>
              )}
              <span className="mt-0.5 text-sm font-bold">{item.value}</span>
              {item.pointers && item.pointers.length > 0 && (
                <div className="mt-1 flex flex-wrap justify-center gap-1">
                  {item.pointers.map((ptr) => (
                    <span
                      key={ptr}
                      className="rounded bg-blue-500/25 px-1 text-[9px] font-semibold text-blue-200"
                    >
                      {ptr}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {secondaryItems && secondaryItems.length > 0 && (
        <div className="space-y-2 border-t border-[#252c37] pt-3">
          {secondaryLabel && (
            <div className="text-[11px] uppercase tracking-wider text-violet-300">
              {secondaryLabel[lang]}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {secondaryItems.map((entry, idx) => (
              <div
                key={`${idx}-${entry.key}`}
                className={`rounded-md border px-2.5 py-1 text-[11px] ${
                  entry.highlight === "match"
                    ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200"
                    : entry.highlight === "active"
                    ? "border-amber-400/60 bg-amber-500/15 text-amber-200"
                    : "border-violet-500/30 bg-[#090c10] text-violet-200"
                }`}
              >
                <span className="text-zinc-400">{entry.key}: </span>
                <span className="font-semibold">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {resultBanner && (
        <div
          className={`flex items-center justify-between rounded-md border px-3 py-2 text-xs ${
            resultBanner.tone === "emerald"
              ? "border-emerald-500/40 bg-emerald-500/12 text-emerald-300"
              : resultBanner.tone === "amber"
              ? "border-amber-500/40 bg-amber-500/12 text-amber-200"
              : "border-blue-500/40 bg-blue-500/12 text-blue-200"
          }`}
        >
          <span className="flex items-center gap-1.5">
            {resultBanner.tone === "emerald" ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <span>{resultBanner.label[lang]}</span>
          </span>
          <span className="font-bold">{resultBanner.value}</span>
        </div>
      )}
    </div>
  );
}
