"use client";

import { useI18n } from "@/lib/I18nProvider";
import type { Lang } from "@/lib/i18n/config";

const COPY: Record<
  Lang,
  {
    bruteLabel: string;
    optimalLabel: string;
    bruteNote: string;
    optimalNote: string;
  }
> = {
  uz: {
    bruteLabel: "Qo'pol kuch — O(n²)",
    optimalLabel: "Hash-jadval — O(n)",
    bruteNote: "Har bir element uchun qolgan barchasini qayta tekshiradi",
    optimalNote: "seen[2]=0 saqlanadi -> 7 da need=2 darhol topiladi",
  },
  ru: {
    bruteLabel: "Полный перебор — O(n²)",
    optimalLabel: "Хеш-таблица — O(n)",
    bruteNote: "Повторно проверяет все пары для каждого элемента",
    optimalNote: "seen[2]=0 сохранён -> на 7 сразу находим need=2",
  },
  en: {
    bruteLabel: "Brute Force — O(n²)",
    optimalLabel: "Hash Map — O(n)",
    bruteNote: "Re-scans remaining elements for every item",
    optimalNote: "Stores seen[2]=0 -> at 7, need=2 is found in O(1)",
  },
};

export default function TwoSumConceptIllustration() {
  const { lang } = useI18n();
  const c = COPY[lang];

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-3.5">
      <svg
        viewBox="0 0 520 176"
        className="h-auto w-full"
        role="img"
        aria-label={`${c.bruteLabel} vs ${c.optimalLabel}`}
      >
        {/* Row 1: Brute Force */}
        <text
          x="10"
          y="18"
          fill="var(--sem-coral)"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="600"
        >
          {c.bruteLabel}
        </text>
        <text
          x="510"
          y="18"
          textAnchor="end"
          fill="var(--text-muted)"
          fontSize="10"
          fontFamily="sans-serif"
        >
          {c.bruteNote}
        </text>

        {[2, 7, 11, 15].map((n, i) => (
          <g key={`bf-${i}`} transform={`translate(${12 + i * 56}, 28)`}>
            <rect
              width="44"
              height="28"
              rx="5"
              fill="var(--bg-surface)"
              stroke="var(--border-hairline)"
              strokeWidth="1.25"
            />
            <text
              x="22"
              y="18"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="12"
              fontFamily="monospace"
              fontWeight="600"
            >
              {n}
            </text>
          </g>
        ))}

        {/* Repeated nested loop arcs */}
        <path
          d="M 34 56 Q 62 74 90 56"
          fill="none"
          stroke="var(--sem-coral)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
        />
        <path
          d="M 34 56 Q 90 80 146 56"
          fill="none"
          stroke="var(--sem-coral)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
        />
        <path
          d="M 34 56 Q 118 86 202 56"
          fill="none"
          stroke="var(--sem-coral)"
          strokeWidth="1.25"
          strokeDasharray="3 2"
        />

        {/* Divider */}
        <line
          x1="10"
          y1="90"
          x2="510"
          y2="90"
          stroke="var(--border-hairline)"
          strokeWidth="1"
        />

        {/* Row 2: Hash Map Optimal */}
        <text
          x="10"
          y="110"
          fill="var(--sem-emerald)"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="700"
        >
          {c.optimalLabel}
        </text>
        <text
          x="510"
          y="110"
          textAnchor="end"
          fill="var(--text-secondary)"
          fontSize="10"
          fontFamily="sans-serif"
        >
          {c.optimalNote}
        </text>

        {[2, 7, 11, 15].map((n, i) => {
          const isFirst = i === 0;
          const isSecond = i === 1;
          return (
            <g key={`opt-${i}`} transform={`translate(${12 + i * 56}, 122)`}>
              <rect
                width="44"
                height="28"
                rx="5"
                fill={
                  isSecond
                    ? "var(--sem-emerald-soft)"
                    : isFirst
                    ? "var(--sem-blue-soft)"
                    : "var(--bg-surface)"
                }
                stroke={
                  isSecond
                    ? "var(--sem-emerald)"
                    : isFirst
                    ? "var(--sem-blue)"
                    : "var(--border-hairline)"
                }
                strokeWidth="1.5"
              />
              <text
                x="22"
                y="18"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                {n}
              </text>
            </g>
          );
        })}

        {/* O(1) Hash Map Box */}
        <rect
          x="266"
          y="120"
          width="242"
          height="34"
          rx="6"
          fill="var(--sem-teal-soft)"
          stroke="var(--sem-teal)"
          strokeWidth="1.5"
        />
        <text
          x="387"
          y="141"
          textAnchor="middle"
          fill="var(--sem-teal)"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="600"
        >
          seen = {"{ 2: 0 }"}  →  need = 9 - 7 = 2  ✓
        </text>
      </svg>
    </div>
  );
}
