"use client";

import { useTranslation } from "react-i18next";

export function MemoryComparisonDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
          {t("dsaHub.linkedListsLesson.diagrams.memoryTitle")}
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-blue)]" />
            {t("dsaHub.linkedListsLesson.diagrams.contiguous")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-teal)]" />
            {t("dsaHub.linkedListsLesson.diagrams.linkedNodes")}
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 640 185"
        className="h-auto w-full"
        role="img"
        aria-label={t("dsaHub.linkedListsLesson.diagrams.memoryTitle")}
      >
        {/* Row 1: Contiguous Array */}
        <text
          x="12"
          y="22"
          fill="var(--sem-blue)"
          fontSize="11.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          {t("dsaHub.linkedListsLesson.diagrams.arrayRow")}
        </text>
        {[10, 20, 30, 40].map((v, i) => {
          const x = 14 + i * 96;
          return (
            <g key={`arr-${v}`} transform={`translate(${x}, 32)`}>
              <rect
                width="94"
                height="40"
                rx="4"
                fill="var(--sem-blue-soft)"
                stroke="var(--sem-blue)"
                strokeWidth="1.5"
              />
              <text
                x="47"
                y="21"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="13"
                fontFamily="monospace"
                fontWeight="700"
              >
                {v}
              </text>
              <text
                x="47"
                y="34"
                textAnchor="middle"
                fill="var(--sem-blue)"
                fontSize="9.5"
                fontFamily="monospace"
              >
                [{i}]
              </text>
            </g>
          );
        })}
        <text
          x="414"
          y="56"
          fill="var(--text-secondary)"
          fontSize="10.5"
          fontFamily="monospace"
        >
          {t("dsaHub.linkedListsLesson.diagrams.arrayAnnotation")}
        </text>

        {/* Row 2: Linked List */}
        <text
          x="12"
          y="102"
          fill="var(--sem-teal)"
          fontSize="11.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          {t("dsaHub.linkedListsLesson.diagrams.linkedRow")}
        </text>

        {/* head label */}
        <rect
          x="14"
          y="122"
          width="48"
          height="24"
          rx="4"
          fill="var(--sem-blue-soft)"
          stroke="var(--sem-blue)"
          strokeWidth="1.3"
        />
        <text
          x="38"
          y="138"
          textAnchor="middle"
          fill="var(--sem-blue)"
          fontSize="10.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          head
        </text>
        <line
          x1="62"
          y1="134"
          x2="82"
          y2="134"
          stroke="var(--sem-blue)"
          strokeWidth="1.6"
        />
        <polygon points="82,130 89,134 82,138" fill="var(--sem-blue)" />

        {[10, 20, 30].map((v, i) => {
          const x = 92 + i * 150;
          return (
            <g key={`ll-${v}`} transform={`translate(${x}, 112)`}>
              <rect
                width="108"
                height="44"
                rx="6"
                fill="var(--bg-surface)"
                stroke="var(--sem-teal)"
                strokeWidth="1.6"
              />
              <line
                x1="58"
                y1="0"
                x2="58"
                y2="44"
                stroke="var(--border-hairline)"
                strokeWidth="1.2"
              />
              <text
                x="29"
                y="21"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="13"
                fontFamily="monospace"
                fontWeight="700"
              >
                {v}
              </text>
              <text
                x="29"
                y="35"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="9"
                fontFamily="monospace"
              >
                val
              </text>
              <text
                x="83"
                y="26"
                textAnchor="middle"
                fill="var(--sem-teal)"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="600"
              >
                next
              </text>

              {/* Arrow to next */}
              <line
                x1="108"
                y1="22"
                x2="140"
                y2="22"
                stroke="var(--sem-teal)"
                strokeWidth="1.75"
              />
              <polygon points="140,18 147,22 140,26" fill="var(--sem-teal)" />
            </g>
          );
        })}

        {/* None terminator */}
        <rect
          x="542"
          y="120"
          width="58"
          height="28"
          rx="5"
          fill="var(--bg-surface)"
          stroke="var(--border-hairline)"
          strokeDasharray="3 2"
          strokeWidth="1.5"
        />
        <text
          x="571"
          y="138"
          textAnchor="middle"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="monospace"
          fontWeight="600"
        >
          None
        </text>
      </svg>
    </div>
  );
}

