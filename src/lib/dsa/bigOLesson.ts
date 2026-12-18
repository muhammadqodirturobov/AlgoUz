import type { LocalizedText } from "../practice/types";

export type ComplexityClassId =
  | "O(1)"
  | "O(log n)"
  | "O(n)"
  | "O(n log n)"
  | "O(n^2)"
  | "O(2^n)";

export interface ComplexityClassMeta {
  id: ComplexityClassId;
  label: string;
  colorHex: string;
  badgeTone: "emerald" | "teal" | "blue" | "amber" | "violet" | "coral";
  name: LocalizedText;
  intuition: LocalizedText;
  pythonSnippet: string;
  exampleCaption: LocalizedText;
}

export interface CaseComparisonRow {
  algorithm: LocalizedText;
  best: string;
  average: string;
  worst: string;
  explanation: LocalizedText;
}

export interface PythonOperationRule {
  operation: string;
  complexity: string;
  why: LocalizedText;
}

export interface CodeAnalysisExerciseItem {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: {
    uz: string[];
    ru: string[];
    en: string[];
  };
  options: string[];
  correctTimeIndex: number;
  spaceComplexity: string;
  explanation: LocalizedText;
}

export interface BigOQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface SearchRaceStep {
  stepNumber: number;
  linearIndex: number | null;
  linearComparisons: number;
  linearStatus: "scanning" | "found" | "not_found";
  binaryLo: number;
  binaryHi: number;
  binaryMid: number | null;
  binaryComparisons: number;
  binaryStatus: "scanning" | "found" | "not_found";
  explanation: LocalizedText;
}

export interface BigOLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  intro: {
    heading: LocalizedText;
    paragraphs: { uz: string[]; ru: string[]; en: string[] };
    rulesHeading: LocalizedText;
    simplificationRules: Array<{
      rule: LocalizedText;
      example: string;
      explanation: LocalizedText;
    }>;
  };
  classesSection: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    classes: ComplexityClassMeta[];
  };
  casesSection: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    rows: CaseComparisonRow[];
  };
  timeVsSpace: {
    heading: LocalizedText;
    summary: LocalizedText;
    examples: Array<{
      title: LocalizedText;
      time: string;
      space: string;
      code: string;
      note: LocalizedText;
    }>;
  };
  loopAnalysis: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    patterns: Array<{
      title: LocalizedText;
      complexity: string;
      code: string;
      explanation: LocalizedText;
    }>;
    pythonOpsTitle: LocalizedText;
    pythonOps: PythonOperationRule[];
  };
  exercises: CodeAnalysisExerciseItem[];
  quiz: BigOQuizQuestion[];
}

export const BIG_O_PRESET_SIZES = [8, 32, 128, 1000, 10000] as const;

export function estimateOps(id: ComplexityClassId, n: number): number {
  const safeN = Math.max(1, n);
  switch (id) {
    case "O(1)":
      return 1;
    case "O(log n)":
      return Math.max(1, Math.round(Math.log2(safeN)));
    case "O(n)":
      return safeN;
    case "O(n log n)":
      return Math.max(1, Math.round(safeN * Math.log2(safeN)));
    case "O(n^2)":
      return safeN * safeN;
    case "O(2^n)":
      return safeN > 30 ? Infinity : Math.pow(2, safeN);
  }
}

export function formatOpsCount(val: number): string {
  if (!Number.isFinite(val)) return "> 10^9 (overflow)";
  if (val >= 1_000_000_000) return `${(val / 1_000_000_000).toFixed(1)}B`;
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 10_000) return `${(val / 1_000).toFixed(1)}K`;
  return val.toLocaleString("en-US");
}

