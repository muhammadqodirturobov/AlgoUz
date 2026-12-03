"use client";

import TwoSumConceptIllustration from "@/components/practice/TwoSumConceptIllustration";
import { useI18n } from "@/lib/I18nProvider";
import type { Lang } from "@/lib/i18n/config";

const CAPTIONS: Record<
  string,
  Record<Lang, { top: string; bottom: string; midNote?: string }>
> = {
  "binary-search-index": {
    uz: {
      top: "Har qadamda o'rta element tekshiriladi",
      bottom: "Kichik/katta yarmi darhol tashlab yuboriladi -> O(log n)",
      midNote: "mid = 3 < 9 (chap qism tashlanadi)",
    },
    ru: {
      top: "На каждом шаге проверяется средний элемент",
      bottom: "Половина диапазона отбрасывается сразу -> O(log n)",
      midNote: "mid = 3 < 9 (левая часть отброшена)",
    },
    en: {
      top: "Inspect midpoint at each step",
      bottom: "Half of remaining elements are discarded -> O(log n)",
      midNote: "mid = 3 < 9 (discard left)",
    },
  },
  "valid-brackets": {
    uz: {
      top: "Stek (likopchalar ustuni): LIFO",
      bottom: "Ochiluvchi -> Push | Mos yopiluvchi -> Pop",
    },
    ru: {
      top: "Стек (стопка тарелок): LIFO",
      bottom: "Открывающая -> Push | Совпала закрывающая -> Pop",
    },
    en: {
      top: "Stack as a pile of plates (LIFO)",
      bottom: "Opening -> Push | Matching closing -> Pop",
    },
  },
  "reverse-linked-list": {
    uz: {
      top: "Tugunlar zanjiri: prev, curr, next_node",
      bottom: "Har qadamda curr.next strelkasi prev ga buriladi",
    },
    ru: {
      top: "Цепочка узлов: prev, curr, next_node",
      bottom: "На каждом шаге стрелка curr.next разворачивается к prev",
    },
    en: {
      top: "Node chain: prev, curr, next_node",
      bottom: "Each step flips curr.next backward to prev",
    },
  },
  "merge-overlapping-intervals": {
    uz: {
      top: "Vaqt chizig'ida kesishuvchi oraliqlar",
      bottom: "Saralanadi va [1,3] + [2,6] -> [1,6] ga birlashadi",
    },
    ru: {
      top: "Пересекающиеся отрезки на числовой оси",
      bottom: "Сортировка и слияние [1,3] + [2,6] -> [1,6]",
    },
    en: {
      top: "Overlapping ranges on a timeline",
      bottom: "Sort first, then merge [1,3] + [2,6] -> [1,6]",
    },
  },
  "climbing-stairs-ways": {
    uz: {
      top: "+1 yoki +2 pog'ona tanlovi",
      bottom: "dp[i] = dp[i-1] + dp[i-2] (Fibonachchi jadvali)",
    },
    ru: {
      top: "Выбор шага +1 или +2 ступеньки",
      bottom: "dp[i] = dp[i-1] + dp[i-2] (таблица DP)",
    },
    en: {
      top: "+1 or +2 step choices per stair",
      bottom: "dp[i] = dp[i-1] + dp[i-2] (DP recurrence table)",
    },
  },
};

