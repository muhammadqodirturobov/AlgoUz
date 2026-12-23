import type { PracticeProblem } from "../types";

export const BINARY_SEARCH_PROBLEMS: PracticeProblem[] = [
  {
    id: 8,
    slug: "binary-search-index",
    difficulty: "easy",
    category: "binarySearch",
    functionName: "binary_search",
    title: {
      uz: "Ikkilik qidiruv (Binary Search)",
      ru: "Бинарный поиск индекса",
      en: "Binary Search Index",
    },
    statement: {
      uz: "Takrorlanmas elementlardan iborat o'sish tartibida saralangan `nums` ro'yxati va `target` berilgan. `O(log N)` vaqtda `target` ning indeksini qaytaring, topilmasa `-1` qaytaring.",
      ru: "Дан отсортированный по возрастанию список уникальных чисел `nums` и число `target`. Верните индекс `target` за `O(log N)`, либо `-1`, если элемент не найден.",
      en: "Given an ascending sorted list of distinct integers `nums` and `target`, return the index of `target` in `O(log N)` time, or `-1` if not found.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4",
      ru: "0 <= len(nums) <= 10^4",
      en: "0 <= len(nums) <= 10^4",
    },
    starterCode: `def binary_search(nums, target):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[-1, 0, 3, 5, 9, 12], 9]",
        expectedJson: "4",
        displayInput: "nums = [-1, 0, 3, 5, 9, 12], target = 9",
        displayExpected: "4",
      },
      {
        id: "s2",
        argsJson: "[[-1, 0, 3, 5, 9, 12], 2]",
        expectedJson: "-1",
        displayInput: "nums = [-1, 0, 3, 5, 9, 12], target = 2",
        displayExpected: "-1",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[], 5]",
        expectedJson: "-1",
        displayInput: "nums = [], target = 5",
        displayExpected: "-1",
      },
      {
        id: "h2",
        argsJson: "[[7], 7]",
        expectedJson: "0",
        displayInput: "nums = [7], target = 7",
        displayExpected: "0",
      },
      {
        id: "h3",
        argsJson: "[[-10, -3, 0, 4, 9, 15], -10]",
        expectedJson: "0",
        displayInput: "nums = [-10, -3, 0, 4, 9, 15], target = -10",
        displayExpected: "0",
      },
      {
        id: "h4",
        argsJson: "[[-10, -3, 0, 4, 9, 15], 15]",
        expectedJson: "5",
        displayInput: "nums = [-10, -3, 0, 4, 9, 15], target = 15",
        displayExpected: "5",
      },
      {
        id: "h5",
        argsJson: "[[-10, -3, 0, 4, 9, 15], 2]",
        expectedJson: "-1",
        displayInput: "nums = [-10, -3, 0, 4, 9, 15], target = 2",
        displayExpected: "-1",
      },
    ],
  },
  {
    id: 15,
    slug: "lower-bound-insert",
    difficulty: "medium",
    category: "binarySearch",
    functionName: "search_insert",
    title: {
      uz: "Qo'yish o'rnini topish (Lower Bound)",
      ru: "Позиция вставки (Lower Bound)",
      en: "Search Insert Position",
    },
    statement: {
      uz: "Takrorlanmas elementlardan iborat saralangan `nums` ro'yxati va `target` berilgan. `target` topilsa indeksini, aks holda tartibni buzmasdan qo'yish kerak bo'lgan indeksni `O(log N)` da qaytaring.",
      ru: "Дан отсортированный список уникальных чисел `nums` и число `target`. Верните индекс `target` или индекс для вставки без нарушения порядка за `O(log N)`.",
      en: "Given a sorted list of distinct integers `nums` and `target`, return the index if `target` is found, or the index where it would be inserted in order (`O(log N)`).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4",
      ru: "0 <= len(nums) <= 10^4",
      en: "0 <= len(nums) <= 10^4",
    },
    starterCode: `def search_insert(nums, target):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[1, 3, 5, 6], 5]",
        expectedJson: "2",
        displayInput: "nums = [1, 3, 5, 6], target = 5",
        displayExpected: "2",
      },
      {
        id: "s2",
        argsJson: "[[1, 3, 5, 6], 2]",
        expectedJson: "1",
        displayInput: "nums = [1, 3, 5, 6], target = 2",
        displayExpected: "1",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[1, 3, 5, 6], 7]",
        expectedJson: "4",
        displayInput: "nums = [1, 3, 5, 6], target = 7",
        displayExpected: "4",
      },
      {
        id: "h2",
        argsJson: "[[1, 3, 5, 6], 0]",
        expectedJson: "0",
        displayInput: "nums = [1, 3, 5, 6], target = 0",
        displayExpected: "0",
      },
      {
        id: "h3",
        argsJson: "[[], 42]",
        expectedJson: "0",
        displayInput: "nums = [], target = 42",
        displayExpected: "0",
      },
      {
        id: "h4",
        argsJson: "[[5], 3]",
        expectedJson: "0",
        displayInput: "nums = [5], target = 3",
        displayExpected: "0",
      },
      {
        id: "h5",
        argsJson: "[[5], 5]",
        expectedJson: "0",
        displayInput: "nums = [5], target = 5",
        displayExpected: "0",
      },
      {
        id: "h6",
        argsJson: "[[5], 9]",
        expectedJson: "1",
        displayInput: "nums = [5], target = 9",
        displayExpected: "1",
      },
    ],
  },
  {
    id: 72,
    slug: "first-last-target-span",
    difficulty: "easy",
    category: "binarySearch",
    functionName: "find_target_span",
    title: {
      uz: "Qiymatning birinchi va oxirgi indekslari",
      ru: "Первый и последний индексы значения",
      en: "First and Last Target Position",
    },
    statement: {
      uz: "O'sish tartibida saralangan (takroriy elementlar bo'lishi mumkin) `nums` ro'yxati va `target` soni berilgan. `O(log n)` vaqtda `target` uchraydigan `[birinchi, oxirgi]` indekslarni qaytaring; topilmasa `[-1, -1]` qaytaring.",
      ru: "Дан неубывающий список `nums` (возможны дубликаты) и число `target`. За `O(log n)` верните `[первый, последний]` индексы вхождения `target`, либо `[-1, -1]`, если элемента нет.",
      en: "Given a non-decreasing list `nums` (which may contain duplicates) and `target`, return `[first, last]` indices of `target` in `O(log n)` time, or `[-1, -1]` if absent.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^9 <= nums[i], target <= 10^9",
      ru: "0 <= len(nums) <= 10^4, -10^9 <= nums[i], target <= 10^9",
      en: "0 <= len(nums) <= 10^4, -10^9 <= nums[i], target <= 10^9",
    },
    starterCode: `def find_target_span(nums, target):
    # Return [first_index, last_index] or [-1, -1]
    pass
`,
    editorialMeta: {
      patternTag: "dual-boundary-binary-search",
      inspiredConcepts: ["leetcode:find-first-and-last", "usaco:binary-search"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 4, 4, 4, 7, 9], 4]", expectedJson: "[1, 3]", displayInput: "nums = [2,4,4,4,7,9], target = 4", displayExpected: "[1, 3]" },
      { id: "s2", argsJson: "[[2, 4, 4, 4, 7, 9], 6]", expectedJson: "[-1, -1]", displayInput: "nums = [2,4,4,4,7,9], target = 6", displayExpected: "[-1, -1]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 3]", expectedJson: "[-1, -1]", displayInput: "empty list", displayExpected: "[-1, -1]" },
      { id: "h2", argsJson: "[[5], 5]", expectedJson: "[0, 0]", displayInput: "single matching element", displayExpected: "[0, 0]" },
      { id: "h3", argsJson: "[[5], 2]", expectedJson: "[-1, -1]", displayInput: "single non-matching element", displayExpected: "[-1, -1]" },
      { id: "h4", argsJson: "[[8, 8, 8, 8, 8], 8]", expectedJson: "[0, 4]", displayInput: "all elements equal target", displayExpected: "[0, 4]" },
      { id: "h5", argsJson: "[[-10, -10, -2, 0, 5, 5], -10]", expectedJson: "[0, 1]", displayInput: "span at start with negatives", displayExpected: "[0, 1]" },
      { id: "h6", argsJson: "[[-10, -10, -2, 0, 5, 5], 5]", expectedJson: "[4, 5]", displayInput: "span at end", displayExpected: "[4, 5]" },
      { id: "h7", argsJson: JSON.stringify([[...Array(300).fill(1), ...Array(400).fill(7), ...Array(300).fill(9)], 7]), expectedJson: "[300, 699]", displayInput: "1000-element duplicate block", displayExpected: "[300, 699]" },
    ],
  },
  {
    id: 73,
    slug: "integer-floor-sqrt",
    difficulty: "easy",
    category: "binarySearch",
    functionName: "floor_sqrt",
    title: {
      uz: "Kvadrat ildizning butun qismi",
      ru: "Целая часть квадратного корня",
      en: "Integer Floor Square Root",
    },
    statement: {
      uz: "Manfiy bo'lmagan `n` butun soni berilgan. `math.sqrt` yoki `pow(n, 0.5)` ishlatmasdan, `x * x <= n` shartini qanoatlantiradigan eng katta `x` butun sonini `O(log n)` vaqtda qaytaring.",
      ru: "Дано неотрицательное целое число `n`. Не используя `math.sqrt` или `pow(n, 0.5)`, найдите наибольшее целое `x`, для которого `x * x <= n`, за `O(log n)`.",
      en: "Given a non-negative integer `n`, return the largest integer `x` such that `x * x <= n` in `O(log n)` time without using `math.sqrt` or `pow(n, 0.5)`.",
    },
    constraints: {
      uz: "0 <= n <= 10^14",
      ru: "0 <= n <= 10^14",
      en: "0 <= n <= 10^14",
    },
    starterCode: `def floor_sqrt(n):
    # Use integer binary search without floats
    pass
`,
    editorialMeta: {
      patternTag: "binary-search-integer-root",
      inspiredConcepts: ["leetcode:sqrtx", "algomaster:binary-search-answer"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[16]", expectedJson: "4", displayInput: "n = 16", displayExpected: "4" },
      { id: "s2", argsJson: "[26]", expectedJson: "5", displayInput: "n = 26", displayExpected: "5" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[0]", expectedJson: "0", displayInput: "n = 0", displayExpected: "0" },
      { id: "h2", argsJson: "[1]", expectedJson: "1", displayInput: "n = 1", displayExpected: "1" },
      { id: "h3", argsJson: "[2]", expectedJson: "1", displayInput: "n = 2", displayExpected: "1" },
      { id: "h4", argsJson: "[8]", expectedJson: "2", displayInput: "n = 8", displayExpected: "2" },
      { id: "h5", argsJson: "[99999999]", expectedJson: "9999", displayInput: "n = 99999999 (10^8 - 1)", displayExpected: "9999" },
      { id: "h6", argsJson: "[100000000]", expectedJson: "10000", displayInput: "n = 10^8", displayExpected: "10000" },
      { id: "h7", argsJson: "[100000000000000]", expectedJson: "10000000", displayInput: "n = 10^14", displayExpected: "10000000" },
    ],
  },
  {
    id: 74,
    slug: "smallest-char-above",
    difficulty: "easy",
    category: "binarySearch",
    functionName: "next_letter_wrap",
    title: {
      uz: "Nishondan katta eng kichik harf",
      ru: "Следующая буква по кругу",
      en: "Smallest Letter Above Target",
    },
    statement: {
      uz: "Kichik lotin harflaridan iborat saralangan va bo'sh bo'lmagan `letters` ro'yxati hamda `target` harfi berilgan. Alifbo tartibida `target` dan qat'iy katta bo'lgan eng kichik harfni `O(log n)` da qaytaring; bunday harf bo'lmasa `letters[0]` ga aylaning.",
      ru: "Дан непустой отсортированный список строчных латинских букв `letters` и буква `target`. За `O(log n)` верните наименьшую букву, строго большую `target`; если такой нет — верните `letters[0]`.",
      en: "Given a non-empty sorted list of lowercase letters `letters` and a letter `target`, return the smallest letter strictly greater than `target` in `O(log n)` time, wrapping around to `letters[0]` if none exists.",
    },
    constraints: {
      uz: "1 <= len(letters) <= 10^4",
      ru: "1 <= len(letters) <= 10^4",
      en: "1 <= len(letters) <= 10^4",
    },
    starterCode: `def next_letter_wrap(letters, target):
    # Return smallest letter > target, wrapping to letters[0]
    pass
`,
    editorialMeta: {
      patternTag: "upper-bound-wraparound",
      inspiredConcepts: ["leetcode:smallest-letter-greater-than-target", "algomaster:upper-bound"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: '[["c", "f", "j"], "c"]', expectedJson: '"f"', displayInput: 'letters = ["c","f","j"], target = "c"', displayExpected: '"f"' },
      { id: "s2", argsJson: '[["c", "f", "j"], "j"]', expectedJson: '"c"', displayInput: 'letters = ["c","f","j"], target = "j"', displayExpected: '"c"' },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '[["b"], "a"]', expectedJson: '"b"', displayInput: "single letter > target", displayExpected: '"b"' },
      { id: "h2", argsJson: '[["b"], "b"]', expectedJson: '"b"', displayInput: "single letter == target wraps", displayExpected: '"b"' },
      { id: "h3", argsJson: '[["c", "f", "j"], "a"]', expectedJson: '"c"', displayInput: "target before first", displayExpected: '"c"' },
      { id: "h4", argsJson: '[["c", "f", "j"], "z"]', expectedJson: '"c"', displayInput: "target after last wraps", displayExpected: '"c"' },
      { id: "h5", argsJson: '[["e", "e", "e", "e", "n", "n"], "e"]', expectedJson: '"n"', displayInput: "duplicate target block", displayExpected: '"n"' },
      { id: "h6", argsJson: '[["a", "a", "b", "b", "b"], "b"]', expectedJson: '"a"', displayInput: "duplicate max wraps to start", displayExpected: '"a"' },
      { id: "h7", argsJson: '[["a", "d", "h", "m", "q", "v"], "p"]', expectedJson: '"q"', displayInput: "interior upper bound", displayExpected: '"q"' },
    ],
  },
  {
    id: 75,
    slug: "rotated-array-search",
    difficulty: "medium",
    category: "binarySearch",
    functionName: "search_rotated",
    title: {
      uz: "Aylantirilgan saralangan massivda qidiruv",
      ru: "Поиск в сдвинутом отсортированном массиве",
      en: "Search in Rotated Sorted Array",
    },
    statement: {
      uz: "Takrorlanmas o'suvchi sonlardan iborat `nums` ro'yxati noma'lum burilish nuqtasida aylantirilgan (masalan, `[4, 5, 6, 7, 0, 1, 2]`). `O(log n)` vaqtda `target` indeksini qaytaring, topilmasa `-1` qaytaring.",
      ru: "Отсортированный по возрастанию список уникальных чисел `nums` циклически сдвинут на неизвестную величину (например, `[4, 5, 6, 7, 0, 1, 2]`). Найдите индекс `target` за `O(log n)` или верните `-1`.",
      en: "A sorted list of distinct integers `nums` was rotated at an unknown pivot (e.g., `[4, 5, 6, 7, 0, 1, 2]`). Return the index of `target` in `O(log n)` time, or `-1` if not found.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^9 <= nums[i], target <= 10^9",
      ru: "0 <= len(nums) <= 10^4, -10^9 <= nums[i], target <= 10^9",
      en: "0 <= len(nums) <= 10^4, -10^9 <= nums[i], target <= 10^9",
    },
    starterCode: `def search_rotated(nums, target):
    # At least one half [lo..mid] or [mid..hi] is always sorted
    pass
`,
    editorialMeta: {
      patternTag: "rotated-half-sorted-bs",
      inspiredConcepts: ["leetcode:search-in-rotated-sorted-array", "algomaster:rotated-binary-search"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[4, 5, 6, 7, 0, 1, 2], 0]", expectedJson: "4", displayInput: "nums = [4,5,6,7,0,1,2], target = 0", displayExpected: "4" },
      { id: "s2", argsJson: "[[4, 5, 6, 7, 0, 1, 2], 3]", expectedJson: "-1", displayInput: "nums = [4,5,6,7,0,1,2], target = 3", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 1]", expectedJson: "-1", displayInput: "empty list", displayExpected: "-1" },
      { id: "h2", argsJson: "[[9], 9]", expectedJson: "0", displayInput: "single hit", displayExpected: "0" },
      { id: "h3", argsJson: "[[3, 1], 1]", expectedJson: "1", displayInput: "two elements rotated", displayExpected: "1" },
      { id: "h4", argsJson: "[[3, 1], 3]", expectedJson: "0", displayInput: "two elements target first", displayExpected: "0" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5], 4]", expectedJson: "3", displayInput: "unrotated ascending list", displayExpected: "3" },
      { id: "h6", argsJson: "[[10, 15, -8, -3, 0, 5], -3]", expectedJson: "3", displayInput: "negative values across pivot", displayExpected: "3" },
      { id: "h7", argsJson: "[[6, 7, 8, 9, 1, 2, 3, 4, 5], 9]", expectedJson: "3", displayInput: "target right before pivot drop", displayExpected: "3" },
    ],
  },
  {
    id: 76,
    slug: "mountain-ridge-peak",
    difficulty: "medium",
    category: "binarySearch",
    functionName: "find_mountain_peak",
    title: {
      uz: "Tog' cho'qqisi indeksini topish",
      ru: "Индекс вершины горного массива",
      en: "Mountain Ridge Peak Index",
    },
    statement: {
      uz: "Balandliklar ro'yxati `heights` avval qat'iy o'sadi, bitta cho'qqidan keyin esa qat'iy kamayadi. `O(log n)` vaqtda shu yagona cho'qqi indeksini qaytaring (`len(heights) < 3` bo'lsa `-1`).",
      ru: "Список высот `heights` сначала строго возрастает до единственной вершины, затем строго убывает. Найдите индекс вершины за `O(log n)` (`-1`, если `len(heights) < 3`).",
      en: "Given elevations `heights` that strictly rise to a single peak and then strictly descend, return the peak index in `O(log n)` time (`-1` if `len(heights) < 3`).",
    },
    constraints: {
      uz: "0 <= len(heights) <= 10^4",
      ru: "0 <= len(heights) <= 10^4",
      en: "0 <= len(heights) <= 10^4",
    },
    starterCode: `def find_mountain_peak(heights):
    # Compare heights[mid] with heights[mid + 1]
    pass
`,
    editorialMeta: {
      patternTag: "binary-search-on-slope",
      inspiredConcepts: ["leetcode:peak-index-mountain-array", "usaco:binary-search"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 4, 8, 12, 7, 3]]", expectedJson: "3", displayInput: "heights = [1,4,8,12,7,3]", displayExpected: "3" },
      { id: "s2", argsJson: "[[0, 2, 1, 0]]", expectedJson: "1", displayInput: "heights = [0,2,1,0]", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[1, 2]]", expectedJson: "-1", displayInput: "too short len = 2", displayExpected: "-1" },
      { id: "h2", argsJson: "[[1, 5, 2]]", expectedJson: "1", displayInput: "smallest valid mountain", displayExpected: "1" },
      { id: "h3", argsJson: "[[-10, -3, 0, -4, -9]]", expectedJson: "2", displayInput: "negative elevations", displayExpected: "2" },
      { id: "h4", argsJson: "[[1, 2, 3, 4, 5, 6, 7, 2]]", expectedJson: "6", displayInput: "peak near right end", displayExpected: "6" },
      { id: "h5", argsJson: "[[1, 20, 15, 10, 5, 0]]", expectedJson: "1", displayInput: "peak near left end", displayExpected: "1" },
      { id: "h6", argsJson: "[[2, 5, 9, 14, 21, 18, 11]]", expectedJson: "4", displayInput: "len = 7 peak at 4", displayExpected: "4" },
      { id: "h7", argsJson: JSON.stringify([[...Array.from({ length: 600 }, (_, i) => i), ...Array.from({ length: 400 }, (_, i) => 598 - i)]]), expectedJson: "599", displayInput: "1000-element ridge peaking at 599", displayExpected: "599" },
    ],
  },
  {
    id: 77,
    slug: "min-shipping-capacity",
    difficulty: "medium",
    category: "binarySearch",
    functionName: "min_daily_capacity",
    title: {
      uz: "Yuk tashishning minimal sig'imi",
      ru: "Минимальная грузоподъёмность доставки",
      en: "Minimum Daily Shipping Capacity",
    },
    statement: {
      uz: "Tartib bilan yuklanishi shart bo'lgan qutilar vaznlari `weights` va maksimal kunlar soni `days` berilgan. Barcha qutilarni ko'pi bilan `days` kunda yetkazish uchun kerak bo'ladigan minimal kunlik yuk sig'imini toping (`weights` bo'sh bo'lsa `0`).",
      ru: "Дан список весов коробок `weights`, которые отправляются строго по порядку, и число дней `days`. Найдите минимальную дневную грузоподъёмность, чтобы перевезти все коробки не более чем за `days` дней (`0`, если список пуст).",
      en: "Given box weights `weights` shipped strictly in order and a deadline `days`, return the minimum daily capacity required to ship every box within `days` days (`0` if empty).",
    },
    constraints: {
      uz: "0 <= len(weights) <= 10^4, 1 <= weights[i] <= 10^4, 1 <= days <= 10^4",
      ru: "0 <= len(weights) <= 10^4, 1 <= weights[i] <= 10^4, 1 <= days <= 10^4",
      en: "0 <= len(weights) <= 10^4, 1 <= weights[i] <= 10^4, 1 <= days <= 10^4",
    },
    starterCode: `def min_daily_capacity(weights, days):
    # Binary search on capacity in [max(weights), sum(weights)]
    pass
`,
    editorialMeta: {
      patternTag: "binary-search-on-answer",
      inspiredConcepts: ["usaco:binary-search-on-answer", "cses:array-division"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 2, 2, 4, 1, 4], 3]", expectedJson: "6", displayInput: "weights = [3,2,2,4,1,4], days = 3", displayExpected: "6" },
      { id: "s2", argsJson: "[[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5]", expectedJson: "15", displayInput: "weights = [1..10], days = 5", displayExpected: "15" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 3]", expectedJson: "0", displayInput: "empty weights", displayExpected: "0" },
      { id: "h2", argsJson: "[[42], 1]", expectedJson: "42", displayInput: "single box", displayExpected: "42" },
      { id: "h3", argsJson: "[[5, 1, 2, 3], 1]", expectedJson: "11", displayInput: "days = 1 requires sum", displayExpected: "11" },
      { id: "h4", argsJson: "[[5, 1, 9, 3], 4]", expectedJson: "9", displayInput: "days = n requires max", displayExpected: "9" },
      { id: "h5", argsJson: "[[5, 1, 9, 3], 10]", expectedJson: "9", displayInput: "days > n still needs max", displayExpected: "9" },
      { id: "h6", argsJson: "[[10, 10, 10, 10, 10], 2]", expectedJson: "30", displayInput: "equal boxes odd split", displayExpected: "30" },
      { id: "h7", argsJson: "[[1, 2, 3, 1, 1], 4]", expectedJson: "3", displayInput: "tight packing capacity 3", displayExpected: "3" },
    ],
  },
  {
    id: 78,
    slug: "kth-smallest-matrix-val",
    difficulty: "hard",
    category: "binarySearch",
    functionName: "kth_in_sorted_matrix",
    title: {
      uz: "Saralangan matritsadagi K-chi eng kichik son",
      ru: "K-й наименьший элемент в отсортированной матрице",
      en: "Kth Smallest in Sorted Matrix",
    },
    statement: {
      uz: "Har bir satri va har bir ustuni o'sish tartibida saralangan `n x n` `matrix` va `k` (1-indeksli) soni berilgan. Matritsadagi `k`-chi eng kichik elementni qiymat oralig'ida ikkilik qidiruv orqali `O(n log(max - min))` vaqt va `O(1)` xotirada toping.",
      ru: "Дана матрица `n x n`, где каждая строка и каждый столбец отсортированы по возрастанию, и число `k` (1-индексация). Найдите `k`-й наименьший элемент бинарным поиском по ответу за `O(n log(max - min))` и `O(1)` памяти.",
      en: "Given an `n x n` matrix where every row and column is sorted ascending, and 1-indexed `k`, return the `k`-th smallest value using value-range binary search in `O(n log(max - min))` time and `O(1)` space.",
    },
    constraints: {
      uz: "1 <= n <= 200, 1 <= k <= n*n, -10^9 <= matrix[r][c] <= 10^9",
      ru: "1 <= n <= 200, 1 <= k <= n*n, -10^9 <= matrix[r][c] <= 10^9",
      en: "1 <= n <= 200, 1 <= k <= n*n, -10^9 <= matrix[r][c] <= 10^9",
    },
    starterCode: `def kth_in_sorted_matrix(matrix, k):
    # Binary search on value range [matrix[0][0], matrix[-1][-1]]
    pass
`,
    editorialMeta: {
      patternTag: "value-range-bs-matrix",
      inspiredConcepts: ["leetcode:kth-smallest-sorted-matrix", "algomaster:binary-search-matrix"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8]", expectedJson: "13", displayInput: "3x3 matrix, k = 8", displayExpected: "13" },
      { id: "s2", argsJson: "[[[-5]], 1]", expectedJson: "-5", displayInput: "matrix = [[-5]], k = 1", displayExpected: "-5" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[[1, 2], [1, 3]], 2]", expectedJson: "1", displayInput: "duplicate values k = 2", displayExpected: "1" },
      { id: "h2", argsJson: "[[[1, 2], [1, 3]], 3]", expectedJson: "2", displayInput: "duplicate values k = 3", displayExpected: "2" },
      { id: "h3", argsJson: "[[[-10, -4, 0], [-6, -1, 3], [2, 5, 9]], 1]", expectedJson: "-10", displayInput: "k = 1 minimum", displayExpected: "-10" },
      { id: "h4", argsJson: "[[[-10, -4, 0], [-6, -1, 3], [2, 5, 9]], 9]", expectedJson: "9", displayInput: "k = n*n maximum", displayExpected: "9" },
      { id: "h5", argsJson: "[[[-10, -4, 0], [-6, -1, 3], [2, 5, 9]], 5]", expectedJson: "0", displayInput: "median with negatives", displayExpected: "0" },
      { id: "h6", argsJson: "[[[7, 7, 7], [7, 7, 7], [7, 7, 7]], 4]", expectedJson: "7", displayInput: "all identical values", displayExpected: "7" },
      { id: "h7", argsJson: "[[[1, 3, 5, 7], [2, 4, 8, 10], [6, 9, 11, 14], [12, 13, 15, 16]], 10]", expectedJson: "10", displayInput: "4x4 matrix k = 10", displayExpected: "10" },
    ],
  },
  {
    id: 79,
    slug: "median-two-sorted-arrays",
    difficulty: "hard",
    category: "binarySearch",
    functionName: "find_sorted_median",
    title: {
      uz: "Ikki saralangan massiv medianasi",
      ru: "Медиана двух отсортированных массивов",
      en: "Median of Two Sorted Arrays",
    },
    statement: {
      uz: "O'sish tartibida saralangan ikkita `a` va `b` ro'yxatlari (ikkalasi bir vaqtda bo'sh emas) berilgan. Ularning birlashtirilgan holatdagi medianasini `O(log(min(m, n)))` vaqtda `float` sifatida qaytaring.",
      ru: "Даны два отсортированных по возрастанию списка `a` и `b` (не оба пустые). Найдите медиану объединённого списка за `O(log(min(m, n)))` (как число `float`).",
      en: "Given two sorted lists `a` and `b` (not both empty), return the median of the merged sorted sequence as a `float` in `O(log(min(m, n)))` time.",
    },
    constraints: {
      uz: "1 <= len(a) + len(b) <= 2*10^4, -10^9 <= a[i], b[j] <= 10^9",
      ru: "1 <= len(a) + len(b) <= 2*10^4, -10^9 <= a[i], b[j] <= 10^9",
      en: "1 <= len(a) + len(b) <= 2*10^4, -10^9 <= a[i], b[j] <= 10^9",
    },
    starterCode: `def find_sorted_median(a, b):
    # Binary search partition on the shorter array
    pass
`,
    editorialMeta: {
      patternTag: "binary-search-partition",
      inspiredConcepts: ["leetcode:median-of-two-sorted-arrays", "algomaster:partition-binary-search"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 3], [2]]", expectedJson: "2.0", displayInput: "a = [1,3], b = [2]", displayExpected: "2.0" },
      { id: "s2", argsJson: "[[1, 2], [3, 4]]", expectedJson: "2.5", displayInput: "a = [1,2], b = [3,4]", displayExpected: "2.5" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], [5]]", expectedJson: "5.0", displayInput: "first list empty, odd", displayExpected: "5.0" },
      { id: "h2", argsJson: "[[1, 2, 3, 4], []]", expectedJson: "2.5", displayInput: "second list empty, even", displayExpected: "2.5" },
      { id: "h3", argsJson: "[[-5, -2], [-10, -1]]", expectedJson: "-3.5", displayInput: "all negative values", displayExpected: "-3.5" },
      { id: "h4", argsJson: "[[1, 1, 1], [1, 1]]", expectedJson: "1.0", displayInput: "all duplicates", displayExpected: "1.0" },
      { id: "h5", argsJson: "[[10, 20, 30], [1, 2, 3, 4, 5]]", expectedJson: "4.5", displayInput: "disjoint ranges", displayExpected: "4.5" },
      { id: "h6", argsJson: "[[1, 4, 7, 10], [2, 3, 8, 9, 12]]", expectedJson: "7.0", displayInput: "interleaved odd total", displayExpected: "7.0" },
      { id: "h7", argsJson: "[[1, 3, 8, 9, 15], [7, 11, 18, 19, 21, 25]]", expectedJson: "11.0", displayInput: "classic unequal split", displayExpected: "11.0" },
    ],
  },
];
