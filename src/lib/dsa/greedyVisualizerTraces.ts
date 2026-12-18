import type { LocalizedText } from "../practice/types";

export type GreedyVisMode = "activity" | "knapsack";
export type ActivityPresetId = "standard" | "overlap-trap";
export type KnapsackPresetId = "cap-50" | "cap-35";

export interface ActivityIntervalItem {
  id: string;
  start: number;
  end: number;
}

export interface ActivityTraceStep {
  codeLine: number;
  intervals: ActivityIntervalItem[];
  activeId: string | null;
  selectedIds: string[];
  rejectedIds: string[];
  lastEnd: number | null;
  isComplete: boolean;
  statusNote: LocalizedText;
  explanation: LocalizedText;
}

export interface KnapsackItem {
  id: string;
  weight: number;
  value: number;
}

export interface KnapsackPick {
  id: string;
  weight: number;
  value: number;
  fraction: number; // 0..1
  gainedValue: number;
}

export interface KnapsackTraceStep {
  codeLine: number;
  items: KnapsackItem[];
  activeId: string | null;
  picks: KnapsackPick[];
  skippedIds: string[];
  capacity: number;
  usedWeight: number;
  totalValue: number;
  isComplete: boolean;
  statusNote: LocalizedText;
  explanation: LocalizedText;
}

export const GREEDY_VIS_CODE: Record<GreedyVisMode, string[]> = {
  activity: [
    "intervals.sort(key=lambda iv: iv[1])  # sort by end time",
    "selected = []; last_end = -inf",
    "for start, end in intervals:",
    "    if start >= last_end:",
    "        selected.append((start, end)); last_end = end",
    "return selected",
  ],
  knapsack: [
    "items.sort(key=lambda x: x.val / x.wt, reverse=True)",
    "total_val = 0.0; rem = capacity",
    "for wt, val in items:",
    "    if rem == 0: break",
    "    take = min(wt, rem)  # whole or fraction",
    "    total_val += val * (take / wt); rem -= take",
    "return total_val",
  ],
};

export function getActivityPreset(preset: ActivityPresetId): ActivityIntervalItem[] {
  if (preset === "overlap-trap") {
    return [
      { id: "A", start: 0, end: 12 },
      { id: "B", start: 1, end: 4 },
      { id: "C", start: 3, end: 5 },
      { id: "D", start: 4, end: 8 },
      { id: "E", start: 8, end: 11 },
    ];
  }
  return [
    { id: "A", start: 5, end: 9 },
    { id: "B", start: 1, end: 4 },
    { id: "C", start: 0, end: 6 },
    { id: "D", start: 3, end: 5 },
    { id: "E", start: 5, end: 7 },
    { id: "F", start: 8, end: 10 },
  ];
}

export function getKnapsackPreset(preset: KnapsackPresetId): {
  capacity: number;
  items: KnapsackItem[];
} {
  if (preset === "cap-35") {
    return {
      capacity: 35,
      items: [
        { id: "A", weight: 25, value: 100 }, // ratio 4.0
        { id: "B", weight: 10, value: 60 },  // ratio 6.0
        { id: "C", weight: 15, value: 45 },  // ratio 3.0
        { id: "D", weight: 12, value: 60 },  // ratio 5.0
      ],
    };
  }
  return {
    capacity: 50,
    items: [
      { id: "C", weight: 30, value: 120 }, // ratio 4.0 (split 67%)
      { id: "A", weight: 10, value: 60 },  // ratio 6.0
      { id: "B", weight: 20, value: 100 }, // ratio 5.0
    ],
  };
}