export function buildSearchComparisonTrace(
  nums: number[],
  target: number
): SearchRaceStep[] {
  const steps: SearchRaceStep[] = [];
  const n = nums.length;
  if (n === 0) return steps;

  let linearIdx = 0;
  let linearComps = 0;
  let linearStatus: "scanning" | "found" | "not_found" = "scanning";

  let lo = 0;
  let hi = n - 1;
  let binaryComps = 0;
  let binaryStatus: "scanning" | "found" | "not_found" = "scanning";
  let lastMid: number | null = null;

  let stepNum = 1;
  steps.push({
    stepNumber: stepNum++,
    linearIndex: null,
    linearComparisons: 0,
    linearStatus: "scanning",
    binaryLo: lo,
    binaryHi: hi,
    binaryMid: null,
    binaryComparisons: 0,
    binaryStatus: "scanning",
    explanation: {
      uz: `${n} ta saralangan element ichidan \`target = ${target}\` qidirilmoqda. Ikkala algoritm ham 0 ta taqqoslash bilan boshlaydi.`,
      ru: `Ищем \`target = ${target}\` среди ${n} отсортированных элементов. Оба алгоритма начинают с 0 сравнений.`,
      en: `Searching for \`target = ${target}\` across ${n} sorted elements. Both algorithms start at 0 comparisons.`,
    },
  });

  while (linearStatus === "scanning" || binaryStatus === "scanning") {
    let linearMsgUz = "";
    let linearMsgRu = "";
    let linearMsgEn = "";

    const stepLinearIdx = linearIdx < n ? linearIdx : n - 1;

    if (linearStatus === "scanning") {
      linearComps += 1;
      const val = nums[linearIdx];
      if (val === target) {
        linearStatus = "found";
        linearMsgUz = `Chiziqli: \`nums[${linearIdx}] == ${target}\` topildi (${linearComps}-qadam).`;
        linearMsgRu = `Линейный: \`nums[${linearIdx}] == ${target}\` найден (${linearComps} сравн.).`;
        linearMsgEn = `Linear: found \`nums[${linearIdx}] == ${target}\` in ${linearComps} check(s).`;
      } else if (linearIdx >= n - 1) {
        linearStatus = "not_found";
        linearMsgUz = `Chiziqli: \`nums[${linearIdx}] = ${val} != ${target}\` — barcha ${n} element tugadi, topilmadi.`;
        linearMsgRu = `Линейный: \`nums[${linearIdx}] = ${val} != ${target}\` — все ${n} элементов проверены, не найдено.`;
        linearMsgEn = `Linear: \`nums[${linearIdx}] = ${val} != ${target}\` — checked all ${n} elements, not found.`;
      } else {
        linearMsgUz = `Chiziqli: \`nums[${linearIdx}] = ${val} != ${target}\`.`;
        linearMsgRu = `Линейный: \`nums[${linearIdx}] = ${val} != ${target}\`.`;
        linearMsgEn = `Linear: \`nums[${linearIdx}] = ${val} != ${target}\`.`;
      }
    } else {
      linearMsgUz =
        linearStatus === "found"
          ? `Chiziqli allaqachon tugagan (${linearComps} taqqoslash).`
          : `Chiziqli topa olmadi (${linearComps} taqqoslash).`;
      linearMsgRu =
        linearStatus === "found"
          ? `Линейный уже завершён (${linearComps} сравн.).`
          : `Линейный завершён без результата (${linearComps} сравн.).`;
      linearMsgEn =
        linearStatus === "found"
          ? `Linear already finished (${linearComps} checks).`
          : `Linear already finished: missing (${linearComps} checks).`;
    }

    let binMsgUz = "";
    let binMsgRu = "";
    let binMsgEn = "";

    if (binaryStatus === "scanning") {
      if (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        lastMid = mid;
        binaryComps += 1;
        const val = nums[mid];
        if (val === target) {
          binaryStatus = "found";
          binMsgUz = `Ikkilik: \`mid=${mid}\` (\`${val}\`) topildi (${binaryComps} taqqoslash)!`;
          binMsgRu = `Бинарный: \`mid=${mid}\` (\`${val}\`) найден за ${binaryComps} сравн.!`;
          binMsgEn = `Binary: found at \`mid=${mid}\` (\`${val}\`) in ${binaryComps} check(s)!`;
        } else {
          if (val < target) {
            lo = mid + 1;
          } else {
            hi = mid - 1;
          }
          if (lo > hi) {
            binaryStatus = "not_found";
            binMsgUz = `Ikkilik: \`nums[${mid}]=${val} != ${target}\`, oraliq bo'sh (\`lo > hi\`) — topilmadi.`;
            binMsgRu = `Бинарный: \`nums[${mid}]=${val} != ${target}\`, диапазон пуст (\`lo > hi\`) — не найдено.`;
            binMsgEn = `Binary: \`nums[${mid}]=${val} != ${target}\`, range empty (\`lo > hi\`) — not found.`;
          } else if (val < target) {
            binMsgUz = `Ikkilik: \`nums[${mid}]=${val} < ${target}\`, chap yarmi tashlandi (\`lo=${lo}\`).`;
            binMsgRu = `Бинарный: \`nums[${mid}]=${val} < ${target}\`, отброшена левая половина (\`lo=${lo}\`).`;
            binMsgEn = `Binary: \`nums[${mid}]=${val} < ${target}\`, discard left half (\`lo=${lo}\`).`;
          } else {
            binMsgUz = `Ikkilik: \`nums[${mid}]=${val} > ${target}\`, o'ng yarmi tashlandi (\`hi=${hi}\`).`;
            binMsgRu = `Бинарный: \`nums[${mid}]=${val} > ${target}\`, отброшена правая половина (\`hi=${hi}\`).`;
            binMsgEn = `Binary: \`nums[${mid}]=${val} > ${target}\`, discard right half (\`hi=${hi}\`).`;
          }
        }
      } else {
        binaryStatus = "not_found";
        lastMid = null;
        binMsgUz = `Ikkilik: \`lo > hi\`, oraliq bo'sh — topilmadi (${binaryComps} taqqoslash).`;
        binMsgRu = `Бинарный: \`lo > hi\`, область пуста — не найдено (${binaryComps} сравн.).`;
        binMsgEn = `Binary: \`lo > hi\`, range empty — not found (${binaryComps} checks).`;
      }
    } else {
      binMsgUz =
        binaryStatus === "found"
          ? `Ikkilik allaqachon topgan (${binaryComps} taqqoslash).`
          : `Ikkilik allaqachon tugagan (${binaryComps} taqqoslash).`;
      binMsgRu =
        binaryStatus === "found"
          ? `Бинарный уже нашёл ответ (${binaryComps} сравн.).`
          : `Бинарный уже завершился (${binaryComps} сравн.).`;
      binMsgEn =
        binaryStatus === "found"
          ? `Binary already found target (${binaryComps} checks).`
          : `Binary already finished (${binaryComps} checks).`;
    }

    steps.push({
      stepNumber: stepNum++,
      linearIndex: stepLinearIdx,
      linearComparisons: linearComps,
      linearStatus,
      binaryLo: lo,
      binaryHi: hi,
      binaryMid: lastMid,
      binaryComparisons: binaryComps,
      binaryStatus,
      explanation: {
        uz: `${linearMsgUz} ${binMsgUz}`,
        ru: `${linearMsgRu} ${binMsgRu}`,
        en: `${linearMsgEn} ${binMsgEn}`,
      },
    });

    if (linearStatus === "scanning") {
      linearIdx += 1;
    }
    if (steps.length > 40) break;
  }

  return steps;
}

