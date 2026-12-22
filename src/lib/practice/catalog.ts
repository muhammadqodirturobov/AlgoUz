import type { PracticeProblemSummary } from "./types";

/**
 * Lightweight problem catalog metadata for list, hub, dashboard, and navigation views.
 * Intentionally has zero imports from full problem statements or test cases so client
 * bundles stay small as the catalog scales to 150 problems.
 * Parity with PRACTICE_PROBLEMS is enforced by tests/practice.test.mjs.
 */
export const PRACTICE_CATALOG: PracticeProblemSummary[] = [
  {
    id: 1,
    slug: "sum-of-positives",
    difficulty: "easy",
    category: "arrays",
    title: {
      uz: "Musbat sonlar yig'indisi",
      ru: "Сумма положительных чисел",
      en: "Sum of Positive Numbers",
    },
    patternTag: "linear-scan",
  },
  {
    id: 2,
    slug: "count-vowels",
    difficulty: "easy",
    category: "strings",
    title: {
      uz: "Unli harflarni sanash",
      ru: "Подсчёт гласных букв",
      en: "Count Vowels",
    },
    patternTag: "set-lookup",
  },
  {
    id: 3,
    slug: "reverse-words-order",
    difficulty: "easy",
    category: "strings",
    title: {
      uz: "So'zlar tartibini teskari qilish",
      ru: "Обратный порядок слов",
      en: "Reverse Word Order",
    },
    patternTag: "token-split-join",
  },
  {
    id: 4,
    slug: "is-palindrome-clean",
    difficulty: "easy",
    category: "twoPointers",
    title: {
      uz: "Tozalangan palindrom",
      ru: "Корректный палиндром",
      en: "Valid Alphanumeric Palindrome",
    },
    patternTag: "opposite-pointers",
  },
  {
    id: 5,
    slug: "first-unique-char",
    difficulty: "easy",
    category: "hashing",
    title: {
      uz: "Birinchi takrorlanmas belgi",
      ru: "Первый уникальный символ",
      en: "First Unique Character Index",
    },
    patternTag: "frequency-map",
  },
  {
    id: 6,
    slug: "two-sum-indices",
    difficulty: "easy",
    category: "hashing",
    title: {
      uz: "Ikki son yig'indisi (Two Sum)",
      ru: "Сумма двух чисел (Two Sum)",
      en: "Two Sum Indices",
    },
    patternTag: "complement-map",
  },
  {
    id: 7,
    slug: "move-zeros-end",
    difficulty: "easy",
    category: "twoPointers",
    title: {
      uz: "Nollarni oxiriga surish",
      ru: "Переместить нули в конец",
      en: "Move Zeros to End",
    },
    patternTag: "read-write-pointers",
  },
  {
    id: 8,
    slug: "binary-search-index",
    difficulty: "easy",
    category: "binarySearch",
    title: {
      uz: "Ikkilik qidiruv (Binary Search)",
      ru: "Бинарный поиск индекса",
      en: "Binary Search Index",
    },
    patternTag: "binary-search-exact",
  },
  {
    id: 9,
    slug: "climbing-stairs-ways",
    difficulty: "easy",
    category: "dp",
    title: {
      uz: "Zinadan chiqish usullari",
      ru: "Подъём по лестнице",
      en: "Climbing Stairs Ways",
    },
    patternTag: "fibonacci-dp",
  },
  {
    id: 10,
    slug: "valid-brackets",
    difficulty: "medium",
    category: "stack",
    title: {
      uz: "To'g'ri qavslar ketma-ketligi",
      ru: "Корректная скобочная последовательность",
      en: "Valid Parentheses",
    },
    patternTag: "matching-stack",
  },
  {
    id: 11,
    slug: "max-subarray-kadane",
    difficulty: "medium",
    category: "dp",
    title: {
      uz: "Eng katta qism massiv yig'indisi",
      ru: "Максимальная сумма подмассива",
      en: "Maximum Subarray Sum",
    },
    patternTag: "kadane",
  },
  {
    id: 12,
    slug: "longest-unique-substring",
    difficulty: "medium",
    category: "slidingWindow",
    title: {
      uz: "Takrorlanmas belgili eng uzun qism satr",
      ru: "Самая длинная подстрока без повторов",
      en: "Longest Substring Without Repeating Characters",
    },
    patternTag: "variable-window",
  },
  {
    id: 13,
    slug: "merge-overlapping-intervals",
    difficulty: "medium",
    category: "arrays",
    title: {
      uz: "Kesishuvchi oraliqlarni birlashtirish",
      ru: "Слияние пересекающихся интервалов",
      en: "Merge Overlapping Intervals",
    },
    patternTag: "merge-intervals",
  },
  {
    id: 14,
    slug: "coin-change-min",
    difficulty: "medium",
    category: "dp",
    title: {
      uz: "Minimal tangalar soni",
      ru: "Минимальное число монет",
      en: "Minimum Coin Change",
    },
    patternTag: "unbounded-knapsack-dp",
  },
  {
    id: 15,
    slug: "lower-bound-insert",
    difficulty: "medium",
    category: "binarySearch",
    title: {
      uz: "Qo'yish o'rnini topish (Lower Bound)",
      ru: "Позиция вставки (Lower Bound)",
      en: "Search Insert Position",
    },
    patternTag: "binary-search-lower-bound",
  },
  {
    id: 16,
    slug: "subarray-sum-equals-k",
    difficulty: "hard",
    category: "hashing",
    title: {
      uz: "Yig'indisi K ga teng qism massivlar soni",
      ru: "Количество подмассивов с суммой K",
      en: "Subarray Sum Equals K",
    },
    patternTag: "prefix-sum-map",
  },
  {
    id: 17,
    slug: "reverse-linked-list",
    difficulty: "easy",
    category: "linkedList",
    title: {
      uz: "Bog'langan ro'yxatni teskari qilish",
      ru: "Разворот связного списка",
      en: "Reverse Linked List",
    },
    patternTag: "pointer-reversal",
  },
  {
    id: 18,
    slug: "equilibrium-district-index",
    difficulty: "easy",
    category: "arrays",
    title: {
      uz: "Muvozanat nuqtasi indeksi",
      ru: "Индекс точки равновесия",
      en: "Equilibrium District Index",
    },
    patternTag: "prefix-sum",
  },
  {
    id: 19,
    slug: "daily-temp-peaks",
    difficulty: "easy",
    category: "arrays",
    title: {
      uz: "Kunlik harorat cho'qqilari",
      ru: "Пики дневной температуры",
      en: "Daily Temperature Peaks",
    },
    patternTag: "neighbor-scan",
  },
  {
    id: 20,
    slug: "rotate-shelf-codes",
    difficulty: "easy",
    category: "arrays",
    title: {
      uz: "Javon kodlarini o'ngga aylantirish",
      ru: "Циклический сдвиг кодов вправо",
      en: "Rotate Shelf Codes",
    },
    patternTag: "modular-reversal",
  },
  {
    id: 21,
    slug: "missing-parcel-id",
    difficulty: "easy",
    category: "arrays",
    title: {
      uz: "Yo'qolgan posilka raqami",
      ru: "Пропавший номер посылки",
      en: "Missing Parcel ID",
    },
    patternTag: "gauss-sum-or-xor",
  },
  {
    id: 22,
    slug: "longest-upward-streak",
    difficulty: "easy",
    category: "arrays",
    title: {
      uz: "Eng uzun o'suvchi ketma-ketlik",
      ru: "Самая длинная возрастающая серия",
      en: "Longest Upward Streak",
    },
    patternTag: "running-streak",
  },
  {
    id: 23,
    slug: "product-except-station",
    difficulty: "medium",
    category: "arrays",
    title: {
      uz: "Boshqa barcha stansiyalar ko'paytmasi",
      ru: "Произведение всех элементов кроме текущего",
      en: "Product Except Station",
    },
    patternTag: "prefix-suffix-product",
  },
  {
    id: 24,
    slug: "spiral-matrix-scan",
    difficulty: "medium",
    category: "arrays",
    title: {
      uz: "Matritsani spiral bo'ylab o'qish",
      ru: "Спиральный обход матрицы",
      en: "Spiral Matrix Scan",
    },
    patternTag: "boundary-simulation",
  },
  {
    id: 25,
    slug: "min-jump-platforms",
    difficulty: "medium",
    category: "arrays",
    title: {
      uz: "Platformalar bo'ylab minimal sakrashlar",
      ru: "Минимальное число прыжков по платформам",
      en: "Minimum Jump Platforms",
    },
    patternTag: "greedy-reachability",
  },
  {
    id: 26,
    slug: "first-missing-ticket",
    difficulty: "hard",
    category: "arrays",
    title: {
      uz: "Eng kichik yetishmayotgan musbat chipta",
      ru: "Наименьший пропущенный положительный билет",
      en: "First Missing Positive Ticket",
    },
    patternTag: "cyclic-index-placement",
  },
  {
    id: 27,
    slug: "run-length-badge-encode",
    difficulty: "easy",
    category: "strings",
    title: {
      uz: "Ketma-ket belgilarni siqish",
      ru: "Сжатие серий символов (RLE)",
      en: "Run-Length Badge Encode",
    },
    patternTag: "run-length-encoding",
  },
  {
    id: 28,
    slug: "check-rotation-password",
    difficulty: "easy",
    category: "strings",
    title: {
      uz: "Siklik siljish tekshiruvi",
      ru: "Проверка циклического сдвига строк",
      en: "Check Rotation Token",
    },
    patternTag: "doubled-string-check",
  },
  {
    id: 29,
    slug: "longest-shared-prefix",
    difficulty: "easy",
    category: "strings",
    title: {
      uz: "Eng uzun umumiy prefiks",
      ru: "Самый длинный общий префикс",
      en: "Longest Shared Prefix",
    },
    patternTag: "vertical-prefix-scan",
  },
  {
    id: 30,
    slug: "decode-nested-repeat",
    difficulty: "medium",
    category: "strings",
    title: {
      uz: "Ichma-ich takrorlanishni ochish",
      ru: "Распаковка вложенных повторов",
      en: "Decode Nested Schedule",
    },
    patternTag: "nested-parser-stack",
  },
  {
    id: 31,
    slug: "format-message-lines",
    difficulty: "medium",
    category: "strings",
    title: {
      uz: "Matnni qator kengligiga moslash",
      ru: "Перенос слов по ширине строки",
      en: "Format Message Lines",
    },
    patternTag: "greedy-line-wrap",
  },
];

export const PRACTICE_PROBLEM_COUNT = PRACTICE_CATALOG.length;

export function getCatalogItemBySlug(
  slug: string
): PracticeProblemSummary | undefined {
  return PRACTICE_CATALOG.find((p) => p.slug === slug);
}
