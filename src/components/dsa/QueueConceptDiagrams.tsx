"use client";

import { useTranslation } from "react-i18next";

export function FifoVsListShiftDiagram() {
  const { t } = useTranslation("modules");

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-sunken)] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
          {t("dsaHub.queuesLesson.diagrams.fifoTitle")}
        </span>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-blue)]" />
            {t("dsaHub.queuesLesson.diagrams.frontLabel")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-emerald)]" />
            {t("dsaHub.queuesLesson.diagrams.rearLabel")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--sem-amber)]" />
            list.pop(0) O(n)
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 640 165"
        className="h-auto w-full"
        role="img"
        aria-label={t("dsaHub.queuesLesson.diagrams.fifoTitle")}
      >
        {/* Dequeue arrow on left */}
        <text x="16" y="34" fill="var(--sem-blue)" fontSize="11" fontFamily="monospace" fontWeight="700">
          dequeue O(1)
        </text>
        <path d="M 110 56 L 34 56" stroke="var(--sem-blue)" strokeWidth="2.2" />
        <polygon points="34,56 44,50 44,62" fill="var(--sem-blue)" />

        {/* Enqueue arrow on right */}
        <text x="516" y="34" fill="var(--sem-emerald)" fontSize="11" fontFamily="monospace" fontWeight="700">
          enqueue O(1)
        </text>
        <path d="M 596 56 L 520 56" stroke="var(--sem-emerald)" strokeWidth="2.2" />
        <polygon points="520,56 530,50 530,62" fill="var(--sem-emerald)" />

        {/* Queue cells */}
        {[10, 20, 30, 40].map((v, i) => {
          const x = 136 + i * 92;
          const isFront = i === 0;
          const isRear = i === 3;
          return (
            <g key={v} transform={`translate(${x}, 36)`}>
              <rect
                width="82"
                height="40"
                rx="5"
                fill={
                  isFront
                    ? "var(--sem-blue-soft)"
                    : isRear
                    ? "var(--sem-emerald-soft)"
                    : "var(--bg-surface)"
                }
                stroke={
                  isFront
                    ? "var(--sem-blue)"
                    : isRear
                    ? "var(--sem-emerald)"
                    : "var(--border-hairline)"
                }
                strokeWidth="1.8"
              />
              <text
                x="41"
                y="24"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="13"
                fontFamily="monospace"
                fontWeight="700"
              >
                {v}
              </text>
            </g>
          );
        })}

        {/* Row 2: Python list.pop(0) O(n) shift warning */}
        <text x="16" y="114" fill="var(--sem-amber)" fontSize="11" fontFamily="monospace" fontWeight="700">
          list.pop(0) = O(n) shift:
        </text>
        {[20, 30, 40].map((v, i) => {
          const x = 196 + i * 92;
          return (
            <g key={`sh-${v}`} transform={`translate(${x}, 100)`}>
              <rect
                width="82"
                height="34"
                rx="5"
                fill="var(--sem-amber-soft)"
                stroke="var(--sem-amber)"
                strokeWidth="1.4"
              />
              <text
                x="41"
                y="21"
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="12"
                fontFamily="monospace"
                fontWeight="700"
              >
                {`<-- ${v}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function CircularRingDiagram() {
  const { t } = useTranslation("modules");

  // 5-slot ring centered at (160, 108)
  const slots = [
    { idx: 0, val: "55*", angle: -90, fill: "var(--sem-emerald-soft)", stroke: "var(--sem-emerald)", tag: "rear wrap" },
    { idx: 1, val: "None", angle: -18, fill: "var(--bg-surface)", stroke: "var(--border-hairline)", tag: "" },
    { idx: 2, val: "20", angle: 54, fill: "var(--sem-blue-soft)", stroke: "var(--sem-blue)", tag: "front" },
    { idx: 3, val: "30", angle: 126, fill: "var(--bg-surface)", stroke: "var(--border-hairline)", tag: "" },
    { idx: 4, val: "40", angle: 198, fill: "var(--bg-surface)", stroke: "var(--border-hairline)", tag: "" },
  ];

  const r = 68;
  const cxCenter = 310;
  const cyCenter = 104;

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
          {t("dsaHub.queuesLesson.diagrams.ringTitle")}
        </span>
        <span className="font-mono text-[11px] text-[var(--accent-text)]">
          rear = (front + size) % 5 = (2 + 3) % 5 = 0
        </span>
      </div>

      <svg viewBox="0 0 620 208" className="h-auto w-full" role="img" aria-label={t("dsaHub.queuesLesson.diagrams.ringTitle")}>
        <circle
          cx={cxCenter}
          cy={cyCenter}
          r={r}
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {slots.map((s) => {
          const rad = (s.angle * Math.PI) / 180;
          const x = cxCenter + r * Math.cos(rad);
          const y = cyCenter + r * Math.sin(rad);
          return (
            <g key={s.idx} transform={`translate(${x}, ${y})`}>
              <circle r="24" fill={s.fill} stroke={s.stroke} strokeWidth="2" />
              <text y="3" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontFamily="monospace" fontWeight="700">
                {s.val}
              </text>
              <text y="-28" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="monospace">
                [{s.idx}] {s.tag}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
