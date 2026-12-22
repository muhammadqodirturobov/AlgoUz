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
      uz: "Metro stansiyalarining signal koeffitsientlari `factors` ro'yxati berilgan. Har bir `i` indeks uchun `factors[i]` dan tashqari barcha qolgan elementlar ko'paytmasiga teng bo'lgan ro'yxatni **bo'lish amalini ishlatmasdan** `O(n)` vaqtda qaytaring.",
      ru: "Дан список коэффициентов `factors` для станций метро. Верните список, где на позиции `i` стоит произведение всех элементов списка кроме `factors[i]`, **не используя деление**, за время `O(n)`.",
      en: "Given signal multipliers `factors` for each station, return a list where position `i` holds the product of all elements except `factors[i]`, solved in `O(n)` time **without using division**.",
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
];