export function buildActivityTrace(raw: ActivityIntervalItem[]): ActivityTraceStep[] {
  if (raw.length === 0) {
    return [
      {
        codeLine: 5,
        intervals: [],
        activeId: null,
        selectedIds: [],
        rejectedIds: [],
        lastEnd: null,
        isComplete: true,
        statusNote: { uz: "Bo'sh ro'yxat", ru: "Пустой список", en: "Empty list" },
        explanation: {
          uz: "Oraliqlar ro'yxati bo'sh -> natija `[]` (`0` ta tadbir).",
          ru: "Список заявок пуст -> результат `[]`.",
          en: "No intervals provided -> selected `[]`.",
        },
      },
    ];
  }

  const steps: ActivityTraceStep[] = [];
  steps.push({
    codeLine: 0,
    intervals: [...raw],
    activeId: null,
    selectedIds: [],
    rejectedIds: [],
    lastEnd: null,
    isComplete: false,
    statusNote: { uz: "Saralanmagan kirish", ru: "Неотсортировано", en: "Unsorted input" },
    explanation: {
      uz: "Boshlang'ich tartib: avval barcha oraliqlarni `end` (tugash vaqti) bo'yicha saralaymiz.",
      ru: "Исходный порядок: сначала отсортируем интервалы по времени окончания `end`.",
      en: "Unsorted intervals: sort ascending by finish time (`end`) first.",
    },
  });

  const sorted = [...raw].sort((a, b) => a.end - b.end || a.start - b.start);
  steps.push({
    codeLine: 1,
    intervals: sorted,
    activeId: null,
    selectedIds: [],
    rejectedIds: [],
    lastEnd: null,
    isComplete: false,
    statusNote: { uz: "end bo'yicha saralandi", ru: "Отсортировано по end", en: "Sorted by end" },
    explanation: {
      uz: `Tugash vaqti bo'yicha saralandi: ${sorted.map((x) => `${x.id}[${x.start},${x.end}]`).join(", ")}.`,
      ru: `Отсортировано по \`end\`: ${sorted.map((x) => `${x.id}[${x.start},${x.end}]`).join(", ")}.`,
      en: `Sorted by finish time: ${sorted.map((x) => `${x.id}[${x.start},${x.end}]`).join(", ")}.`,
    },
  });

  const selected: string[] = [];
  const rejected: string[] = [];
  let lastEnd: number | null = null;

  for (const iv of sorted) {
    if (lastEnd === null || iv.start >= lastEnd) {
      selected.push(iv.id);
      const prevEndText = lastEnd === null ? "-∞" : String(lastEnd);
      lastEnd = iv.end;
      steps.push({
        codeLine: 4,
        intervals: sorted,
        activeId: iv.id,
        selectedIds: [...selected],
        rejectedIds: [...rejected],
        lastEnd,
        isComplete: false,
        statusNote: { uz: `Qabul: ${iv.id}`, ru: `Принято: ${iv.id}`, en: `Accept ${iv.id}` },
        explanation: {
          uz: `\`${iv.id} [${iv.start}, ${iv.end}]\`: \`${iv.start} >= ${prevEndText}\` -> qabul qilindi, \`last_end = ${iv.end}\`.`,
          ru: `\`${iv.id} [${iv.start}, ${iv.end}]\`: \`${iv.start} >= ${prevEndText}\` -> принято, \`last_end = ${iv.end}\`.`,
          en: `\`${iv.id} [${iv.start}, ${iv.end}]\`: \`${iv.start} >= ${prevEndText}\` -> accepted, updated \`last_end = ${iv.end}\`.`,
        },
      });
    } else {
      rejected.push(iv.id);
      steps.push({
        codeLine: 3,
        intervals: sorted,
        activeId: iv.id,
        selectedIds: [...selected],
        rejectedIds: [...rejected],
        lastEnd,
        isComplete: false,
        statusNote: { uz: `Kesishdi: ${iv.id}`, ru: `Конфликт: ${iv.id}`, en: `Overlap skip ${iv.id}` },
        explanation: {
          uz: `\`${iv.id} [${iv.start}, ${iv.end}]\`: \`${iv.start} < ${lastEnd}\` -> oldingi tanlov bilan kesishadi, rad etildi.`,
          ru: `\`${iv.id} [${iv.start}, ${iv.end}]\`: \`${iv.start} < ${lastEnd}\` -> пересекается с предыдущим, пропуск.`,
          en: `\`${iv.id} [${iv.start}, ${iv.end}]\`: \`${iv.start} < ${lastEnd}\` -> overlaps current schedule, rejected.`,
        },
      });
    }
  }

  steps.push({
    codeLine: 5,
    intervals: sorted,
    activeId: null,
    selectedIds: [...selected],
    rejectedIds: [...rejected],
    lastEnd,
    isComplete: true,
    statusNote: { uz: `Jami: ${selected.length} ta`, ru: `Итого: ${selected.length}`, en: `Selected: ${selected.length}` },
    explanation: {
      uz: `Yakunlandi! Maksimal ${selected.length} ta kesishmaydigan oraliq tanlandi: [${selected.join(", ")}].`,
      ru: `Готово! Выбрано максимум непересекающихся заявок (${selected.length}): [${selected.join(", ")}].`,
      en: `Complete! Maximum non-overlapping schedule has ${selected.length} intervals: [${selected.join(", ")}].`,
    },
  });

  return steps;
}