export default function ConceptIllustration({ slug }: { slug: string }) {
  const { lang } = useI18n();

  if (slug === "two-sum-indices") {
    return <TwoSumConceptIllustration />;
  }

  const label = CAPTIONS[slug]?.[lang];
  if (!label) return null;

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3.5">
      {slug === "binary-search-index" && (
        <svg viewBox="0 0 520 156" className="h-auto w-full" role="img" aria-label={label.top}>
          <text x="10" y="18" fill="var(--sem-blue)" fontSize="11" fontFamily="monospace" fontWeight="600">
            {label.top} (target = 9)
          </text>
          {/* Step 1: full array with mid (Amber) */}
          {[-1, 0, 3, 5, 9, 12].map((v, i) => (
            <g key={`bs1-${i}`} transform={`translate(${12 + i * 76}, 30)`}>
              <rect
                width="64"
                height="28"
                rx="5"
                fill={i === 2 ? "var(--sem-amber-soft)" : "var(--bg-surface)"}
                stroke={i === 2 ? "var(--sem-amber)" : "var(--sem-blue)"}
                strokeWidth="1.5"
              />
              <text x="32" y="18" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontFamily="monospace" fontWeight="600">
                {v}
              </text>
            </g>
          ))}
          <text x="196" y="72" textAnchor="middle" fill="var(--sem-amber)" fontSize="10" fontFamily="monospace" fontWeight="600">
            {label.midNote}
          </text>
          {/* Step 2: right half only, target found (Emerald) */}
          {[-1, 0, 3, 5, 9, 12].map((v, i) => {
            const active = i >= 3;
            const found = i === 4;
            return (
              <g key={`bs2-${i}`} transform={`translate(${12 + i * 76}, 86)`} opacity={active ? 1 : 0.25}>
                <rect
                  width="64"
                  height="28"
                  rx="5"
                  fill={found ? "var(--sem-emerald-soft)" : "var(--bg-surface)"}
                  stroke={found ? "var(--sem-emerald)" : active ? "var(--sem-blue)" : "var(--border-hairline)"}
                  strokeWidth="1.5"
                />
                <text x="32" y="18" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontFamily="monospace" fontWeight="700">
                  {v}
                </text>
              </g>
            );
          })}
          <text x="10" y="142" fill="var(--sem-emerald)" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            {label.bottom}
          </text>
        </svg>
      )}

      {slug === "valid-brackets" && (
        <svg viewBox="0 0 520 156" className="h-auto w-full" role="img" aria-label={label.top}>
          <text x="10" y="18" fill="var(--sem-teal)" fontSize="11" fontFamily="monospace" fontWeight="600">
            {label.top}
          </text>
          {/* Stream of tokens */}
          {["(", "[", "]", ")"].map((ch, i) => (
            <g key={`vb-${i}`} transform={`translate(${16 + i * 48}, 38)`}>
              <rect
                width="38"
                height="30"
                rx="5"
                fill={i === 2 ? "var(--sem-amber-soft)" : i === 3 ? "var(--sem-emerald-soft)" : "var(--bg-surface)"}
                stroke={i === 2 ? "var(--sem-amber)" : i === 3 ? "var(--sem-emerald)" : "var(--sem-blue)"}
                strokeWidth="1.5"
              />
              <text x="19" y="20" textAnchor="middle" fill="var(--text-primary)" fontSize="14" fontFamily="monospace" fontWeight="700">
                {ch}
              </text>
            </g>
          ))}
          <line x1="215" y1="53" x2="262" y2="53" stroke="var(--sem-teal)" strokeWidth="1.75" />
          <polygon points="262,48 270,53 262,58" fill="var(--sem-teal)" />
          {/* Stack pile of plates (Teal container, Emerald match) */}
          <path d="M 290 32 L 290 118 L 410 118 L 410 32" fill="none" stroke="var(--sem-teal)" strokeWidth="2" />
          <rect x="304" y="88" width="92" height="22" rx="4" fill="var(--sem-teal-soft)" stroke="var(--sem-teal)" strokeWidth="1.25" />
          <text x="350" y="103" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="monospace" fontWeight="700">
            (
          </text>
          <rect x="304" y="58" width="92" height="22" rx="4" fill="var(--sem-emerald-soft)" stroke="var(--sem-emerald)" strokeWidth="1.5" />
          <text x="350" y="73" textAnchor="middle" fill="var(--sem-emerald)" fontSize="12" fontFamily="monospace" fontWeight="700">
            [  ↔  ] pop!
          </text>
          <text x="10" y="144" fill="var(--sem-emerald)" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            {label.bottom}
          </text>
        </svg>
      )}

      {slug === "reverse-linked-list" && (
        <svg viewBox="0 0 520 156" className="h-auto w-full" role="img" aria-label={label.top}>
          <text x="10" y="18" fill="var(--sem-teal)" fontSize="11" fontFamily="monospace" fontWeight="600">
            {label.top}
          </text>
          {[1, 2, 3, 4].map((v, i) => {
            const x = 36 + i * 116;
            const isPrev = i === 0;
            const isCurr = i === 1;
            const isNext = i === 2;
            return (
              <g key={`ll-${v}`} transform={`translate(${x}, 54)`}>
                <rect
                  width="54"
                  height="34"
                  rx="6"
                  fill={
                    isCurr
                      ? "var(--sem-amber-soft)"
                      : isPrev
                      ? "var(--sem-blue-soft)"
                      : isNext
                      ? "var(--sem-violet-soft)"
                      : "var(--bg-surface)"
                  }
                  stroke={
                    isCurr
                      ? "var(--sem-amber)"
                      : isPrev
                      ? "var(--sem-blue)"
                      : isNext
                      ? "var(--sem-violet)"
                      : "var(--sem-teal)"
                  }
                  strokeWidth="1.5"
                />
                <text x="27" y="21" textAnchor="middle" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">
                  {v}
                </text>
                {isPrev && (
                  <text x="27" y="-8" textAnchor="middle" fill="var(--sem-blue)" fontSize="10" fontFamily="monospace" fontWeight="700">
                    prev
                  </text>
                )}
                {isCurr && (
                  <text x="27" y="-8" textAnchor="middle" fill="var(--sem-amber)" fontSize="10" fontFamily="monospace" fontWeight="700">
                    curr
                  </text>
                )}
                {isNext && (
                  <text x="27" y="-8" textAnchor="middle" fill="var(--sem-violet)" fontSize="10" fontFamily="monospace" fontWeight="700">
                    next
                  </text>
                )}
              </g>
            );
          })}
          {/* Reversed link 2 -> 1 (Emerald) */}
          <path d="M 152 96 Q 121 120 90 96" fill="none" stroke="var(--sem-emerald)" strokeWidth="2" />
          <polygon points="94,92 86,96 94,101" fill="var(--sem-emerald)" />
          {/* Forward links 3 -> 4 */}
          <line x1="322" y1="71" x2="376" y2="71" stroke="var(--sem-teal)" strokeWidth="1.5" />
          <polygon points="376,67 383,71 376,75" fill="var(--sem-teal)" />
          <text x="10" y="144" fill="var(--sem-emerald)" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            {label.bottom}
          </text>
        </svg>
      )}

      {slug === "merge-overlapping-intervals" && (
        <svg viewBox="0 0 520 156" className="h-auto w-full" role="img" aria-label={label.top}>
          <text x="10" y="18" fill="var(--sem-blue)" fontSize="11" fontFamily="monospace" fontWeight="600">
            {label.top}
          </text>
          <line x1="20" y1="112" x2="500" y2="112" stroke="var(--border-hairline)" strokeWidth="1.5" />
          {/* [1, 3] (Blue) & [2, 6] (Amber active) */}
          <rect x="40" y="34" width="90" height="20" rx="4" fill="var(--sem-blue-soft)" stroke="var(--sem-blue)" strokeWidth="1.5" />
          <text x="85" y="48" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace">[1, 3]</text>
          <rect x="85" y="58" width="160" height="20" rx="4" fill="var(--sem-amber-soft)" stroke="var(--sem-amber)" strokeWidth="1.5" />
          <text x="165" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="monospace">[2, 6]</text>
          {/* Merged [1, 6] (Emerald) */}
          <rect x="40" y="84" width="205" height="22" rx="4" fill="var(--sem-emerald-soft)" stroke="var(--sem-emerald)" strokeWidth="1.75" />
          <text x="142" y="99" textAnchor="middle" fill="var(--sem-emerald)" fontSize="11" fontFamily="monospace" fontWeight="700">
            merged: [1, 6]
          </text>
          {/* Separate [8, 10] (Teal) */}
          <rect x="315" y="84" width="85" height="22" rx="4" fill="var(--sem-teal-soft)" stroke="var(--sem-teal)" strokeWidth="1.5" />
          <text x="357" y="99" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace">
            [8, 10]
          </text>
          <text x="10" y="142" fill="var(--sem-emerald)" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            {label.bottom}
          </text>
        </svg>
      )}

      {slug === "climbing-stairs-ways" && (
        <svg viewBox="0 0 520 156" className="h-auto w-full" role="img" aria-label={label.top}>
          <text x="10" y="18" fill="var(--sem-violet)" fontSize="11" fontFamily="monospace" fontWeight="600">
            {label.top}
          </text>
          {[0, 1, 2, 3, 4].map((step) => {
            const x = 30 + step * 86;
            const y = 104 - step * 16;
            const isTarget = step === 4;
            const isSource = step === 2 || step === 3;
            return (
              <g key={`st-${step}`}>
                <rect
                  x={x}
                  y={y}
                  width="74"
                  height={120 - y}
                  rx="4"
                  fill={
                    isTarget
                      ? "var(--sem-emerald-soft)"
                      : isSource
                      ? "var(--sem-violet-soft)"
                      : "var(--sem-teal-soft)"
                  }
                  stroke={
                    isTarget
                      ? "var(--sem-emerald)"
                      : isSource
                      ? "var(--sem-violet)"
                      : "var(--sem-teal)"
                  }
                  strokeWidth="1.5"
                />
                <text x={x + 37} y={y + 16} textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="700">
                  dp[{step}]={[1, 1, 2, 3, 5][step]}
                </text>
              </g>
            );
          })}
          {/* +1 (Amber) and +2 (Violet) recurrence arcs into step 4 */}
          <path d="M 325 56 Q 350 30 374 40" fill="none" stroke="var(--sem-amber)" strokeWidth="1.75" />
          <path d="M 239 72 Q 305 16 374 40" fill="none" stroke="var(--sem-violet)" strokeWidth="1.75" strokeDasharray="3 2" />
          <text x="10" y="144" fill="var(--sem-emerald)" fontSize="10.5" fontFamily="monospace" fontWeight="600">
            {label.bottom}
          </text>
        </svg>
      )}
    </div>
  );
}