export const BIG_O_LESSON: BigOLessonContent = {
  slug: "big-o-notation",
  estimatedMinutes: 30,
  title: {
    uz: "Big-O notatsiyasi va murakkablik asoslari",
    ru: "Нотация Big-O и основы сложности алгоритмов",
    en: "Big-O Foundations & Complexity Analysis",
  },
  subtitle: {
    uz: "Algoritm tezligi va xotira sarfini kompyuter modeliga bog'lanmasdan, kirish o'lchami `n` orqali baholashni o'rganing.",
    ru: "Научитесь оценивать скорость и память алгоритма через рост от размера входа `n`, независимо от «железа».",
    en: "Reason about how runtime and memory scale with input size `n`, independent of hardware or language speed.",
  },
  objectives: {
    uz: [
      "Nima uchun soniyalar o'rniga operatsiyalar o'sish sur'ati (`n` ga bog'liqlik) o'lchanishini tushunish",
      "`O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)` va `O(2ⁿ)` sinflarini farqlash va solishtirish",
      "Eng yaxshi (best), o'rtacha (average) va eng yomon (worst) holatlarni hamda vaqt vs xotira murakkabligini ajrata olish",
      "Python sikllari, ichki sikllar, shart operatorlari va `list`/`dict`/`set` amallarining murakkabligini hisoblash",
    ],
    ru: [
      "Понять, почему алгоритмы сравнивают по росту числа операций от `n`, а не по секундам на одном ноутбуке",
      "Различать классы `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)` и `O(2ⁿ)`",
      "Разделять лучший, средний и худший случаи, а также временную и пространственную сложность",
      "Анализировать циклы, вложенные циклы, ветвления и встроенные операции Python (`list`, `dict`, `set`)",
    ],
    en: [
      "Explain why we measure operation growth with `n` instead of raw seconds on one machine",
      "Distinguish `O(1)`, `O(log n)`, `O(n)`, `O(n log n)`, `O(n²)`, and `O(2ⁿ)` growth rates",
      "Separate best, average, and worst cases alongside time vs space complexity",
      "Analyze Python loops, nested loops, conditionals, and common `list`/`dict`/`set` operations",
    ],
  },
  whyItMatters: {
    uz: "`n = 10` da `O(n²)` va `O(n log n)` orasidagi farq sezilmaydi. Lekin `n = 100,000` bo'lganda `O(n²)` milliardlab amal bajarib dasturni to'xtatib qo'yadi, `O(n log n)` esa bir lahzada tugaydi.",
    ru: "На `n = 10` разница между `O(n²)` и `O(n log n)` незаметна. Но при `n = 100 000` алгоритм `O(n²)` делает 10 миллиардов шагов и зависает, а `O(n log n)` отрабатывает за миллисекунды.",
    en: "At `n = 10`, `O(n²)` and `O(n log n)` feel identical. At `n = 100,000`, `O(n²)` performs 10 billion steps and times out, while `O(n log n)` finishes in milliseconds.",
  },
  intro: {
    heading: {
      uz: "1. Algoritm murakkabligi va Big-O nima?",
      ru: "1. Что такое сложность алгоритма и нотация Big-O?",
      en: "1. What Algorithm Complexity & Big-O Mean",
    },
    paragraphs: {
      uz: [
        "Agar ikkita dasturchining kodini soniyalarda o'lchasak, natija protsessor tezligi, fon jarayonlari va operatsion tizimga qarab o'zgaradi. Shu sababli algoritmlar kirish ma'lumoti o'lchami `n` oshganda amallar soni qanday tezlikda o'sishi bilan solishtiriladi.",
        "Big-O notatsiyasi — `n` cheksiz kattalashganda amallar sonining asimptotik yuqori chegarasini (o'sish shaklini) ko'rsatadi. Biz mayda tafsilotlarga emas, eng tez o'suvchi hadga e'tibor beramiz.",
      ],
      ru: [
        "Замер в секундах зависит от процессора, фоновых программ и версии Python. Поэтому алгоритмы сравнивают по тому, как растёт число элементарных шагов при увеличении размера входа `n`.",
        "Нотация Big-O описывает асимптотическую верхнюю границу роста при больших `n`. Она отбрасывает второстепенные детали и оставляет главное слагаемое, определяющее масштабируемость.",
      ],
      en: [
        "Timing code in seconds depends on CPU speed, background load, and runtime versions. Instead, computer science measures how the number of elementary operations grows as input size `n` increases.",
        "Big-O notation captures that asymptotic upper bound as `n` grows large. Rather than counting exact CPU cycles, it describes the dominant growth curve.",
      ],
    },
    rulesHeading: {
      uz: "Big-O soddalashtirish qoidalari",
      ru: "Правила упрощения Big-O",
      en: "Two Core Big-O Simplification Rules",
    },
    simplificationRules: [
      {
        rule: {
          uz: "1. Doimiy ko'paytuvchilarni tashlab yuboring",
          ru: "1. Отбрасывайте константные множители",
          en: "1. Drop Constant Multipliers",
        },
        example: "3n + 12  →  O(n)",
        explanation: {
          uz: "Ro'yxatdan 1 marta yoki 3 marta alohida o'tish ham baribir `n` ga proporsional chiziqli o'sish beradi.",
          ru: "Один проход или три последовательных прохода по массиву всё равно растут линейно от `n`.",
          en: "Whether a loop does 1 unit of work or 3 units per item, total work scales linearly with `n`.",
        },
      },
      {
        rule: {
          uz: "2. Kichikroq darajali hadlarni tashlab yuboring",
          ru: "2. Отбрасывайте младшие слагаемые",
          en: "2. Drop Lower-Order Terms",
        },
        example: "n² + 50n + 200  →  O(n²)",
        explanation: {
          uz: "`n = 10,000` da `n² = 100,000,000`, `50n` esa atigi `500,000`. Katta `n` larda eng katta had hukmronlik qiladi.",
          ru: "При `n = 10 000` имеем `n² = 100 000 000`, а `50n` — лишь `500 000`. При больших `n` доминирует старший член.",
          en: "At `n = 10,000`, `n²` is 100,000,000 while `50n` is 500,000. The fastest-growing term dominates.",
        },
      },
    ],
  },
  classesSection: {
    heading: {
      uz: "2. Asosiy murakkablik sinflari",
      ru: "2. Основные классы сложности",
      en: "2. Core Complexity Classes",
    },
    subtitle: {
      uz: "Eng tez (doimiy) dan eng sekin (eksponensial) gacha bo'lgan 6 ta asosiy sinf.",
      ru: "6 ключевых классов — от мгновенного константного времени до экспоненциального взрыва.",
      en: "The 6 essential growth classes from instant constant work to exponential blowup.",
    },
    classes: [
      {
        id: "O(1)",
        label: "O(1)",
        colorHex: "#10b981",
        badgeTone: "emerald",
        name: {
          uz: "Doimiy (Constant)",
          ru: "Константная (Constant)",
          en: "Constant Time",
        },
        intuition: {
          uz: "Ro'yxatda 10 ta yoki 10 million ta element bo'lsa ham amal bir xil vaqtda tugaydi.",
          ru: "Время работы не зависит от размера входа `n` — хоть 10 элементов, хоть 10 миллионов.",
          en: "Work stays fixed regardless of whether `n` is 10 or 10 million.",
        },
        pythonSnippet: `def first_and_last(nums):
    return nums[0] + nums[-1]`,
        exampleCaption: {
          uz: "Massiv indeksiga murojaat (`nums[0]`) va xesh-jadval qidiruvi (`seen[x]`).",
          ru: "Доступ по индексу (`nums[0]`) и поиск в словаре (`seen[x]`).",
          en: "Direct array indexing (`nums[0]`) and hash map lookup (`seen[x]`).",
        },
      },
      {
        id: "O(log n)",
        label: "O(log n)",
        colorHex: "#2dd4bf",
        badgeTone: "teal",
        name: {
          uz: "Logarifmik (Logarithmic)",
          ru: "Логарифмическая (Logarithmic)",
          en: "Logarithmic Time",
        },
        intuition: {
          uz: "Har bir qadamda qidiruv maydoni ikki baravar qisqaradi. `n` 2 baravar oshsa, atigi +1 qadam qo'shiladi!",
          ru: "На каждом шаге задача уменьшается вдвое. Удвоение `n` добавляет всего +1 шаг!",
          en: "Each step cuts the problem in half. Doubling `n` adds only 1 extra step!",
        },
        pythonSnippet: `def count_halvings(n):
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps`,
        exampleCaption: {
          uz: "Ikkilik qidiruv (Binary Search): 1,000,000 elementda ~20 qadam.",
          ru: "Бинарный поиск: среди 1 000 000 элементов всего ~20 шагов.",
          en: "Binary search: ~20 steps for 1,000,000 sorted elements.",
        },
      },
      {
        id: "O(n)",
        label: "O(n)",
        colorHex: "#60a5fa",
        badgeTone: "blue",
        name: {
          uz: "Chiziqli (Linear)",
          ru: "Линейная (Linear)",
          en: "Linear Time",
        },
        intuition: {
          uz: "Har bir elementni kamida bir marta ko'rib chiqish kerak: `n` 10 baravar oshsa, vaqt ham 10 baravar oshadi.",
          ru: "Каждый элемент обрабатывается фиксированное число раз: в 10 раз больше данных — в 10 раз дольше.",
          en: "Work scales proportionally with input size: 10× more elements means ~10× more steps.",
        },
        pythonSnippet: `def find_max(nums):
    best = nums[0]
    for x in nums:
        if x > best:
            best = x
    return best`,
        exampleCaption: {
          uz: "Chiziqli qidiruv, yig'indi topish, bog'langan ro'yxat bo'ylab yurish.",
          ru: "Линейный поиск, сумма элементов, обход связного списка.",
          en: "Linear scan, summing elements, traversing a linked list.",
        },
      },
      {
        id: "O(n log n)",
        label: "O(n log n)",
        colorHex: "#fbbf24",
        badgeTone: "amber",
        name: {
          uz: "Chiziqli-logarifmik (Linearithmic)",
          ru: "Линейно-логарифмическая",
          en: "Linearithmic Time",
        },
        intuition: {
          uz: "Ma'lumotni `log n` qatlamga bo'lib, har qatlamda jami `n` ta elementni qayta ishlash.",
          ru: "Разделение на `log n` уровней, где на каждом уровне обрабатывается `n` элементов.",
          en: "Divide work into `log n` levels, processing all `n` items across each level.",
        },
        pythonSnippet: `def sort_and_pair(nums):
    ordered = sorted(nums)  # Timsort: O(n log n)
    return ordered`,
        exampleCaption: {
          uz: "Samarali saralash algoritmlari: Merge Sort, Quick Sort (o'rtacha), Python `sorted()`.",
          ru: "Быстрые сортировки: Merge Sort, Timsort (`sorted()` в Python).",
          en: "Efficient sorting: Merge Sort, Python's Timsort (`sorted()`).",
        },
      },
      {
        id: "O(n^2)",
        label: "O(n²)",
        colorHex: "#a78bfa",
        badgeTone: "violet",
        name: {
          uz: "Kvadratik (Quadratic)",
          ru: "Квадратичная (Quadratic)",
          en: "Quadratic Time",
        },
        intuition: {
          uz: "Har bir elementni qolgan barcha elementlar bilan juftlab tekshirish (`n × n`). `n` 10× oshsa, ish 100× oshadi!",
          ru: "Проверка всех пар элементов (`n × n`). Увеличение `n` в 10 раз замедляет код в 100 раз!",
          en: "Comparing every element with every other element (`n × n`). 10× larger `n` causes 100× more work!",
        },
        pythonSnippet: `def has_duplicate_pair(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False`,
        exampleCaption: {
          uz: "Ichki juftlik sikllari, Bubble Sort / Insertion Sort (eng yomon holat).",
          ru: "Вложенные циклы по парам, Bubble Sort и Insertion Sort в худшем случае.",
          en: "Nested pair loops, Bubble Sort, naive Two Sum brute force.",
        },
      },
      {
        id: "O(2^n)",
        label: "O(2ⁿ)",
        colorHex: "#fb7185",
        badgeTone: "coral",
        name: {
          uz: "Eksponensial (Exponential)",
          ru: "Экспоненциальная (Exponential)",
          en: "Exponential Time",
        },
        intuition: {
          uz: "`n` ga har +1 element qo'shilganda ish hajmi 2 baravar portlaydi. `n = 40` da ham trilliondan ortiq qadam!",
          ru: "Каждый +1 элемент удваивает число операций. Даже при `n = 40` число шагов превышает триллион!",
          en: "Every single +1 to `n` doubles the total work. At `n = 40`, it already exceeds 1 trillion steps!",
        },
        pythonSnippet: `def fib_slow(n):
    if n <= 1:
        return n
    return fib_slow(n - 1) + fib_slow(n - 2)`,
        exampleCaption: {
          uz: "Keshlanmagan shoxlanuvchi rekursiya, barcha qism to'plamlarni (subsets) sanash.",
          ru: "Наивная ветвящаяся рекурсия без мемоизации, перебор всех подмножеств.",
          en: "Unmemoized branching recursion, generating all `2ⁿ` subsets.",
        },
      },
    ],
  },
  casesSection: {
    heading: {
      uz: "4. Eng yaxshi, o'rtacha va eng yomon holatlar",
      ru: "4. Лучший, средний и худший случаи",
      en: "4. Best, Average & Worst Cases",
    },
    subtitle: {
      uz: "Bir xil algoritm kirish ma'lumotiga qarab turlicha ishlashi mumkin. Big-O odatda eng yomon holat kafolatini bildiradi.",
      ru: "Один и тот же алгоритм ведёт себя по-разному на разных данных. Big-O обычно фиксирует гарантию в худшем случае.",
      en: "The same algorithm can finish early or scan everything depending on the input. Big-O typically expresses the worst-case guarantee.",
    },
    rows: [
      {
        algorithm: {
          uz: "Chiziqli qidiruv (Linear Search)",
          ru: "Линейный поиск (Linear Search)",
          en: "Linear Search",
        },
        best: "O(1)",
        average: "O(n)",
        worst: "O(n)",
        explanation: {
          uz: "Eng yaxshi: maqsad 0-indeksda. O'rtacha: `n/2` tekshiruv (`O(n)`). Eng yomon: oxirida yoki umuman yo'q.",
          ru: "Лучший: цель на индексе 0. Средний: `n/2` шагов (`O(n)`). Худший: в конце или отсутствует.",
          en: "Best: target is at index 0. Average: ~`n/2` checks (`O(n)`). Worst: at the end or absent.",
        },
      },
      {
        algorithm: {
          uz: "Ikkilik qidiruv (Binary Search)",
          ru: "Бинарный поиск (Binary Search)",
          en: "Binary Search (sorted input)",
        },
        best: "O(1)",
        average: "O(log n)",
        worst: "O(log n)",
        explanation: {
          uz: "Eng yaxshi: maqsad birinchi `mid` da. O'rtacha va eng yomon holatda ham har qadamda yarmiga qisqaradi.",
          ru: "Лучший: цель сразу в `mid`. В среднем и худшем случаях диапазон делится пополам до конца.",
          en: "Best: target sits at initial `mid`. Average and worst still halve the range down to 1 item.",
        },
      },
      {
        algorithm: {
          uz: "Python `dict` / `set` qidiruvi",
          ru: "Поиск в Python `dict` / `set`",
          en: "Hash Map / Set Lookup",
        },
        best: "O(1)",
        average: "O(1)",
        worst: "O(n)",
        explanation: {
          uz: "Amalda deyarli har doim `O(1)`. Faqat juda kam uchraydigan to'qnashuvlarda (hash collision) `O(n)` ga tushadi.",
          ru: "На практике почти всегда `O(1)`, но при массовых коллизиях хешей теоретический худший случай — `O(n)`.",
          en: "O(1) on average; theoretical worst case is `O(n)` only under extreme hash collisions.",
        },
      },
    ],
  },
  timeVsSpace: {
    heading: {
      uz: "5. Vaqt murakkabligi vs Xotira murakkabligi",
      ru: "5. Временная vs пространственная сложность",
      en: "5. Time Complexity vs Space Complexity",
    },
    summary: {
      uz: "Vaqt murakkabligi amallar sonini sanaydi; qo'shimcha xotira (auxiliary space) esa algoritm ishlashi davomida yaratadigan qo'shimcha o'zgaruvchilar, massivlar va rekursiya stekini o'lchaydi (kirish ma'lumotining o'zidan tashqari).",
      ru: "Временная сложность считает шаги, а дополнительная память (auxiliary space) — новые переменные, структуры данных и стек вызовов рекурсии, созданные самим алгоритмом (поверх входных данных).",
      en: "Time complexity counts steps; auxiliary space complexity measures extra memory (variables, new lists/maps, or recursion call frames) allocated by the algorithm beyond the input itself.",
    },
    examples: [
      {
        title: {
          uz: "Joyida yig'indi (O(1) qo'shimcha xotira)",
          ru: "Сумма на месте (O(1) доп. памяти)",
          en: "In-place Sum (O(1) Auxiliary Space)",
        },
        time: "O(n)",
        space: "O(1)",
        code: `def sum_array(nums):
    total = 0
    for x in nums:
        total += x
    return total`,
        note: {
          uz: "`nums` da millionta son bo'lsa ham faqat bitta `total` o'zgaruvchisi yaratiladi.",
          ru: "Даже при миллионе чисел создаётся только одна переменная `total`.",
          en: "Only one `total` variable is allocated regardless of `len(nums)`.",
        },
      },
      {
        title: {
          uz: "Yangi ro'yxat + xotira almashinuvi (O(n) xotira)",
          ru: "Новый список / кеш (O(n) памяти)",
          en: "Building a Copy / Hash Map (O(n) Space)",
        },
        time: "O(n)",
        space: "O(n)",
        code: `def squares_and_seen(nums):
    out = []
    for x in nums:
        out.append(x * x)
    return out`,
        note: {
          uz: "`out` ro'yxati `n` ta element saqlagani uchun qo'shimcha xotira `O(n)`. Ko'pincha `O(n)` xotira evaziga vaqtni `O(n²)` dan `O(n)` ga tushiramiz (masalan, Two Sum).",
          ru: "Список `out` растёт пропорционально `n` — память `O(n)`. Часто мы жертвуем `O(n)` памяти ради ускорения с `O(n²)` до `O(n)` (как в Two Sum).",
          en: "The new list `out` stores `n` items (`O(n)` space). Many algorithms trade `O(n)` space to drop time from `O(n²)` to `O(n)` (like Two Sum).",
        },
      },
    ],
  },
  loopAnalysis: {
    heading: {
      uz: "6. Sikllar, shartlar va Python amallarini tahlil qilish",
      ru: "6. Анализ циклов, условий и операций Python",
      en: "6. Analyzing Loops, Conditionals & Python Operations",
    },
    subtitle: {
      uz: "Kodga qarab murakkablikni yodlamasdan mantiqan keltirib chiqarish usullari.",
      ru: "Как выводить сложность из структуры кода, а не заучивать ответы.",
      en: "How to derive complexity directly from code structure instead of guessing.",
    },
    patterns: [
      {
        title: {
          uz: "Ketma-ket sikllar qo'shiladi",
          ru: "Последовательные циклы складываются",
          en: "Sequential loops add up",
        },
        complexity: "O(n + m)",
        code: `for x in arr_a:      # n steps
    print(x)
for y in arr_b:      # m steps
    print(y)`,
        explanation: {
          uz: "Ikki alohida massiv bo'lsa `O(n + m)`. Agar bitta `n` o'lchamli massivda 2 ta alohida sikl bo'lsa: `O(n + n) = O(2n) = O(n)`.",
          ru: "Для двух разных массивов — `O(n + m)`. Для двух отдельных циклов по одному массиву длины `n`: `O(n + n) = O(n)`.",
          en: "Two different inputs give `O(n + m)`. Two separate loops over the same `n`-element input give `O(n + n) = O(n)`.",
        },
      },
      {
        title: {
          uz: "Uchburchakli ichki sikl ham O(n²)",
          ru: "Треугольный вложенный цикл — тоже O(n²)",
          en: "Triangular nested loops are still O(n²)",
        },
        complexity: "O(n²)",
        code: `for i in range(n):
    for j in range(i + 1, n):
        check(i, j)`,
        explanation: {
          uz: "Tekshiruvlar soni `(n-1) + (n-2) + ... + 1 = n(n-1)/2 = ½n² - ½n`. Doimiy `½` va kichik `-½n` tashlansa `O(n²)` qoladi!",
          ru: "Число итераций равно `n(n-1)/2 = ½n² - ½n`. Отбрасывая константу `½` и младший член, получаем `O(n²)`.",
          en: "Iterations sum to `n(n-1)/2 = ½n² - ½n`. Dropping the `½` constant and `-½n` term still leaves `O(n²)`!",
        },
      },
      {
        title: {
          uz: "Shartli tarmoqlanish (if / else)",
          ru: "Условное ветвление (if / else)",
          en: "Conditionals take the slower branch",
        },
        complexity: "O(n)",
        code: `if len(nums) == 0:
    return 0          # O(1)
return sum(nums)      # O(n)`,
        explanation: {
          uz: "`if` bajarilganda `O(1)`, `else` da esa `O(n)`. Big-O uchun eng og'ir tarmoq olinadi: `max(O(1), O(n)) = O(n)`.",
          ru: "Одна ветка `O(1)`, другая `O(n)`. Для Big-O берём более тяжёлую ветку: `max(O(1), O(n)) = O(n)`.",
          en: "Only one branch executes per call; worst-case Big-O takes `max(O(1), O(n)) = O(n)`.",
        },
      },
      {
        title: {
          uz: "Yashirin sikllar (Python metodlari)",
          ru: "Скрытые циклы в методах Python",
          en: "Watch for hidden loops inside Python built-ins",
        },
        complexity: "O(n²)",
        code: `while nums:
    nums.pop(0)  # shifts remaining items!`,
        explanation: {
          uz: "`pop(0)` bitta satr bo'lsa ham `O(n)` siljitish bajaradi! Uni `n` marta chaqirish jami `O(n²)` bo'ladi (`collections.deque.popleft()` esa `O(1)`).",
          ru: "`pop(0)` сдвигает весь оставшийся список за `O(n)`. Вызов внутри `while` даёт `O(n²)` (используйте `deque.popleft()` за `O(1)`).",
          en: "`list.pop(0)` shifts every remaining element in `O(n)`, so calling it in a loop takes `O(n²)` total! Use `collections.deque.popleft()` for `O(1)`.",
        },
      },
    ],
    pythonOpsTitle: {
      uz: "Ko'p ishlatiladigan Python amallarining murakkabligi",
      ru: "Сложность частых операций в Python",
      en: "Common Python Operations Cheat Sheet",
    },
    pythonOps: [
      {
        operation: "len(arr) / arr[i]",
        complexity: "O(1)",
        why: {
          uz: "Uzunlik oldindan saqlanadi; indeks xotira siljishidan olinadi.",
          ru: "Длина хранится в заголовке объекта; индекс — прямое смещение.",
          en: "Length is cached on the object; index reads directly by offset.",
        },
      },
      {
        operation: "arr.append(x) / arr.pop()",
        complexity: "O(1)*",
        why: {
          uz: "Oxiriga qo'shish/olish amortizatsiyalangan O(1).",
          ru: "Добавление и удаление с конца — амортизированное O(1).",
          en: "Amortized O(1) at the end of a dynamic Python `list`.",
        },
      },
      {
        operation: "arr.insert(0, x) / arr.pop(0)",
        complexity: "O(n)",
        why: {
          uz: "Ro'yxatdagi qolgan barcha elementlarni surish kerak.",
          ru: "Приходится сдвигать все остальные элементы списка.",
          en: "Requires shifting all `n` remaining elements in memory.",
        },
      },
      {
        operation: "x in arr (list)",
        complexity: "O(n)",
        why: {
          uz: "Ro'yxatda boshidan ketma-ket tekshiradi.",
          ru: "Линейный перебор элементов списка с начала.",
          en: "Scans list elements sequentially until found.",
        },
      },
      {
        operation: "x in s (set / dict)",
        complexity: "O(1) avg",
        why: {
          uz: "Xesh funksiyasi orqali joyini darhol topadi.",
          ru: "Мгновенный поиск по хешу ключа.",
          en: "Hash table lookup computes bucket directly.",
        },
      },
      {
        operation: "sorted(arr)",
        complexity: "O(n log n)",
        why: {
          uz: "Timsort taqqoslash asosidagi saralash algoritmi.",
          ru: "Встроенная сортировка Timsort на основе сравнений.",
          en: "Python's Timsort comparison-based sorting algorithm.",
        },
      },
    ],
  },
  exercises: [
    {
      id: "ex-double-loop",
      title: {
        uz: "1-mashq: Ketma-ket vs Ichki sikl",
        ru: "Упражнение 1: Последовательный vs Вложенный цикл",
        en: "Exercise 1: Sequential vs Nested Work",
      },
      code: `def count_pairs(nums):
    n = len(nums)
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] > 10:
                total += 1
    return total`,
      reasoningSteps: {
        uz: [
          "1-qadam: Eng ichki amal (`if ... total += 1`) doimiy `O(1)` vaqt oladi.",
          "2-qadam: `i` `0` dan `n-1` gacha yuradi, `j` esa `i+1` dan `n-1` gacha yuradi → jami `n(n-1)/2` marta.",
          "3-qadam: `½n² - ½n` ifodasidan doimiy `½` va `-½n` ni tashlaymiz → `O(n²)` (qo'shimcha xotira: faqat `total`, `O(1)`).",
        ],
        ru: [
          "Шаг 1: Тело внутреннего цикла (`if ... total += 1`) работает за `O(1)`.",
          "Шаг 2: `i` идёт `0..n-1`, `j` идёт `i+1..n-1` → всего `n(n-1)/2` итераций.",
          "Шаг 3: В `½n² - ½n` отбрасываем константу `½` и `-½n` → время `O(n²)`, доп. память `O(1)`.",
        ],
        en: [
          "Step 1: The inner body (`if ... total += 1`) performs `O(1)` constant work.",
          "Step 2: `i` runs `0..n-1` and `j` runs `i+1..n-1`, giving `n(n-1)/2` total iterations.",
          "Step 3: Simplify `½n² - ½n` by dropping `½` and `-½n` → Time `O(n²)`, Space `O(1)`.",
        ],
      },
      options: ["O(n)", "O(n log n)", "O(n²)"],
      correctTimeIndex: 2,
      spaceComplexity: "O(1)",
      explanation: {
        uz: "Garchi `j` `0` dan emas `i + 1` dan boshlansa ham, juftliklar soni `n(n-1)/2` bo'lib `n²` ga proporsional o'sadi.",
        ru: "Хотя `j` начинается с `i + 1`, число пар `n(n-1)/2` растёт квадратично — `O(n²)`.",
        en: "Even though `j` starts at `i + 1`, `n(n-1)/2` still grows quadratically as `O(n²)`.",
      },
    },
    {
      id: "ex-halving",
      title: {
        uz: "2-mashq: Ikki baravar qisqaruvchi sikl",
        ru: "Упражнение 2: Деление пополам на каждом шаге",
        en: "Exercise 2: Halving Input Size",
      },
      code: `def power_steps(n):
    ops = 0
    while n > 1:
        n //= 2
        ops += 1
    return ops`,
      reasoningSteps: {
        uz: [
          "1-qadam: Har bir aylanishda `n` 1 taga emas, 2 baravar kamayadi (`n -> n/2 -> n/4 -> ... -> 1`).",
          "2-qadam: `n` ni `1` ga tushirish uchun nechta `2` ga bo'lish kerak? `2^k = n` → `k = log₂(n)`.",
          "3-qadam: Qo'shimcha faqat `ops` o'zgaruvchisi saqlanadi → Vaqt `O(log n)`, Xotira `O(1)`.",
        ],
        ru: [
          "Шаг 1: На каждой итерации `n` уменьшается вдвое (`n -> n/2 -> n/4 -> ... -> 1`).",
          "Шаг 2: Сколько делений на 2 нужно до `1`? Решаем `2^k = n` → `k = log₂(n)`.",
          "Шаг 3: Используется только счётчик `ops` → Время `O(log n)`, Память `O(1)`.",
        ],
        en: [
          "Step 1: Every iteration halves `n` (`n -> n/2 -> n/4 -> ... -> 1`) instead of subtracting 1.",
          "Step 2: How many halvings reach `1`? Solve `2^k = n` → `k = log₂(n)`.",
          "Step 3: Only one `ops` counter is stored → Time `O(log n)`, Space `O(1)`.",
        ],
      },
      options: ["O(1)", "O(log n)", "O(n)"],
      correctTimeIndex: 1,
      spaceComplexity: "O(1)",
      explanation: {
        uz: "Har qadamda `n` ikkiga bo'lingani uchun sikl faqat `log₂(n)` marta aylanadi.",
        ru: "Из-за деления на 2 на каждом шаге цикл выполняется лишь `log₂(n)` раз.",
        en: "Halving `n` each iteration runs the loop only `log₂(n)` times → `O(log n)`.",
      },
    },
    {
      id: "ex-set-lookup",
      title: {
        uz: "3-mashq: Python `set` yordamida tezkor qidiruv",
        ru: "Упражнение 3: Быстрый поиск через `set` в Python",
        en: "Exercise 3: Hash Set Lookup vs List Scan",
      },
      code: `def count_common(a, b):
    lookup = set(b)       # len(b) = n
    matches = 0
    for x in a:           # len(a) = n
        if x in lookup:
            matches += 1
    return matches`,
      reasoningSteps: {
        uz: [
          "1-qadam: `set(b)` tuzish `n` ta elementni xesh-to'plamga joylaydi → `O(n)` vaqt va `O(n)` xotira.",
          "2-qadam: `for x in a` sikli `n` marta aylanadi. Har qadamda `x in lookup` (`set`) o'rtacha `O(1)`!",
          "3-qadam: Jami vaqt `O(n) + O(n) = O(n)` (`b` list bo'lganda `O(n²)` bo'lar edi!). Xotira: `O(n)`.",
        ],
        ru: [
          "Шаг 1: `set(b)` строит хеш-множество за `O(n)` времени и `O(n)` памяти.",
          "Шаг 2: Цикл `for x in a` делает `n` шагов, а `x in lookup` в `set` работает за `O(1)` в среднем.",
          "Шаг 3: Итого `O(n) + O(n) = O(n)` по времени (в отличие от `O(n²)` со списком) и `O(n)` по памяти.",
        ],
        en: [
          "Step 1: `set(b)` inserts `n` items in `O(n)` time and `O(n)` auxiliary space.",
          "Step 2: The `for x in a` loop runs `n` times, and `x in lookup` on a `set` is `O(1)` average.",
          "Step 3: Total time is `O(n) + O(n) = O(n)` (whereas keeping `b` as a `list` would be `O(n²)`!), space `O(n)`.",
        ],
      },
      options: ["O(n)", "O(n log n)", "O(n²)"],
      correctTimeIndex: 0,
      spaceComplexity: "O(n)",
      explanation: {
        uz: "`lookup` bu `set` bo'lgani uchun `x in lookup` O(1) ishlaydi; jami vaqt O(n), `lookup` uchun xotira O(n).",
        ru: "Так как `lookup` — это `set`, проверка `x in lookup` занимает O(1), итоговое время O(n) и память O(n).",
        en: "Because `lookup` is a `set`, each `x in lookup` is `O(1)`, giving `O(n)` total time and `O(n)` space.",
      },
    },
  ],
  quiz: [
    {
      id: "bigo-q1",
      prompt: {
        uz: "Funksiya `n` ta element ustida ketma-ket 3 ta alohida `for` sikli bajarib, `5` ta oddiy o'zgaruvchi ishlatsa, uning Big-O murakkabligi qanday?",
        ru: "Функция выполняет 3 отдельных последовательных цикла `for` по `n` элементов и заводит 5 простых переменных. Какова сложность?",
        en: "A function runs 3 separate sequential `for` loops over `n` items and creates 5 scalar variables. What is its Big-O time & space?",
      },
      options: [
        {
          uz: "Vaqt: `O(n)`, Xotira: `O(1)`",
          ru: "Время: `O(n)`, Память: `O(1)`",
          en: "Time: `O(n)`, Space: `O(1)`",
        },
        {
          uz: "Vaqt: `O(n³)`, Xotira: `O(1)`",
          ru: "Время: `O(n³)`, Память: `O(1)`",
          en: "Time: `O(n³)`, Space: `O(1)`",
        },
        {
          uz: "Vaqt: `O(3n)`, Xotira: `O(n)`",
          ru: "Время: `O(3n)`, Память: `O(n)`",
          en: "Time: `O(3n)`, Space: `O(n)`",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Ketma-ket sikllar qo'shiladi (`n + n + n = 3n`), doimiy `3` tashlanib `O(n)` bo'ladi. Ichma-ich bo'lmagani uchun `O(n³)` emas, va `5` ta o'zgaruvchi `O(1)` xotira.",
        ru: "Последовательные циклы складываются (`3n -> O(n)`), это не вложенные циклы (`n³`), а 5 скалярных переменных занимают `O(1)` памяти.",
        en: "Sequential loops add (`n + n + n = 3n -> O(n)`), unlike nested loops (`n³`), and 5 scalar variables take `O(1)` space.",
      },
    },
    {
      id: "bigo-q2",
      prompt: {
        uz: "`n = 1,000,000` ta saralangan sonda Binary Search va Linear Search eng yomon holatda taxminan nechta taqqoslash bajaradi?",
        ru: "Сколько примерно сравнений в худшем случае сделают бинарный поиск и линейный поиск среди `n = 1 000 000` отсортированных чисел?",
        en: "For `n = 1,000,000` sorted numbers, roughly how many comparisons do Binary Search vs Linear Search perform in the worst case?",
      },
      options: [
        {
          uz: "Ikkalasi ham ~500,000 ta",
          ru: "Оба по ~500 000",
          en: "Both around ~500,000",
        },
        {
          uz: "Binary Search ~20 ta, Linear Search 1,000,000 ta",
          ru: "Бинарный ~20, Линейный 1 000 000",
          en: "Binary Search ~20, Linear Search 1,000,000",
        },
        {
          uz: "Binary Search 1,000 ta, Linear Search 1,000,000 ta",
          ru: "Бинарный 1 000, Линейный 1 000 000",
          en: "Binary Search 1,000, Linear Search 1,000,000",
        },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`2²⁰ = 1,048,576`, shuning uchun har qadamda yarmiga qisqartiruvchi Binary Search atigi ~20 qadamda tugaydi; Linear Search esa 1,000,000 elementgacha tekshirishi mumkin.",
        ru: "`2²⁰ = 1 048 576`, поэтому деление пополам находит или исключает элемент за ~20 шагов против 1 000 000 при линейном проходе.",
        en: "Since `2²⁰ = 1,048,576`, halving the range takes only ~20 checks in Binary Search compared to 1,000,000 checks in Linear Search.",
      },
    },
    {
      id: "bigo-q3",
      prompt: {
        uz: "Nima uchun Python `list` da `while items: items.pop(0)` yozish sekin (`O(n²)`) ishlaydi?",
        ru: "Почему цикл `while items: items.pop(0)` на списке Python работает за `O(n²)`?",
        en: "Why does `while items: items.pop(0)` on a Python `list` run in `O(n²)` time?",
      },
      options: [
        {
          uz: "Chunki har bir `pop(0)` qolgan barcha elementlarni chapga surish uchun `O(n)` amal bajaradi.",
          ru: "Потому что каждый `pop(0)` сдвигает все оставшиеся элементы влево за `O(n)`.",
          en: "Because each `pop(0)` shifts all remaining elements left in `O(n)` time.",
        },
        {
          uz: "Chunki `while` sikli Python da doim `O(n²)` bo'ladi.",
          ru: "Потому что цикл `while` в Python всегда работает за `O(n²)`.",
          en: "Because `while` loops in Python are always `O(n²)`.",
        },
        {
          uz: "Chunki `pop(0)` ro'yxatni har safar saralaydi.",
          ru: "Потому что `pop(0)` каждый раз сортирует список.",
          en: "Because `pop(0)` re-sorts the list on every call.",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Massivning boshidan o'chirish qolgan elementlarni bir katak chapga ko'chirishni talab qiladi (`(n-1) + (n-2) + ... + 1 = O(n²)`). Navbat uchun `collections.deque` dan `popleft()` ishlating.",
        ru: "Удаление с индекса 0 сдвигает остальные элементы (`(n-1) + ... + 1 = O(n²)`). Для очередей используйте `collections.deque.popleft()`.",
        en: "Removing index 0 shifts every remaining item left (`(n-1) + ... + 1 = O(n²)`). Use `collections.deque.popleft()` for `O(1)` removals.",
      },
    },
    {
      id: "bigo-q4",
      prompt: {
        uz: "Quyidagi funksiyalardan qaysi biri `O(n)` qo'shimcha xotira ishlatadi?",
        ru: "Какая из этих операций использует `O(n)` дополнительной памяти?",
        en: "Which of these uses `O(n)` auxiliary space?",
      },
      options: [
        {
          uz: "Ro'yxatdagi eng katta sonni `best` o'zgaruvchisida topish",
          ru: "Поиск максимума с одной переменной `best`",
          en: "Finding the maximum value using a single `best` variable",
        },
        {
          uz: "Har bir sonni `seen` to'plamiga (`set`) saqlab borish",
          ru: "Сохранение каждого элемента в множество `seen = set()`",
          en: "Storing visited numbers in a `seen = set()` hash set",
        },
        {
          uz: "`nums[0]` va `nums[-1]` ni solishtirish",
          ru: "Сравнение `nums[0]` и `nums[-1]`",
          en: "Comparing `nums[0]` and `nums[-1]`",
        },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`seen` to'plami kirish `n` oshgani sari `n` tagacha element saqlaydi (`O(n)` xotira), `best` yoki ikkita indeks tekshiruvi esa `O(1)` xotira ishlatadi.",
        ru: "Множество `seen` растёт до `n` элементов вместе со входом (`O(n)`), тогда как `best` или индексы требуют `O(1)`.",
        en: "The `seen` set grows up to `n` elements alongside the input (`O(n)` space), whereas scalar variables use `O(1)`.",
      },
    },
  ],
};