export function buildKnapsackTrace(
  capacity: number,
  rawItems: KnapsackItem[]
): KnapsackTraceStep[] {
  const safeCap = Math.max(0, Math.round(capacity));
  if (rawItems.length === 0 || safeCap === 0) {
    return [
      {
        codeLine: 6,
        items: [...rawItems],
        activeId: null,
        picks: [],
        skippedIds: rawItems.map((i) => i.id),
        capacity: safeCap,
        usedWeight: 0,
        totalValue: 0,
        isComplete: true,
        statusNote: { uz: "Sig'im = 0", ru: "Ёмкость = 0", en: "Capacity = 0" },
        explanation: {
          uz: `Sig'im ${safeCap}, buyumlar ${rawItems.length} -> jami qiymat \`0\`.`,
          ru: `Ёмкость ${safeCap}, предметов ${rawItems.length} -> итоговая ценность \`0\`.`,
          en: `Capacity ${safeCap} with ${rawItems.length} items -> total value \`0\`.`,
        },
      },
    ];
  }

  const steps: KnapsackTraceStep[] = [];
  steps.push({
    codeLine: 0,
    items: [...rawItems],
    activeId: null,
    picks: [],
    skippedIds: [],
    capacity: safeCap,
    usedWeight: 0,
    totalValue: 0,
    isComplete: false,
    statusNote: { uz: "Saralanmagan", ru: "Неотсортировано", en: "Unsorted" },
    explanation: {
      uz: `Har bir buyumning birlik qiymati (\`value / weight\`) hisoblanib kamayish tartibida saralanadi.`,
      ru: `Считаем удельную цену (\`value / weight\`) и сортируем предметы по убыванию.`,
      en: `Rank items by unit value-to-weight density (\`value / weight\`) descending.`,
    },
  });

  const sorted = [...rawItems].sort(
    (a, b) => b.value / b.weight - a.value / a.weight || a.id.localeCompare(b.id)
  );

  steps.push({
    codeLine: 1,
    items: sorted,
    activeId: null,
    picks: [],
    skippedIds: [],
    capacity: safeCap,
    usedWeight: 0,
    totalValue: 0,
    isComplete: false,
    statusNote: { uz: "Zichlik bo'yicha saralandi", ru: "Отсортировано по цене/кг", en: "Sorted by ratio" },
    explanation: {
      uz: `Saralangan tartib: ${sorted.map((x) => `${x.id}(${(x.value / x.weight).toFixed(1)})`).join(" -> ")}. Bo'sh sig'im = \`${safeCap}\`.`,
      ru: `Порядок: ${sorted.map((x) => `${x.id}(${(x.value / x.weight).toFixed(1)})`).join(" -> ")}. Свободно = \`${safeCap}\`.`,
      en: `Ranked density: ${sorted.map((x) => `${x.id}(${(x.value / x.weight).toFixed(1)}/u)`).join(" -> ")}. Remaining capacity = \`${safeCap}\`.`,
    },
  });

  const picks: KnapsackPick[] = [];
  const skippedIds: string[] = [];
  let rem = safeCap;
  let totalValue = 0;

  for (const item of sorted) {
    if (rem <= 0) {
      skippedIds.push(item.id);
      steps.push({
        codeLine: 3,
        items: sorted,
        activeId: item.id,
        picks: [...picks],
        skippedIds: [...skippedIds],
        capacity: safeCap,
        usedWeight: safeCap,
        totalValue,
        isComplete: false,
        statusNote: { uz: `To'la (skip ${item.id})`, ru: `Полон (пропуск ${item.id})`, en: `Full (skip ${item.id})` },
        explanation: {
          uz: `Ryukzak to'lgan (\`rem = 0\`): \`${item.id}\` olinmadi, sikl to'xtaydi.`,
          ru: `Рюкзак заполнен (\`rem = 0\`): \`${item.id}\` пропущен, цикл завершается.`,
          en: `Knapsack is full (\`rem = 0\`): \`${item.id}\` skipped and loop terminates.`,
        },
      });
      break;
    }

    const take = Math.min(item.weight, rem);
    const frac = take / item.weight;
    const gained = Math.round(item.value * frac * 100) / 100;
    rem -= take;
    totalValue = Math.round((totalValue + gained) * 100) / 100;
    picks.push({ id: item.id, weight: take, value: item.value, fraction: frac, gainedValue: gained });

    const pct = Math.round(frac * 100);
    steps.push({
      codeLine: 5,
      items: sorted,
      activeId: item.id,
      picks: [...picks],
      skippedIds: [...skippedIds],
      capacity: safeCap,
      usedWeight: safeCap - rem,
      totalValue,
      isComplete: false,
      statusNote: {
        uz: `${item.id}: ${pct}% (+${gained})`,
        ru: `${item.id}: ${pct}% (+${gained})`,
        en: `${item.id}: ${pct}% (+${gained})`,
      },
      explanation: {
        uz:
          pct === 100
            ? `\`${item.id}\` to'liq (100%, \`${take}\` kg) olindi: +\`${gained}\`, qolgan sig'im = \`${rem}\`.`
            : `\`${item.id}\` dan kasr qism (${pct}% = \`${take}/${item.weight}\`) olindi: +\`${gained}\`, ryukzak to'ldi!`,
        ru:
          pct === 100
            ? `Взят весь \`${item.id}\` (100%, \`${take}\` кг): +\`${gained}\`, остаток места = \`${rem}\`.`
            : `Взята дробная часть \`${item.id}\` (${pct}% = \`${take}/${item.weight}\`): +\`${gained}\`, рюкзак полон!`,
        en:
          pct === 100
            ? `Took 100% of \`${item.id}\` (\`${take}\` weight): +\`${gained}\`, remaining capacity = \`${rem}\`.`
            : `Took fraction (${pct}% = \`${take}/${item.weight}\`) of \`${item.id}\`: +\`${gained}\`, capacity now \`0\`!`,
      },
    });
  }

  steps.push({
    codeLine: 6,
    items: sorted,
    activeId: null,
    picks: [...picks],
    skippedIds: [...skippedIds],
    capacity: safeCap,
    usedWeight: safeCap - rem,
    totalValue,
    isComplete: true,
    statusNote: {
      uz: `Jami qiymat: ${totalValue}`,
      ru: `Итого: ${totalValue}`,
      en: `Total value: ${totalValue}`,
    },
    explanation: {
      uz: `Yakunlandi! Kasrli ryukzakda maksimal qiymat = \`${totalValue}\` (${safeCap - rem}/${safeCap} sig'im band).`,
      ru: `Готово! Максимальная стоимость дробного рюкзака = \`${totalValue}\` (занято ${safeCap - rem}/${safeCap}).`,
      en: `Complete! Optimal Fractional Knapsack value = \`${totalValue}\` (${safeCap - rem}/${safeCap} capacity used).`,
    },
  });

  return steps;
}