export function LinkedListVariantDiagram({
  variant,
}: {
  variant: "singly" | "doubly" | "circular";
}) {
  if (variant === "singly") {
    return (
      <svg viewBox="0 0 320 66" className="h-auto w-full" aria-hidden="true">
        {[10, 20, 30].map((v, i) => {
          const x = 8 + i * 88;
          return (
            <g key={v} transform={`translate(${x}, 18)`}>
              <rect
                width="56"
                height="28"
                rx="5"
                fill="var(--bg-surface)"
                stroke="var(--sem-teal)"
                strokeWidth="1.5"
              />
              <text
                x="28"
                y="18"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {v}
              </text>
              <line
                x1="56"
                y1="14"
                x2="80"
                y2="14"
                stroke="var(--sem-teal)"
                strokeWidth="1.5"
              />
              <polygon points="80,10.5 86,14 80,17.5" fill="var(--sem-teal)" />
            </g>
          );
        })}
        <rect
          x="270"
          y="20"
          width="42"
          height="24"
          rx="4"
          fill="var(--bg-sunken)"
          stroke="var(--border-hairline)"
          strokeDasharray="3 2"
        />
        <text
          x="291"
          y="35"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9.5"
          fontFamily="monospace"
        >
          None
        </text>
      </svg>
    );
  }

  if (variant === "doubly") {
    return (
      <svg viewBox="0 0 320 66" className="h-auto w-full" aria-hidden="true">
        <text
          x="16"
          y="36"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="monospace"
        >
          None
        </text>
        <line
          x1="34"
          y1="32"
          x2="48"
          y2="32"
          stroke="var(--sem-violet)"
          strokeWidth="1.3"
        />
        {[10, 20, 30].map((v, i) => {
          const x = 50 + i * 82;
          return (
            <g key={v} transform={`translate(${x}, 18)`}>
              <rect
                width="54"
                height="28"
                rx="5"
                fill="var(--bg-surface)"
                stroke="var(--sem-blue)"
                strokeWidth="1.5"
              />
              <text
                x="27"
                y="18"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="11.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {v}
              </text>
              {i < 2 && (
                <>
                  {/* next */}
                  <line
                    x1="54"
                    y1="10"
                    x2="75"
                    y2="10"
                    stroke="var(--sem-teal)"
                    strokeWidth="1.4"
                  />
                  <polygon points="75,7 81,10 75,13" fill="var(--sem-teal)" />
                  {/* prev */}
                  <line
                    x1="60"
                    y1="20"
                    x2="82"
                    y2="20"
                    stroke="var(--sem-violet)"
                    strokeWidth="1.4"
                  />
                  <polygon
                    points="60,17 54,20 60,23"
                    fill="var(--sem-violet)"
                  />
                </>
              )}
            </g>
          );
        })}
        <line
          x1="268"
          y1="32"
          x2="282"
          y2="32"
          stroke="var(--sem-teal)"
          strokeWidth="1.3"
        />
        <text
          x="300"
          y="36"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9"
          fontFamily="monospace"
        >
          None
        </text>
      </svg>
    );
  }

  // circular
  return (
    <svg viewBox="0 0 320 72" className="h-auto w-full" aria-hidden="true">
      {[10, 20, 30].map((v, i) => {
        const x = 32 + i * 94;
        return (
          <g key={v} transform={`translate(${x}, 12)`}>
            <rect
              width="56"
              height="28"
              rx="5"
              fill="var(--bg-surface)"
              stroke="var(--sem-amber)"
              strokeWidth="1.5"
            />
            <text
              x="28"
              y="18"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="11.5"
              fontFamily="monospace"
              fontWeight="700"
            >
              {v}
            </text>
            {i < 2 && (
              <>
                <line
                  x1="56"
                  y1="14"
                  x2="86"
                  y2="14"
                  stroke="var(--sem-amber)"
                  strokeWidth="1.5"
                />
                <polygon
                  points="86,10.5 92,14 86,17.5"
                  fill="var(--sem-amber)"
                />
              </>
            )}
          </g>
        );
      })}
      {/* Loop-back arc from tail to head */}
      <path
        d="M 248 40 L 248 58 L 60 58 L 60 46"
        fill="none"
        stroke="var(--sem-emerald)"
        strokeWidth="1.6"
        strokeDasharray="4 2"
      />
      <polygon points="56,47 60,40 64,47" fill="var(--sem-emerald)" />
    </svg>
  );
}
