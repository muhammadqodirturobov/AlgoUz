import type { PracticeProblem } from "../types";

export const ARRAYS_PROBLEMS: PracticeProblem[] = [
  {
    id: 1,
    slug: "sum-of-positives",
    difficulty: "easy",
    category: "arrays",
    functionName: "sum_positives",
    title: {
      uz: "Musbat sonlar yig'indisi",
      ru: "Сумма положительных чисел",
      en: "Sum of Positive Numbers",
    },
    statement: {
      uz: "Butun sonlardan iborat `nums` ro'yxati berilgan. Ro'yxatdagi faqat musbat (`> 0`) sonlarning yig'indisini qaytaring. Agar musbat sonlar bo'lmasa, `0` qaytaring.",
      ru: "Дан список целых чисел `nums`. Верните сумму только положительных (`> 0`) элементов списка. Если положительных чисел нет, верните `0`.",
      en: "Given a list of integers `nums`, return the sum of all strictly positive (`> 0`) elements. If no positive numbers exist, return `0`.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
      ru: "0 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
      en: "0 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
    },
    starterCode: `def sum_positives(nums):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[-3, 4, 0, 7, -1, 2]]",
        expectedJson: "13",
        displayInput: "nums = [-3, 4, 0, 7, -1, 2]",
        displayExpected: "13",
        explanation: {
          uz: "4 + 7 + 2 = 13.",
          ru: "4 + 7 + 2 = 13.",
          en: "4 + 7 + 2 = 13.",
        },
      },
      {
        id: "s2",
        argsJson: "[[-5, -2, 0]]",
        expectedJson: "0",
        displayInput: "nums = [-5, -2, 0]",
        displayExpected: "0",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[]]",
        expectedJson: "0",
        displayInput: "nums = []",
        displayExpected: "0",
      },
      {
        id: "h2",
        argsJson: "[[10, 20, 30]]",
        expectedJson: "60",
        displayInput: "nums = [10, 20, 30]",
        displayExpected: "60",
      },
      {
        id: "h3",
        argsJson: "[[100000, 100000, -100000, 0, 1]]",
        expectedJson: "200001",
        displayInput: "nums = [100000, 100000, -100000, 0, 1]",
        displayExpected: "200001",
      },
      {
        id: "h4",
        argsJson: "[[7]]",
        expectedJson: "7",
        displayInput: "nums = [7]",
        displayExpected: "7",
      },
      {
        id: "h5",
        argsJson: "[[-7]]",
        expectedJson: "0",
        displayInput: "nums = [-7]",
        displayExpected: "0",
      },
    ],
  },
  {
    id: 13,
    slug: "merge-overlapping-intervals",
    difficulty: "medium",
    category: "arrays",
    functionName: "merge_intervals",
    title: {
      uz: "Kesishuvchi oraliqlarni birlashtirish",
      ru: "Слияние пересекающихся интервалов",
      en: "Merge Overlapping Intervals",
    },
    statement: {
      uz: "`[start, end]` ko'rinishidagi oraliqlar ro'yxati `intervals` berilgan. Barcha kesishuvchi oraliqlarni birlashtiring va saralangan holda qaytaring.",
      ru: "Дан список интервалов `intervals` вида `[start, end]`. Объедините все пересекающиеся интервалы и верните отсортированный список.",
      en: "Given a list of `intervals` `[start, end]`, merge all overlapping intervals and return the sorted list of non-overlapping intervals.",
    },
    constraints: {
      uz: "0 <= len(intervals) <= 10^3",
      ru: "0 <= len(intervals) <= 10^3",
      en: "0 <= len(intervals) <= 10^3",
    },
    starterCode: `def merge_intervals(intervals):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[[1, 3], [2, 6], [8, 10], [15, 18]]]",
        expectedJson: "[[1, 6], [8, 10], [15, 18]]",
        displayInput: "intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]",
        displayExpected: "[[1, 6], [8, 10], [15, 18]]",
      },
      {
        id: "s2",
        argsJson: "[[[1, 4], [4, 5]]]",
        expectedJson: "[[1, 5]]",
        displayInput: "intervals = [[1, 4], [4, 5]]",
        displayExpected: "[[1, 5]]",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[]]",
        expectedJson: "[]",
        displayInput: "intervals = []",
        displayExpected: "[]",
      },
      {
        id: "h2",
        argsJson: "[[[5, 7], [1, 3], [2, 6]]]",
        expectedJson: "[[1, 7]]",
        displayInput: "intervals = [[5, 7], [1, 3], [2, 6]]",
        displayExpected: "[[1, 7]]",
      },
      {
        id: "h3",
        argsJson: "[[[1, 10], [2, 5], [3, 7]]]",
        expectedJson: "[[1, 10]]",
        displayInput: "intervals = [[1, 10], [2, 5], [3, 7]]",
        displayExpected: "[[1, 10]]",
      },
      {
        id: "h4",
        argsJson: "[[[1, 5]]]",
        expectedJson: "[[1, 5]]",
        displayInput: "intervals = [[1, 5]]",
        displayExpected: "[[1, 5]]",
      },
      {
        id: "h5",
        argsJson: "[[[1, 3], [1, 3]]]",
        expectedJson: "[[1, 3]]",
        displayInput: "intervals = [[1, 3], [1, 3]]",
        displayExpected: "[[1, 3]]",
      },
    ],
  },
  {
    id: 18,
    slug: "equilibrium-district-index",
    difficulty: "easy",
    category: "arrays",
    functionName: "find_equilibrium_index",
    title: {
      uz: "Muvozanat nuqtasi indeksi",
      ru: "Индекс точки равновесия",
      en: "Equilibrium District Index",
    },
    statement: {
      uz: "Toshkentning bir ko'chasidagi tumanlarning elektr yuklamalari `loads` ro'yxati ko'rinishida berilgan. Chap tomonidagi barcha yuklamalar yig'indisi o'ng tomonidagi barcha yuklamalar yig'indisiga teng bo'lgan eng kichik indeksni qaytaring. Bunday indeks bo'lmasa `-1` qaytaring. Elementning chap yoki o'ng tarafi bo'sh bo'lsa, o'sha taraf yig'indisi `0` deb olinadi.",
      ru: "Дан список `loads` с электрической нагрузкой кварталов вдоль улицы. Верните наименьший индекс, для которого сумма элементов слева равна сумме элементов справа. Если такого индекса нет, верните `-1`. Пустая сторона считается имеющей сумму `0`.",
      en: "Given a list `loads` representing power demand across consecutive districts, return the smallest index whose left-side sum equals its right-side sum, or `-1` if none exists. An empty side has sum `0`.",
    },
    constraints: {
      uz: "0 <= len(loads) <= 10^4, -10^5 <= loads[i] <= 10^5",
      ru: "0 <= len(loads) <= 10^4, -10^5 <= loads[i] <= 10^5",
      en: "0 <= len(loads) <= 10^4, -10^5 <= loads[i] <= 10^5",
    },
    starterCode: `def find_equilibrium_index(loads):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "prefix-sum",
      inspiredConcepts: ["algomaster:prefix-sum", "leetcode:pivot-index"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[3, 1, 4, 2, 2]]",
        expectedJson: "2",
        displayInput: "loads = [3, 1, 4, 2, 2]",
        displayExpected: "2",
        explanation: {
          uz: "2-indeksdan chapda 3 + 1 = 4, o'ngda 2 + 2 = 4.",
          ru: "Слева от индекса 2 сумма 3 + 1 = 4, справа 2 + 2 = 4.",
          en: "At index 2, left sum is 3 + 1 = 4 and right sum is 2 + 2 = 4.",
        },
      },
      {
        id: "s2",
        argsJson: "[[5, -2, 2]]",
        expectedJson: "0",
        displayInput: "loads = [5, -2, 2]",
        displayExpected: "0",
        explanation: {
          uz: "0-indeksda chap = 0, o'ng = -2 + 2 = 0.",
          ru: "На индексе 0 слева 0, справа -2 + 2 = 0.",
          en: "At index 0, left sum is 0 and right sum is -2 + 2 = 0.",
        },
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "-1", displayInput: "loads = []", displayExpected: "-1" },
      { id: "h2", argsJson: "[[9]]", expectedJson: "0", displayInput: "loads = [9]", displayExpected: "0" },
      { id: "h3", argsJson: "[[0, 0, 0]]", expectedJson: "0", displayInput: "loads = [0, 0, 0]", displayExpected: "0" },
      { id: "h4", argsJson: "[[1, -1, 7]]", expectedJson: "2", displayInput: "loads = [1, -1, 7]", displayExpected: "2" },
      { id: "h5", argsJson: "[[1, 2, 3, 4]]", expectedJson: "-1", displayInput: "loads = [1, 2, 3, 4]", displayExpected: "-1" },
      { id: "h6", argsJson: "[[-1, -1, -1, -1, -1, 0]]", expectedJson: "2", displayInput: "loads = [-1, -1, -1, -1, -1, 0]", displayExpected: "2" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2001 }, (_, i) => (i === 1000 ? 99 : 1))]),
        expectedJson: "1000",
        displayInput: "loads = [1]*1000 + [99] + [1]*1000",
        displayExpected: "1000",
      },
    ],
  },
  {
    id: 19,
    slug: "daily-temp-peaks",
    difficulty: "easy",
    category: "arrays",
    functionName: "count_strict_peaks",
    title: {
      uz: "Kunlik harorat cho'qqilari",
      ru: "Пики дневной температуры",
      en: "Daily Temperature Peaks",
    },
    statement: {
      uz: "Sensorlardan olingan kunlik haroratlar ro'yxati `temps` berilgan. Ikkala qo'shnisidan ham qat'iy katta bo'lgan (`temps[i] > temps[i-1]` va `temps[i] > temps[i+1]`) ichki kunlar sonini qaytaring. Birinchi va oxirgi kunlar hisoblanmaydi.",
      ru: "Дан список дневных температур `temps`. Посчитайте количество внутренних дней, температура в которые строго выше обоих соседних дней (`temps[i] > temps[i-1]` и `temps[i] > temps[i+1]`). Крайние элементы не учитываются.",
      en: "Given daily sensor readings `temps`, count how many interior positions are strictly greater than both immediate neighbors (`temps[i] > temps[i - 1]` and `temps[i] > temps[i + 1]`). Endpoints cannot be peaks.",
    },
    constraints: {
      uz: "0 <= len(temps) <= 10^4, -10^4 <= temps[i] <= 10^4",
      ru: "0 <= len(temps) <= 10^4, -10^4 <= temps[i] <= 10^4",
      en: "0 <= len(temps) <= 10^4, -10^4 <= temps[i] <= 10^4",
    },
    starterCode: `def count_strict_peaks(temps):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "neighbor-scan",
      inspiredConcepts: ["robocontest:beginner-array-scan", "codeforces:implementation-800"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[12, 18, 15, 22, 19, 19, 25]]",
        expectedJson: "2",
        displayInput: "temps = [12, 18, 15, 22, 19, 19, 25]",
        displayExpected: "2",
        explanation: {
          uz: "18 (indeks 1) va 22 (indeks 3) ikkala qo'shnisidan ham katta.",
          ru: "Элементы 18 (индекс 1) и 22 (индекс 3) строго больше обоих соседей.",
          en: "18 (index 1) and 22 (index 3) are strictly higher than both neighbors.",
        },
      },
      {
        id: "s2",
        argsJson: "[[10, 20, 20, 10]]",
        expectedJson: "0",
        displayInput: "temps = [10, 20, 20, 10]",
        displayExpected: "0",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "temps = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[5]]", expectedJson: "0", displayInput: "temps = [5]", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 9]]", expectedJson: "0", displayInput: "temps = [1, 9]", displayExpected: "0" },
      { id: "h4", argsJson: "[[-10, -2, -8, -1, -5]]", expectedJson: "2", displayInput: "temps = [-10, -2, -8, -1, -5]", displayExpected: "2" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "0", displayInput: "temps = [1, 2, 3, 4, 5]", displayExpected: "0" },
      { id: "h6", argsJson: "[[5, 1, 5, 1, 5, 1, 5]]", expectedJson: "2", displayInput: "temps = [5, 1, 5, 1, 5, 1, 5]", displayExpected: "2" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1001 }, (_, i) => (i % 2 === 1 ? 10 : 0))]),
        expectedJson: "500",
        displayInput: "temps = alternating [0, 10, 0, ...] (len 1001)",
        displayExpected: "500",
      },
    ],
  },
  {
    id: 20,
    slug: "rotate-shelf-codes",
    difficulty: "easy",
    category: "arrays",
    functionName: "rotate_right",
    title: {
      uz: "Javon kodlarini o'ngga aylantirish",
      ru: "Циклический сдвиг кодов вправо",
      en: "Rotate Shelf Codes",
    },
    statement: {
      uz: "Ombor javonidagi mahsulot kodlari `codes` ro'yxati va nomanfiy `k` soni berilgan. Ro'yxat elementlarini `k` marta o'ngga siklik siljitib, hosil bo'lgan ro'yxatni qaytaring (`k` ro'yxat uzunligidan katta bo'lishi mumkin).",
      ru: "Дан список кодов товаров на полке `codes` и неотрицательное целое число `k`. Циклически сдвиньте элементы вправо на `k` позиций и верните результат (`k` может превышать длину списка).",
      en: "Given a list of warehouse shelf codes `codes` and a non-negative integer `k`, cyclically rotate the elements right by `k` positions and return the resulting list (`k` may exceed `len(codes)`).",
    },
    constraints: {
      uz: "0 <= len(codes) <= 10^4, 0 <= k <= 10^9",
      ru: "0 <= len(codes) <= 10^4, 0 <= k <= 10^9",
      en: "0 <= len(codes) <= 10^4, 0 <= k <= 10^9",
    },
    starterCode: `def rotate_right(codes, k):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "modular-reversal",
      inspiredConcepts: ["algomaster:array-reversal", "usaco:simulation"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[10, 20, 30, 40, 50], 2]",
        expectedJson: "[40, 50, 10, 20, 30]",
        displayInput: "codes = [10, 20, 30, 40, 50], k = 2",
        displayExpected: "[40, 50, 10, 20, 30]",
      },
      {
        id: "s2",
        argsJson: "[[1, 2, 3], 4]",
        expectedJson: "[3, 1, 2]",
        displayInput: "codes = [1, 2, 3], k = 4",
        displayExpected: "[3, 1, 2]",
        explanation: {
          uz: "4 % 3 = 1, shuning uchun 1 qadam o'ngga siljitish yetarli.",
          ru: "4 % 3 = 1, поэтому достаточно сдвинуть на 1 шаг вправо.",
          en: "4 % 3 = 1, equivalent to rotating right by 1 position.",
        },
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 7]", expectedJson: "[]", displayInput: "codes = [], k = 7", displayExpected: "[]" },
      { id: "h2", argsJson: "[[99], 1000000]", expectedJson: "[99]", displayInput: "codes = [99], k = 1000000", displayExpected: "[99]" },
      { id: "h3", argsJson: "[[1, 2, 3, 4], 0]", expectedJson: "[1, 2, 3, 4]", displayInput: "codes = [1, 2, 3, 4], k = 0", displayExpected: "[1, 2, 3, 4]" },
      { id: "h4", argsJson: "[[1, 2, 3, 4], 4]", expectedJson: "[1, 2, 3, 4]", displayInput: "codes = [1, 2, 3, 4], k = 4", displayExpected: "[1, 2, 3, 4]" },
      { id: "h5", argsJson: "[[-5, 0, 5, 0], 3]", expectedJson: "[0, 5, 0, -5]", displayInput: "codes = [-5, 0, 5, 0], k = 3", displayExpected: "[0, 5, 0, -5]" },
      { id: "h6", argsJson: "[[7, 8, 9, 10, 11], 1000000000]", expectedJson: "[7, 8, 9, 10, 11]", displayInput: "codes = [7, 8, 9, 10, 11], k = 10^9", displayExpected: "[7, 8, 9, 10, 11]" },
      { id: "h7", argsJson: "[[1, 2], 1]", expectedJson: "[2, 1]", displayInput: "codes = [1, 2], k = 1", displayExpected: "[2, 1]" },
    ],
  },
  {
    id: 21,
    slug: "missing-parcel-id",
    difficulty: "easy",
    category: "arrays",
    functionName: "find_missing_parcel",
    title: {
      uz: "Yo'qolgan posilka raqami",
      ru: "Пропавший номер посылки",
      en: "Missing Parcel ID",
    },
    statement: {
      uz: "`0` dan `n` gacha bo'lgan `n + 1` ta posilkadan bittasi skanerdan o'tmay qolgan. Qolgan `n` ta takrorlanmas raqam `ids` ro'yxatida ixtiyoriy tartibda berilgan. Yetishmayotgan posilka raqamini `O(n)` vaqtda va `O(1)` qo'shimcha xotirada toping.",
      ru: "Из `n + 1` посылок с номерами от `0` до `n` одна не была отсканирована. Оставшиеся `n` различных номеров даны в списке `ids` в произвольном порядке. Найдите пропущенный номер за `O(n)` времени и `O(1)` дополнительной памяти.",
      en: "Out of `n + 1` parcels numbered `0..n`, exactly one failed to scan. Given the remaining `n` distinct integers in `ids` in arbitrary order, return the missing parcel ID in `O(n)` time and `O(1)` extra space.",
    },
    constraints: {
      uz: "1 <= len(ids) <= 10^4, 0 <= ids[i] <= len(ids)",
      ru: "1 <= len(ids) <= 10^4, 0 <= ids[i] <= len(ids)",
      en: "1 <= len(ids) <= 10^4, 0 <= ids[i] <= len(ids)",
    },
    starterCode: `def find_missing_parcel(ids):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "gauss-sum-or-xor",
      inspiredConcepts: ["cses:missing-number", "leetcode:missing-number"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[3, 0, 1]]",
        expectedJson: "2",
        displayInput: "ids = [3, 0, 1]",
        displayExpected: "2",
      },
      {
        id: "s2",
        argsJson: "[[1, 2, 3, 4]]",
        expectedJson: "0",
        displayInput: "ids = [1, 2, 3, 4]",
        displayExpected: "0",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[0]]", expectedJson: "1", displayInput: "ids = [0]", displayExpected: "1" },
      { id: "h2", argsJson: "[[1]]", expectedJson: "0", displayInput: "ids = [1]", displayExpected: "0" },
      { id: "h3", argsJson: "[[0, 1, 2, 3, 4]]", expectedJson: "5", displayInput: "ids = [0, 1, 2, 3, 4]", displayExpected: "5" },
      { id: "h4", argsJson: "[[9, 6, 4, 2, 3, 5, 7, 0, 1]]", expectedJson: "8", displayInput: "ids = [9, 6, 4, 2, 3, 5, 7, 0, 1]", displayExpected: "8" },
      { id: "h5", argsJson: "[[2, 0]]", expectedJson: "1", displayInput: "ids = [2, 0]", displayExpected: "1" },
      { id: "h6", argsJson: "[[4, 3, 2, 1]]", expectedJson: "0", displayInput: "ids = [4, 3, 2, 1]", displayExpected: "0" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => (i < 1337 ? i : i + 1))]),
        expectedJson: "1337",
        displayInput: "ids = [0..2000] excluding 1337",
        displayExpected: "1337",
      },
    ],
  },
  {
    id: 22,
    slug: "longest-upward-streak",
    difficulty: "easy",
    category: "arrays",
    functionName: "longest_upward_streak",
    title: {
      uz: "Eng uzun o'suvchi ketma-ketlik",
      ru: "Самая длинная возрастающая серия",
      en: "Longest Upward Streak",
    },
    statement: {
      uz: "Ob-havo jurnalidagi kunlik haroratlar `temps` ro'yxati berilgan. Har bir keyingi qiymat oldingisidan qat'iy katta bo'lgan (`temps[i] > temps[i-1]`) eng uzun uzluksiz oraliq uzunligini qaytaring.",
      ru: "Дан журнал температур `temps`. Найдите длину самого длинного непрерывного отрезка, в котором каждое следующее значение строго больше предыдущего (`temps[i] > temps[i-1]`).",
      en: "Given a weather log `temps`, return the length of the longest contiguous subarray that is strictly increasing (`temps[i] > temps[i - 1]`).",
    },
    constraints: {
      uz: "0 <= len(temps) <= 10^4, -10^5 <= temps[i] <= 10^5",
      ru: "0 <= len(temps) <= 10^4, -10^5 <= temps[i] <= 10^5",
      en: "0 <= len(temps) <= 10^4, -10^5 <= temps[i] <= 10^5",
    },
    starterCode: `def longest_upward_streak(temps):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "running-streak",
      inspiredConcepts: ["codeforces:array-streak-800", "usaco:bronze-scan"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[3, 5, 7, 4, 6, 8, 10, 9]]",
        expectedJson: "4",
        displayInput: "temps = [3, 5, 7, 4, 6, 8, 10, 9]",
        displayExpected: "4",
        explanation: {
          uz: "[4, 6, 8, 10] qism massivi uzunligi 4 ga teng.",
          ru: "Подмассив [4, 6, 8, 10] имеет длину 4.",
          en: "The longest strictly increasing run is [4, 6, 8, 10] of length 4.",
        },
      },
      {
        id: "s2",
        argsJson: "[[5, 5, 5, 5]]",
        expectedJson: "1",
        displayInput: "temps = [5, 5, 5, 5]",
        displayExpected: "1",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "temps = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[42]]", expectedJson: "1", displayInput: "temps = [42]", displayExpected: "1" },
      { id: "h3", argsJson: "[[9, 7, 5, 3, 1]]", expectedJson: "1", displayInput: "temps = [9, 7, 5, 3, 1]", displayExpected: "1" },
      { id: "h4", argsJson: "[[1, 2, 1, 2, 3, 4, 5]]", expectedJson: "5", displayInput: "temps = [1, 2, 1, 2, 3, 4, 5]", displayExpected: "5" },
      { id: "h5", argsJson: "[[-10, -5, -5, -2, 0, 3]]", expectedJson: "4", displayInput: "temps = [-10, -5, -5, -2, 0, 3]", displayExpected: "4" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "5", displayInput: "temps = [1, 2, 3, 4, 5]", displayExpected: "5" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i % 25)]),
        expectedJson: "25",
        displayInput: "temps = sawtooth period 25 (len 2000)",
        displayExpected: "25",
      },
    ],
  },
  {
    id: 23,
    slug: "product-except-station",
    difficulty: "medium",
    category: "arrays",
    functionName: "product_except_self",
    title: {
      uz: "Boshqa barcha stansiyalar ko'paytmasi",
      ru: "Произведение всех элементов кроме текущего",
      en: "Product Except Station",
    },
    statement: {
      uz: "Metro stansiyalarining signal koeffitsientlari `factors` ro'yxati berilgan. Har bir `i` indeks uchun `factors[i]` dan tashqari barcha qolgan elementlar ko'paytmasiga teng bo'lgan ro'yxatni bo'lish amalini ishlatmasdan `O(n)` vaqtda qaytaring.",
      ru: "Дан список коэффициентов `factors` для станций метро. Верните список, где на позиции `i` стоит произведение всех элементов списка кроме `factors[i]`, не используя деление, за время `O(n)`.",
      en: "Given signal multipliers `factors` for each station, return a list where position `i` holds the product of all elements except `factors[i]`, solved in `O(n)` time without using division.",
    },
    constraints: {
      uz: "2 <= len(factors) <= 2000, -10 <= factors[i] <= 10",
      ru: "2 <= len(factors) <= 2000, -10 <= factors[i] <= 10",
      en: "2 <= len(factors) <= 2000, -10 <= factors[i] <= 10",
    },
    starterCode: `def product_except_self(factors):
    # Write your solution here without division
    pass
`,
    editorialMeta: {
      patternTag: "prefix-suffix-product",
      inspiredConcepts: ["algomaster:prefix-sum", "leetcode:product-except-self"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[2, 3, 4, 5]]",
        expectedJson: "[60, 40, 30, 24]",
        displayInput: "factors = [2, 3, 4, 5]",
        displayExpected: "[60, 40, 30, 24]",
      },
      {
        id: "s2",
        argsJson: "[[-2, 0, 3, -1]]",
        expectedJson: "[0, 6, 0, 0]",
        displayInput: "factors = [-2, 0, 3, -1]",
        displayExpected: "[0, 6, 0, 0]",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[0, 0, 4]]", expectedJson: "[0, 0, 0]", displayInput: "factors = [0, 0, 4]", displayExpected: "[0, 0, 0]" },
      { id: "h2", argsJson: "[[7, -3]]", expectedJson: "[-3, 7]", displayInput: "factors = [7, -3]", displayExpected: "[-3, 7]" },
      { id: "h3", argsJson: "[[-1, -1, -1, -1]]", expectedJson: "[-1, -1, -1, -1]", displayInput: "factors = [-1, -1, -1, -1]", displayExpected: "[-1, -1, -1, -1]" },
      { id: "h4", argsJson: "[[1, 1, 1, 1]]", expectedJson: "[1, 1, 1, 1]", displayInput: "factors = [1, 1, 1, 1]", displayExpected: "[1, 1, 1, 1]" },
      { id: "h5", argsJson: "[[0, 2, 3, 4]]", expectedJson: "[24, 0, 0, 0]", displayInput: "factors = [0, 2, 3, 4]", displayExpected: "[24, 0, 0, 0]" },
      { id: "h6", argsJson: "[[2, -2, 3, -3]]", expectedJson: "[18, -18, 12, -12]", displayInput: "factors = [2, -2, 3, -3]", displayExpected: "[18, -18, 12, -12]" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => (i === 500 ? 0 : 1))]),
        expectedJson: JSON.stringify(Array.from({ length: 1000 }, (_, i) => (i === 500 ? 1 : 0))),
        displayInput: "factors = [1]*500 + [0] + [1]*499",
        displayExpected: "[0]*500 + [1] + [0]*499",
      },
    ],
  },
  {
    id: 24,
    slug: "spiral-matrix-scan",
    difficulty: "medium",
    category: "arrays",
    functionName: "spiral_scan",
    title: {
      uz: "Matritsani spiral bo'ylab o'qish",
      ru: "Спиральный обход матрицы",
      en: "Spiral Matrix Scan",
    },
    statement: {
      uz: "Ferma maydonidagi datchik qiymatlari `R x C` o'lchamdagi `grid` matritsasida berilgan. Barcha qiymatlarni chap-yuqori burchakdan boshlab, soat strelkasi bo'ylab tashqi qatlamdan ichkariga qarab spiral tartibda ro'yxat sifatida qaytaring.",
      ru: "Дана матрица `grid` размером `R x C` с показаниями датчиков поля. Верните список всех элементов, обойдя матрицу по спирали по часовой стрелке начиная с верхнего левого угла.",
      en: "Given an `R x C` matrix `grid` of field sensor readings, return all values in clockwise spiral order starting from the top-left corner.",
    },
    constraints: {
      uz: "0 <= R, C <= 100",
      ru: "0 <= R, C <= 100",
      en: "0 <= R, C <= 100",
    },
    starterCode: `def spiral_scan(grid):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "boundary-simulation",
      inspiredConcepts: ["leetcode:spiral-matrix", "kattis:matrix-traversal"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[[1, 2, 3], [4, 5, 6], [7, 8, 9]]]",
        expectedJson: "[1, 2, 3, 6, 9, 8, 7, 4, 5]",
        displayInput: "grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]",
        displayExpected: "[1, 2, 3, 6, 9, 8, 7, 4, 5]",
      },
      {
        id: "s2",
        argsJson: "[[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]]",
        expectedJson: "[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
        displayInput: "grid = [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]",
        displayExpected: "[1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "grid = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[[]]]", expectedJson: "[]", displayInput: "grid = [[]]", displayExpected: "[]" },
      { id: "h3", argsJson: "[[[7]]]", expectedJson: "[7]", displayInput: "grid = [[7]]", displayExpected: "[7]" },
      { id: "h4", argsJson: "[[[1, 2, 3, 4]]]", expectedJson: "[1, 2, 3, 4]", displayInput: "grid = [[1, 2, 3, 4]]", displayExpected: "[1, 2, 3, 4]" },
      { id: "h5", argsJson: "[[[1], [2], [3], [4]]]", expectedJson: "[1, 2, 3, 4]", displayInput: "grid = [[1], [2], [3], [4]]", displayExpected: "[1, 2, 3, 4]" },
      { id: "h6", argsJson: "[[[1, 2], [3, 4]]]", expectedJson: "[1, 2, 4, 3]", displayInput: "grid = [[1, 2], [3, 4]]", displayExpected: "[1, 2, 4, 3]" },
      {
        id: "h7",
        argsJson: "[[[-1, -2, -3], [-4, -5, -6], [-7, -8, -9], [-10, -11, -12]]]",
        expectedJson: "[-1, -2, -3, -6, -9, -12, -11, -10, -7, -4, -5, -8]",
        displayInput: "grid = 4x3 negative matrix",
        displayExpected: "[-1, -2, -3, -6, -9, -12, -11, -10, -7, -4, -5, -8]",
      },
    ],
  },
  {
    id: 25,
    slug: "min-jump-platforms",
    difficulty: "medium",
    category: "arrays",
    functionName: "min_jumps",
    title: {
      uz: "Platformalar bo'ylab minimal sakrashlar",
      ru: "Минимальное число прыжков по платформам",
      en: "Minimum Jump Platforms",
    },
    statement: {
      uz: "Nomanfiy butun sonlardan iborat `steps` ro'yxati berilgan. `0`-indeksdan boshlaysiz; `steps[i]` qiymati `i`-platformadan oldinga ko'pi bilan nechta platforma sakrash mumkinligini bildiradi. Oxirgi (`n - 1`) platformaga yetishish uchun eng kam sakrashlar sonini qaytaring. Yetishib bo'lmasa `-1` qaytaring.",
      ru: "Дан список неотрицательных целых чисел `steps`. Вы стартуете с индекса `0`, и с позиции `i` можно прыгнуть вперёд максимум на `steps[i]` позиций. Верните минимальное число прыжков до последнего индекса (`n - 1`), либо `-1`, если он недостижим.",
      en: "Given a list of non-negative integers `steps`, you start at index `0` and may jump forward at most `steps[i]` positions from index `i`. Return the minimum number of jumps to reach index `n - 1`, or `-1` if unreachable.",
    },
    constraints: {
      uz: "1 <= len(steps) <= 10^4, 0 <= steps[i] <= 10^4",
      ru: "1 <= len(steps) <= 10^4, 0 <= steps[i] <= 10^4",
      en: "1 <= len(steps) <= 10^4, 0 <= steps[i] <= 10^4",
    },
    starterCode: `def min_jumps(steps):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "greedy-reachability",
      inspiredConcepts: ["algomaster:greedy-jumps", "leetcode:jump-game-ii"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[2, 3, 1, 1, 4]]",
        expectedJson: "2",
        displayInput: "steps = [2, 3, 1, 1, 4]",
        displayExpected: "2",
        explanation: {
          uz: "0 -> 1 (sakrash 1), 1 -> 4 (sakrash 2).",
          ru: "0 -> 1 (прыжок 1), 1 -> 4 (прыжок 2).",
          en: "Jump 0 -> 1 -> 4 in 2 jumps.",
        },
      },
      {
        id: "s2",
        argsJson: "[[3, 2, 1, 0, 4]]",
        expectedJson: "-1",
        displayInput: "steps = [3, 2, 1, 0, 4]",
        displayExpected: "-1",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[0]]", expectedJson: "0", displayInput: "steps = [0]", displayExpected: "0" },
      { id: "h2", argsJson: "[[0, 2, 3]]", expectedJson: "-1", displayInput: "steps = [0, 2, 3]", displayExpected: "-1" },
      { id: "h3", argsJson: "[[1, 1, 1, 1]]", expectedJson: "3", displayInput: "steps = [1, 1, 1, 1]", displayExpected: "3" },
      { id: "h4", argsJson: "[[10, 1, 1, 1]]", expectedJson: "1", displayInput: "steps = [10, 1, 1, 1]", displayExpected: "1" },
      { id: "h5", argsJson: "[[2, 0, 2, 0, 1]]", expectedJson: "2", displayInput: "steps = [2, 0, 2, 0, 1]", displayExpected: "2" },
      { id: "h6", argsJson: "[[2, 0, 0, 1]]", expectedJson: "-1", displayInput: "steps = [2, 0, 0, 1]", displayExpected: "-1" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => (i === 999 ? 0 : 2))]),
        expectedJson: "500",
        displayInput: "steps = [2]*999 + [0]",
        displayExpected: "500",
      },
    ],
  },
  {
    id: 26,
    slug: "first-missing-ticket",
    difficulty: "hard",
    category: "arrays",
    functionName: "first_missing_positive",
    title: {
      uz: "Eng kichik yetishmayotgan musbat chipta",
      ru: "Наименьший пропущенный положительный билет",
      en: "First Missing Positive Ticket",
    },
    statement: {
      uz: "Tartibsiz chipta raqamlari ro'yxati `tickets` berilgan (manfiy sonlar, nol va takrorlanishlar bo'lishi mumkin). Ro'yxatda uchramaydigan eng kichik musbat butun sonni (`>= 1`) `O(n)` vaqtda va `O(1)` qo'shimcha xotirada toping.",
      ru: "Дан неотсортированный список номеров билетов `tickets` (могут встречаться отрицательные числа, нули и дубликаты). Найдите наименьшее положительное целое число (`>= 1`), отсутствующее в списке, за `O(n)` времени и `O(1)` дополнительной памяти.",
      en: "Given an unsorted list `tickets` (may contain negatives, zeros, and duplicates), return the smallest strictly positive integer (`>= 1`) missing from the list in `O(n)` time and `O(1)` extra space.",
    },
    constraints: {
      uz: "0 <= len(tickets) <= 10^4, -10^6 <= tickets[i] <= 10^6",
      ru: "0 <= len(tickets) <= 10^4, -10^6 <= tickets[i] <= 10^6",
      en: "0 <= len(tickets) <= 10^4, -10^6 <= tickets[i] <= 10^6",
    },
    starterCode: `def first_missing_positive(tickets):
    # Write your solution in O(n) time and O(1) extra space
    pass
`,
    editorialMeta: {
      patternTag: "cyclic-index-placement",
      inspiredConcepts: ["algomaster:cyclic-sort", "leetcode:first-missing-positive"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[3, 4, -1, 1]]",
        expectedJson: "2",
        displayInput: "tickets = [3, 4, -1, 1]",
        displayExpected: "2",
      },
      {
        id: "s2",
        argsJson: "[[7, 8, 9, 11, 12]]",
        expectedJson: "1",
        displayInput: "tickets = [7, 8, 9, 11, 12]",
        displayExpected: "1",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "1", displayInput: "tickets = []", displayExpected: "1" },
      { id: "h2", argsJson: "[[-5, -2, 0]]", expectedJson: "1", displayInput: "tickets = [-5, -2, 0]", displayExpected: "1" },
      { id: "h3", argsJson: "[[1, 2, 3, 4]]", expectedJson: "5", displayInput: "tickets = [1, 2, 3, 4]", displayExpected: "5" },
      { id: "h4", argsJson: "[[1, 1, 2, 2]]", expectedJson: "3", displayInput: "tickets = [1, 1, 2, 2]", displayExpected: "3" },
      { id: "h5", argsJson: "[[2, 1]]", expectedJson: "3", displayInput: "tickets = [2, 1]", displayExpected: "3" },
      { id: "h6", argsJson: "[[1]]", expectedJson: "2", displayInput: "tickets = [1]", displayExpected: "2" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1500 }, (_, i) => (i === 777 ? 99999 : i + 1))]),
        expectedJson: "778",
        displayInput: "tickets = [1..1500] with 778 replaced by 99999",
        displayExpected: "778",
      },
    ],
  },
  {
    id: 32,
    slug: "second-largest-distinct",
    difficulty: "easy",
    category: "arrays",
    functionName: "find_second_largest",
    title: {
      uz: "Ikkinchi eng katta noyob natija",
      ru: "Второй по величине уникальный результат",
      en: "Second Largest Distinct Score",
    },
    statement: {
      uz: "Musobaqa ishtirokchilarining ballari `scores` ro'yxatida berilgan (manfiy va takroriy ballar bo'lishi mumkin). Ro'yxatdagi ikkinchi eng katta takrorlanmas ballni qaytaring. Agar kamida ikkita har xil ball bo'lmasa, `None` qaytaring.",
      ru: "Дан список баллов участников `scores` (возможны отрицательные значения и дубликаты). Верните второе по величине различное значение, либо `None`, если различных значений меньше двух.",
      en: "Given a list of participant `scores` (may contain negatives and duplicates), return the second largest distinct score, or `None` if fewer than two distinct scores exist.",
    },
    constraints: {
      uz: "0 <= len(scores) <= 10^4, -10^6 <= scores[i] <= 10^6",
      ru: "0 <= len(scores) <= 10^4, -10^6 <= scores[i] <= 10^6",
      en: "0 <= len(scores) <= 10^4, -10^6 <= scores[i] <= 10^6",
    },
    starterCode: `def find_second_largest(scores):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "single-pass-top-two",
      inspiredConcepts: ["robocontest:beginner-arrays", "codeforces:implementation-800"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[12, 35, 1, 10, 34, 35]]", expectedJson: "34", displayInput: "scores = [12, 35, 1, 10, 34, 35]", displayExpected: "34" },
      { id: "s2", argsJson: "[[7, 7, 7]]", expectedJson: "null", displayInput: "scores = [7, 7, 7]", displayExpected: "None" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "null", displayInput: "scores = []", displayExpected: "None" },
      { id: "h2", argsJson: "[[42]]", expectedJson: "null", displayInput: "scores = [42]", displayExpected: "None" },
      { id: "h3", argsJson: "[[-10, -2, -5, -2]]", expectedJson: "-5", displayInput: "scores = [-10, -2, -5, -2]", displayExpected: "-5" },
      { id: "h4", argsJson: "[[0, -1]]", expectedJson: "-1", displayInput: "scores = [0, -1]", displayExpected: "-1" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "4", displayInput: "scores = [1, 2, 3, 4, 5]", displayExpected: "4" },
      { id: "h6", argsJson: "[[5, 5, 4, 4, 3]]", expectedJson: "4", displayInput: "scores = [5, 5, 4, 4, 3]", displayExpected: "4" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i % 50)]),
        expectedJson: "48",
        displayInput: "scores = [i % 50 for i in range(2000)]",
        displayExpected: "48",
      },
    ],
  },
  {
    id: 33,
    slug: "majority-vote-candidate",
    difficulty: "easy",
    category: "arrays",
    functionName: "majority_candidate",
    title: {
      uz: "Ko'pchilik ovoz olgan nomzod",
      ru: "Кандидат с большинством голосов",
      en: "Majority Vote Candidate",
    },
    statement: {
      uz: "Ovozlar ro'yxati `votes` berilgan. Ro'yxatda qat'iy yarmidan ko'p (`> len(votes) // 2`) marta uchraydigan nomzod ID sini toping (bunday nomzod har doim mavjud). `O(n)` vaqt va `O(1)` qo'shimcha xotirada yeching.",
      ru: "Дан список голосов `votes`. Гарантируется, что существует кандидат, встречающийся строго больше `len(votes) // 2` раз. Найдите его ID за `O(n)` времени и `O(1)` дополнительной памяти.",
      en: "Given a list of `votes`, find the candidate ID that appears strictly more than `len(votes) // 2` times (guaranteed to exist). Target `O(n)` time and `O(1)` extra space.",
    },
    constraints: {
      uz: "1 <= len(votes) <= 10^4, -10^6 <= votes[i] <= 10^6",
      ru: "1 <= len(votes) <= 10^4, -10^6 <= votes[i] <= 10^6",
      en: "1 <= len(votes) <= 10^4, -10^6 <= votes[i] <= 10^6",
    },
    starterCode: `def majority_candidate(votes):
    # Write your solution using Boyer-Moore voting
    pass
`,
    editorialMeta: {
      patternTag: "boyer-moore-voting",
      inspiredConcepts: ["algomaster:majority-element", "leetcode:majority-element"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 2, 3]]", expectedJson: "3", displayInput: "votes = [3, 2, 3]", displayExpected: "3" },
      { id: "s2", argsJson: "[[2, 2, 1, 1, 1, 2, 2]]", expectedJson: "2", displayInput: "votes = [2, 2, 1, 1, 1, 2, 2]", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[9]]", expectedJson: "9", displayInput: "votes = [9]", displayExpected: "9" },
      { id: "h2", argsJson: "[[-1, -1, -1, 2, 3]]", expectedJson: "-1", displayInput: "votes = [-1, -1, -1, 2, 3]", displayExpected: "-1" },
      { id: "h3", argsJson: "[[0, 0, 1]]", expectedJson: "0", displayInput: "votes = [0, 0, 1]", displayExpected: "0" },
      { id: "h4", argsJson: "[[5, 6, 5, 7, 5, 8, 5]]", expectedJson: "5", displayInput: "votes = [5, 6, 5, 7, 5, 8, 5]", displayExpected: "5" },
      { id: "h5", argsJson: "[[10, 20, 20]]", expectedJson: "20", displayInput: "votes = [10, 20, 20]", displayExpected: "20" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 4, 4, 4, 4, 4]]", expectedJson: "4", displayInput: "votes = [1, 2, 3, 4, 4, 4, 4, 4, 4]", displayExpected: "4" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2001 }, (_, i) => (i % 2 === 0 ? 77 : i))]),
        expectedJson: "77",
        displayInput: "votes = alternating 77 majority (len 2001)",
        displayExpected: "77",
      },
    ],
  },
  {
    id: 34,
    slug: "max-single-trade-profit",
    difficulty: "easy",
    category: "arrays",
    functionName: "max_trade_profit",
    title: {
      uz: "Bitta savdodan maksimal foyda",
      ru: "Максимальная прибыль от одной сделки",
      en: "Maximum Single Trade Profit",
    },
    statement: {
      uz: "Kunlar bo'yicha tovar narxlari `prices` ro'yxatida berilgan. Faqat bir marta sotib olib, keyingi kunda sotish orqali olish mumkin bo'lgan maksimal foydani qaytaring. Foyda olish imkoni bo'lmasa `0` qaytaring.",
      ru: "Дан список цен товара по дням `prices`. Вы можете один раз купить товар и позже продать его. Верните максимально возможную прибыль, либо `0`, если прибыль невозможна.",
      en: "Given daily commodity `prices`, choose one day to buy and a later day to sell to maximize profit. Return `0` if no positive profit is possible.",
    },
    constraints: {
      uz: "0 <= len(prices) <= 10^4, 0 <= prices[i] <= 10^6",
      ru: "0 <= len(prices) <= 10^4, 0 <= prices[i] <= 10^6",
      en: "0 <= len(prices) <= 10^4, 0 <= prices[i] <= 10^6",
    },
    starterCode: `def max_trade_profit(prices):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "running-min-profit",
      inspiredConcepts: ["algomaster:buy-sell-stock", "leetcode:best-time-stock"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[7, 1, 5, 3, 6, 4]]", expectedJson: "5", displayInput: "prices = [7, 1, 5, 3, 6, 4]", displayExpected: "5" },
      { id: "s2", argsJson: "[[9, 7, 4, 2, 1]]", expectedJson: "0", displayInput: "prices = [9, 7, 4, 2, 1]", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "prices = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[10]]", expectedJson: "0", displayInput: "prices = [10]", displayExpected: "0" },
      { id: "h3", argsJson: "[[3, 3, 3, 3]]", expectedJson: "0", displayInput: "prices = [3, 3, 3, 3]", displayExpected: "0" },
      { id: "h4", argsJson: "[[2, 10, 1, 4]]", expectedJson: "8", displayInput: "prices = [2, 10, 1, 4]", displayExpected: "8" },
      { id: "h5", argsJson: "[[0, 5]]", expectedJson: "5", displayInput: "prices = [0, 5]", displayExpected: "5" },
      { id: "h6", argsJson: "[[5, 2, 8, 1, 9]]", expectedJson: "8", displayInput: "prices = [5, 2, 8, 1, 9]", displayExpected: "8" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i)]),
        expectedJson: "1999",
        displayInput: "prices = [0, 1, ..., 1999]",
        displayExpected: "1999",
      },
    ],
  },
  {
    id: 35,
    slug: "merge-sorted-ledgers",
    difficulty: "easy",
    category: "arrays",
    functionName: "merge_sorted_ledgers",
    title: {
      uz: "Ikki saralangan ro'yxatni birlashtirish",
      ru: "Слияние двух отсортированных реестров",
      en: "Merge Sorted Ledgers",
    },
    statement: {
      uz: "Ikkita o'sish tartibida saralangan `a` va `b` butun sonlar ro'yxati berilgan. Ularning barcha elementlarini o'sish tartibida birlashtirib, yangi ro'yxat qaytaring (`O(n + m)` vaqtda).",
      ru: "Даны два отсортированных по возрастанию списка целых чисел `a` и `b`. Объедините их в один отсортированный по возрастанию список за `O(n + m)`.",
      en: "Given two ascending sorted integer lists `a` and `b`, merge them into a single ascending sorted list in `O(n + m)` time.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 5000, -10^5 <= val <= 10^5",
      ru: "0 <= len(a), len(b) <= 5000, -10^5 <= val <= 10^5",
      en: "0 <= len(a), len(b) <= 5000, -10^5 <= val <= 10^5",
    },
    starterCode: `def merge_sorted_ledgers(a, b):
    # Write your solution in O(len(a) + len(b))
    pass
`,
    editorialMeta: {
      patternTag: "two-list-merge",
      inspiredConcepts: ["usaco:sorting-basics", "algomaster:merge-sort-step"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 3, 5], [2, 4, 6]]", expectedJson: "[1, 2, 3, 4, 5, 6]", displayInput: "a = [1, 3, 5], b = [2, 4, 6]", displayExpected: "[1, 2, 3, 4, 5, 6]" },
      { id: "s2", argsJson: "[[-5, 0, 2], [-3, 2, 8]]", expectedJson: "[-5, -3, 0, 2, 2, 8]", displayInput: "a = [-5, 0, 2], b = [-3, 2, 8]", displayExpected: "[-5, -3, 0, 2, 2, 8]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], []]", expectedJson: "[]", displayInput: "a = [], b = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[], [1, 2]]", expectedJson: "[1, 2]", displayInput: "a = [], b = [1, 2]", displayExpected: "[1, 2]" },
      { id: "h3", argsJson: "[[4, 5], []]", expectedJson: "[4, 5]", displayInput: "a = [4, 5], b = []", displayExpected: "[4, 5]" },
      { id: "h4", argsJson: "[[1, 1, 1], [1, 1]]", expectedJson: "[1, 1, 1, 1, 1]", displayInput: "a = [1, 1, 1], b = [1, 1]", displayExpected: "[1, 1, 1, 1, 1]" },
      { id: "h5", argsJson: "[[1, 2, 3], [10, 20]]", expectedJson: "[1, 2, 3, 10, 20]", displayInput: "a = [1, 2, 3], b = [10, 20]", displayExpected: "[1, 2, 3, 10, 20]" },
      { id: "h6", argsJson: "[[10], [1, 2, 3]]", expectedJson: "[1, 2, 3, 10]", displayInput: "a = [10], b = [1, 2, 3]", displayExpected: "[1, 2, 3, 10]" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i * 2), Array.from({ length: 1000 }, (_, i) => i * 2 + 1)]),
        expectedJson: JSON.stringify(Array.from({ length: 2000 }, (_, i) => i)),
        displayInput: "evens(1000), odds(1000)",
        displayExpected: "[0, 1, ..., 1999]",
      },
    ],
  },
  {
    id: 36,
    slug: "rotate-grid-clockwise",
    difficulty: "medium",
    category: "arrays",
    functionName: "rotate_grid_90",
    title: {
      uz: "Kvadrat matritsani 90° burish",
      ru: "Поворот квадратной матрицы на 90°",
      en: "Rotate Grid 90° Clockwise",
    },
    statement: {
      uz: "`n x n` o'lchamli kvadrat `matrix` berilgan. Uni soat strelkasi bo'ylab `90` darajaga burib, yangi (yoki joyida yangilangan) matritsani qaytaring.",
      ru: "Дана квадратная матрица `matrix` размером `n x n`. Поверните её на `90` градусов по часовой стрелке и верните результат.",
      en: "Given an `n x n` square `matrix`, rotate it `90` degrees clockwise and return the rotated matrix.",
    },
    constraints: {
      uz: "0 <= n <= 100, -10^4 <= matrix[r][c] <= 10^4",
      ru: "0 <= n <= 100, -10^4 <= matrix[r][c] <= 10^4",
      en: "0 <= n <= 100, -10^4 <= matrix[r][c] <= 10^4",
    },
    starterCode: `def rotate_grid_90(matrix):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "matrix-transpose-reverse",
      inspiredConcepts: ["leetcode:rotate-image", "algomaster:matrix-ops"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 2, 3], [4, 5, 6], [7, 8, 9]]]", expectedJson: "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]", displayInput: "matrix = [[1,2,3],[4,5,6],[7,8,9]]", displayExpected: "[[7,4,1],[8,5,2],[9,6,3]]" },
      { id: "s2", argsJson: "[[[1, 2], [3, 4]]]", expectedJson: "[[3, 1], [4, 2]]", displayInput: "matrix = [[1,2],[3,4]]", displayExpected: "[[3,1],[4,2]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "matrix = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[[5]]]", expectedJson: "[[5]]", displayInput: "matrix = [[5]]", displayExpected: "[[5]]" },
      { id: "h3", argsJson: "[[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]]", expectedJson: "[[13, 9, 5, 1], [14, 10, 6, 2], [15, 11, 7, 3], [16, 12, 8, 4]]", displayInput: "4x4 sequential matrix", displayExpected: "rotated 4x4 matrix" },
      { id: "h4", argsJson: "[[[-1, 0], [0, -2]]]", expectedJson: "[[0, -1], [-2, 0]]", displayInput: "matrix = [[-1,0],[0,-2]]", displayExpected: "[[0,-1],[-2,0]]" },
      { id: "h5", argsJson: "[[[1, 1], [1, 1]]]", expectedJson: "[[1, 1], [1, 1]]", displayInput: "matrix = [[1,1],[1,1]]", displayExpected: "[[1,1],[1,1]]" },
      { id: "h6", argsJson: "[[[1, 0, 0], [0, 2, 0], [0, 0, 3]]]", expectedJson: "[[0, 0, 1], [0, 2, 0], [3, 0, 0]]", displayInput: "3x3 diagonal matrix", displayExpected: "anti-diagonal matrix" },
      { id: "h7", argsJson: "[[[0, 1, 2], [3, 4, 5], [6, 7, 8]]]", expectedJson: "[[6, 3, 0], [7, 4, 1], [8, 5, 2]]", displayInput: "3x3 zero-based matrix", displayExpected: "[[6,3,0],[7,4,1],[8,5,2]]" },
    ],
  },
  {
    id: 37,
    slug: "next-lex-arrangement",
    difficulty: "medium",
    category: "arrays",
    functionName: "next_arrangement",
    title: {
      uz: "Keyingi leksikografik tartib",
      ru: "Следующая лексикографическая перестановка",
      en: "Next Lexicographic Arrangement",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` berilgan. Leksikografik tartibda undan keyin keladigan eng kichik almashtirishni (permutation) qaytaring. Agar `nums` allaqachon eng katta (kamayuvchi) tartibda bo'lsa, eng kichik (o'suvchi) tartibni qaytaring.",
      ru: "Дан список целых чисел `nums`. Верните следующую в лексикографическом порядке перестановку. Если текущая перестановка максимальна (не возрастает), верните минимальную (отсортированную по возрастанию).",
      en: "Given an integer list `nums`, return its next lexicographically greater permutation. If `nums` is already in descending order, wrap around and return the ascending order.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^3, -10^4 <= nums[i] <= 10^4",
      ru: "0 <= len(nums) <= 10^3, -10^4 <= nums[i] <= 10^4",
      en: "0 <= len(nums) <= 10^3, -10^4 <= nums[i] <= 10^4",
    },
    starterCode: `def next_arrangement(nums):
    # Write your solution here in O(n) time
    pass
`,
    editorialMeta: {
      patternTag: "pivot-swap-reverse",
      inspiredConcepts: ["leetcode:next-permutation", "cses:permutations"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3]]", expectedJson: "[1, 3, 2]", displayInput: "nums = [1, 2, 3]", displayExpected: "[1, 3, 2]" },
      { id: "s2", argsJson: "[[3, 2, 1]]", expectedJson: "[1, 2, 3]", displayInput: "nums = [3, 2, 1]", displayExpected: "[1, 2, 3]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "nums = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[7]]", expectedJson: "[7]", displayInput: "nums = [7]", displayExpected: "[7]" },
      { id: "h3", argsJson: "[[1, 1, 5]]", expectedJson: "[1, 5, 1]", displayInput: "nums = [1, 1, 5]", displayExpected: "[1, 5, 1]" },
      { id: "h4", argsJson: "[[1, 3, 2]]", expectedJson: "[2, 1, 3]", displayInput: "nums = [1, 3, 2]", displayExpected: "[2, 1, 3]" },
      { id: "h5", argsJson: "[[2, 3, 1, 3, 3]]", expectedJson: "[2, 3, 3, 1, 3]", displayInput: "nums = [2, 3, 1, 3, 3]", displayExpected: "[2, 3, 3, 1, 3]" },
      { id: "h6", argsJson: "[[5, 5, 5]]", expectedJson: "[5, 5, 5]", displayInput: "nums = [5, 5, 5]", displayExpected: "[5, 5, 5]" },
      { id: "h7", argsJson: "[[1, 5, 8, 4, 7, 6, 5, 3, 1]]", expectedJson: "[1, 5, 8, 5, 1, 3, 4, 6, 7]", displayInput: "nums = [1,5,8,4,7,6,5,3,1]", displayExpected: "[1,5,8,5,1,3,4,6,7]" },
    ],
  },
  {
    id: 38,
    slug: "insert-maintenance-window",
    difficulty: "medium",
    category: "arrays",
    functionName: "insert_interval",
    title: {
      uz: "Yangi oraliqni joylashtirish",
      ru: "Вставка нового интервала",
      en: "Insert Maintenance Window",
    },
    statement: {
      uz: "Boshlanish vaqti bo'yicha saralangan va kesishmaydigan `intervals` ro'yxati hamda yangi `new_interval = [start, end]` berilgan. Yangi oraliqni qo'shib, kerak bo'lsa kesishuvchi oraliqlarni birlashtiring va saralangan ro'yxatni qaytaring.",
      ru: "Дан отсортированный список непересекающихся интервалов `intervals` и новый интервал `new_interval = [start, end]`. Вставьте новый интервал, объединив все пересечения, и верните отсортированный список.",
      en: "Given sorted non-overlapping `intervals` and a `new_interval = [start, end]`, insert `new_interval`, merge any overlapping intervals, and return the sorted result.",
    },
    constraints: {
      uz: "0 <= len(intervals) <= 5000, start <= end",
      ru: "0 <= len(intervals) <= 5000, start <= end",
      en: "0 <= len(intervals) <= 5000, start <= end",
    },
    starterCode: `def insert_interval(intervals, new_interval):
    # Write your solution in O(n) time
    pass
`,
    editorialMeta: {
      patternTag: "interval-insertion",
      inspiredConcepts: ["algomaster:merge-intervals", "leetcode:insert-interval"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 3], [6, 9]], [2, 5]]", expectedJson: "[[1, 5], [6, 9]]", displayInput: "intervals = [[1,3],[6,9]], new_interval = [2,5]", displayExpected: "[[1,5],[6,9]]" },
      { id: "s2", argsJson: "[[[1, 2], [3, 5], [6, 7], [8, 10]], [4, 8]]", expectedJson: "[[1, 2], [3, 10]]", displayInput: "intervals = [[1,2],[3,5],[6,7],[8,10]], new_interval = [4,8]", displayExpected: "[[1,2],[3,10]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], [5, 7]]", expectedJson: "[[5, 7]]", displayInput: "intervals = [], new_interval = [5,7]", displayExpected: "[[5,7]]" },
      { id: "h2", argsJson: "[[[5, 8]], [1, 2]]", expectedJson: "[[1, 2], [5, 8]]", displayInput: "intervals = [[5,8]], new_interval = [1,2]", displayExpected: "[[1,2],[5,8]]" },
      { id: "h3", argsJson: "[[[1, 3]], [6, 9]]", expectedJson: "[[1, 3], [6, 9]]", displayInput: "intervals = [[1,3]], new_interval = [6,9]", displayExpected: "[[1,3],[6,9]]" },
      { id: "h4", argsJson: "[[[1, 5]], [2, 3]]", expectedJson: "[[1, 5]]", displayInput: "intervals = [[1,5]], new_interval = [2,3]", displayExpected: "[[1,5]]" },
      { id: "h5", argsJson: "[[[1, 4], [7, 10]], [4, 7]]", expectedJson: "[[1, 10]]", displayInput: "intervals = [[1,4],[7,10]], new_interval = [4,7]", displayExpected: "[[1,10]]" },
      { id: "h6", argsJson: "[[[2, 4], [6, 8]], [1, 10]]", expectedJson: "[[1, 10]]", displayInput: "intervals = [[2,4],[6,8]], new_interval = [1,10]", displayExpected: "[[1,10]]" },
      { id: "h7", argsJson: "[[[1, 2], [5, 6]], [3, 4]]", expectedJson: "[[1, 2], [3, 4], [5, 6]]", displayInput: "intervals = [[1,2],[5,6]], new_interval = [3,4]", displayExpected: "[[1,2],[3,4],[5,6]]" },
    ],
  },
  {
    id: 39,
    slug: "minimum-platform-peaks",
    difficulty: "hard",
    category: "arrays",
    functionName: "min_station_platforms",
    title: {
      uz: "Eng kam poyezd platformalari",
      ru: "Минимум железнодорожных платформ",
      en: "Minimum Station Platforms",
    },
    statement: {
      uz: "Poyezdlarning kelish (`arrivals`) va jo'nash (`departures`) vaqtlari ro'yxatlari berilgan (`arrivals[i] <= departures[i]`). Birorta ham poyezd kutib qolmasligi uchun zarur bo'ladigan eng kam platformalar sonini toping. Agar bir poyezd kelishi boshqasining jo'nashiga teng bo'lsa (`arr == dep`), ikkalasiga alohida platforma kerak.",
      ru: "Даны списки времени прибытия `arrivals` и отправления `departures` поездов (`arrivals[i] <= departures[i]`). Найдите минимальное число платформ, чтобы ни один поезд не ждал. Если прибытие совпадает с отправлением (`arr == dep`), нужны две разные платформы.",
      en: "Given `arrivals` and `departures` times for trains (`arrivals[i] <= departures[i]`), return the minimum number of platforms required so no train waits. If an arrival equals a departure (`arr == dep`), separate platforms are required.",
    },
    constraints: {
      uz: "0 <= len(arrivals) == len(departures) <= 10^4",
      ru: "0 <= len(arrivals) == len(departures) <= 10^4",
      en: "0 <= len(arrivals) == len(departures) <= 10^4",
    },
    starterCode: `def min_station_platforms(arrivals, departures):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "sweep-line-platforms",
      inspiredConcepts: ["cses:restaurant-customers", "algomaster:sweep-line"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]]", expectedJson: "3", displayInput: "arr = [900,940,950,1100,1500,1800], dep = [910,1200,1120,1130,1900,2000]", displayExpected: "3" },
      { id: "s2", argsJson: "[[100, 200], [200, 300]]", expectedJson: "2", displayInput: "arr = [100,200], dep = [200,300]", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], []]", expectedJson: "0", displayInput: "arr = [], dep = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[500], [600]]", expectedJson: "1", displayInput: "arr = [500], dep = [600]", displayExpected: "1" },
      { id: "h3", argsJson: "[[100, 200, 300], [150, 250, 350]]", expectedJson: "1", displayInput: "non-overlapping schedule", displayExpected: "1" },
      { id: "h4", argsJson: "[[100, 100, 100], [200, 200, 200]]", expectedJson: "3", displayInput: "all 3 simultaneous", displayExpected: "3" },
      { id: "h5", argsJson: "[[100, 110, 120, 130], [500, 115, 125, 135]]", expectedJson: "2", displayInput: "one long train + 3 short", displayExpected: "2" },
      { id: "h6", argsJson: "[[10, 20, 15, 5], [25, 30, 18, 12]]", expectedJson: "2", displayInput: "unsorted arrival order", displayExpected: "2" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i), Array.from({ length: 1000 }, (_, i) => i + 50)]),
        expectedJson: "51",
        displayInput: "1000 trains each spanning 50 units",
        displayExpected: "51",
      },
    ],
  },
  {
    id: 40,
    slug: "max-circular-gain",
    difficulty: "hard",
    category: "arrays",
    functionName: "max_circular_subarray",
    title: {
      uz: "Doiraviy massivda maksimal yig'indi",
      ru: "Максимальная сумма в циклическом массиве",
      en: "Maximum Circular Subarray Gain",
    },
    statement: {
      uz: "Bo'sh bo'lmagan doiraviy `nums` ro'yxati berilgan (oxirgi element birinchi elementga ulanadi). Har bir elementni ko'pi bilan bir marta ishlatib, eng katta uzluksiz bo'sh bo'lmagan qism massiv yig'indisini toping.",
      ru: "Дан непустой циклический список целых чисел `nums` (конец соединён с началом). Найдите максимальную сумму непрерывного непустого подмассива, используя каждый элемент не более одного раза.",
      en: "Given a non-empty circular integer list `nums` (end wraps to start), return the maximum sum of any non-empty contiguous subarray using each element at most once.",
    },
    constraints: {
      uz: "1 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
      ru: "1 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
      en: "1 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
    },
    starterCode: `def max_circular_subarray(nums):
    # Write your solution in O(n) time
    pass
`,
    editorialMeta: {
      patternTag: "circular-kadane",
      inspiredConcepts: ["algomaster:kadane-variants", "leetcode:max-sum-circular"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[5, -3, 5]]", expectedJson: "10", displayInput: "nums = [5, -3, 5]", displayExpected: "10" },
      { id: "s2", argsJson: "[[-3, -2, -5]]", expectedJson: "-2", displayInput: "nums = [-3, -2, -5]", displayExpected: "-2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[7]]", expectedJson: "7", displayInput: "nums = [7]", displayExpected: "7" },
      { id: "h2", argsJson: "[[-9]]", expectedJson: "-9", displayInput: "nums = [-9]", displayExpected: "-9" },
      { id: "h3", argsJson: "[[1, -2, 3, -2]]", expectedJson: "3", displayInput: "nums = [1, -2, 3, -2]", displayExpected: "3" },
      { id: "h4", argsJson: "[[3, -1, 2, -1]]", expectedJson: "4", displayInput: "nums = [3, -1, 2, -1]", displayExpected: "4" },
      { id: "h5", argsJson: "[[8, -1, 3, 4]]", expectedJson: "15", displayInput: "nums = [8, -1, 3, 4]", displayExpected: "15" },
      { id: "h6", argsJson: "[[0, 0, 0]]", expectedJson: "0", displayInput: "nums = [0, 0, 0]", displayExpected: "0" },
      {
        id: "h7",
        argsJson: JSON.stringify([[100, ...Array(1000).fill(-1), 100]]),
        expectedJson: "200",
        displayInput: "nums = [100] + [-1]*1000 + [100]",
        displayExpected: "200",
      },
    ],
  },
];
