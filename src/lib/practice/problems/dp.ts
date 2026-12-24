import type { PracticeProblem } from "../types";

export const DP_PROBLEMS: PracticeProblem[] = [
  {
    id: 9,
    slug: "climbing-stairs-ways",
    difficulty: "easy",
    category: "dp",
    functionName: "climb_stairs",
    title: {
      uz: "Zinadan chiqish usullari",
      ru: "Подъём по лестнице",
      en: "Climbing Stairs Ways",
    },
    statement: {
      uz: "`n` ta pog'onali zinaga chiqish kerak. Har qadamda `1` yoki `2` pog'ona ko'tarilish mumkin. Tepaga chiqishning nechta har xil usuli bor?",
      ru: "Нужно подняться на `n` ступенек. За один шаг можно подняться на `1` или `2` ступеньки. Сколькими различными способами можно достичь вершины?",
      en: "You are climbing a staircase of `n` steps. Each time you can climb `1` or `2` steps. Return the number of distinct ways to reach the top.",
    },
    constraints: {
      uz: "1 <= n <= 45",
      ru: "1 <= n <= 45",
      en: "1 <= n <= 45",
    },
    starterCode: `def climb_stairs(n):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[2]",
        expectedJson: "2",
        displayInput: "n = 2",
        displayExpected: "2",
      },
      {
        id: "s2",
        argsJson: "[5]",
        expectedJson: "8",
        displayInput: "n = 5",
        displayExpected: "8",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[1]",
        expectedJson: "1",
        displayInput: "n = 1",
        displayExpected: "1",
      },
      {
        id: "h2",
        argsJson: "[10]",
        expectedJson: "89",
        displayInput: "n = 10",
        displayExpected: "89",
      },
      {
        id: "h3",
        argsJson: "[45]",
        expectedJson: "1836311903",
        displayInput: "n = 45",
        displayExpected: "1836311903",
      },
    ],
  },
  {
    id: 11,
    slug: "max-subarray-kadane",
    difficulty: "medium",
    category: "dp",
    functionName: "max_subarray",
    title: {
      uz: "Eng katta qism massiv yig'indisi",
      ru: "Максимальная сумма подмассива",
      en: "Maximum Subarray Sum",
    },
    statement: {
      uz: "Bo'sh bo'lmagan `nums` butun sonlar ro'yxati berilgan. Eng katta yig'indiga ega uzluksiz qism massiv yig'indisini toping.",
      ru: "Дан непустой список целых чисел `nums`. Найдите наибольшую сумму непрерывного непустого подмассива.",
      en: "Given a non-empty list of integers `nums`, return the largest sum of any contiguous non-empty subarray.",
    },
    constraints: {
      uz: "1 <= len(nums) <= 10^4",
      ru: "1 <= len(nums) <= 10^4",
      en: "1 <= len(nums) <= 10^4",
    },
    starterCode: `def max_subarray(nums):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[-2, 1, -3, 4, -1, 2, 1, -5, 4]]",
        expectedJson: "6",
        displayInput: "nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]",
        displayExpected: "6",
      },
      {
        id: "s2",
        argsJson: "[[-5, -2, -9]]",
        expectedJson: "-2",
        displayInput: "nums = [-5, -2, -9]",
        displayExpected: "-2",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[1]]",
        expectedJson: "1",
        displayInput: "nums = [1]",
        displayExpected: "1",
      },
      {
        id: "h2",
        argsJson: "[[5, 4, -1, 7, 8]]",
        expectedJson: "23",
        displayInput: "nums = [5, 4, -1, 7, 8]",
        displayExpected: "23",
      },
      {
        id: "h3",
        argsJson: "[[-100000]]",
        expectedJson: "-100000",
        displayInput: "nums = [-100000]",
        displayExpected: "-100000",
      },
      {
        id: "h4",
        argsJson: "[[2, -5, 4, -1, 3]]",
        expectedJson: "6",
        displayInput: "nums = [2, -5, 4, -1, 3]",
        displayExpected: "6",
      },
      {
        id: "h5",
        argsJson: "[[0, 0, 0]]",
        expectedJson: "0",
        displayInput: "nums = [0, 0, 0]",
        displayExpected: "0",
      },
    ],
  },
  {
    id: 14,
    slug: "coin-change-min",
    difficulty: "medium",
    category: "dp",
    functionName: "coin_change",
    title: {
      uz: "Minimal tangalar soni",
      ru: "Минимальное число монет",
      en: "Minimum Coin Change",
    },
    statement: {
      uz: "Tanga qiymatlari `coins` va `amount` summasi berilgan. `amount` ni hosil qilish uchun kerak bo'ladigan eng kam tangalar sonini qaytaring. Iloji bo'lmasa `-1` qaytaring.",
      ru: "Даны номиналы монет `coins` и сумма `amount`. Верните минимальное количество монет для набора `amount`, либо `-1`, если это невозможно.",
      en: "Given coin denominations `coins` and target `amount`, return the fewest number of coins needed to make `amount`, or `-1` if impossible.",
    },
    constraints: {
      uz: "1 <= len(coins) <= 12, 0 <= amount <= 2000",
      ru: "1 <= len(coins) <= 12, 0 <= amount <= 2000",
      en: "1 <= len(coins) <= 12, 0 <= amount <= 2000",
    },
    starterCode: `def coin_change(coins, amount):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[1, 2, 5], 11]",
        expectedJson: "3",
        displayInput: "coins = [1, 2, 5], amount = 11",
        displayExpected: "3",
      },
      {
        id: "s2",
        argsJson: "[[2], 3]",
        expectedJson: "-1",
        displayInput: "coins = [2], amount = 3",
        displayExpected: "-1",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[1, 5], 0]",
        expectedJson: "0",
        displayInput: "coins = [1, 5], amount = 0",
        displayExpected: "0",
      },
      {
        id: "h2",
        argsJson: "[[1, 3, 4], 6]",
        expectedJson: "2",
        displayInput: "coins = [1, 3, 4], amount = 6",
        displayExpected: "2",
      },
      {
        id: "h3",
        argsJson: "[[1, 7, 10], 14]",
        expectedJson: "2",
        displayInput: "coins = [1, 7, 10], amount = 14",
        displayExpected: "2",
      },
    ],
  },
  {
    id: 144,
    slug: "min-cost-stair-climb",
    difficulty: "easy",
    category: "dp",
    functionName: "min_climbing_cost",
    title: {
      uz: "Eng arzon zinapoya narxi",
      ru: "Минимальная стоимость подъёма по лестнице",
      en: "Minimum Cost Stair Climb",
    },
    statement: {
      uz: "Har bir pog'onaning narxi `cost[i]` berilgan. Siz `0` yoki `1`-pog'onadan boshlab, har safar `1` yoki `2` qadam tashlab eng yuqoriga (`len(cost)` ga) chiqishingiz mumkin. Minimal umumiy narxni `O(n)` vaqt va `O(1)` xotirada qaytaring.",
      ru: "Даны стоимости ступенек `cost[i]`. Можно начать с `0` или `1` и шагать на `1` или `2` ступеньки вверх до вершины (`len(cost)`). Верните минимальную стоимость за `O(n)` времени и `O(1)` памяти.",
      en: "Given step costs `cost[i]`, you may start at step `0` or `1` and climb `1` or `2` steps at a time to reach past the last step. Return the minimum total cost in `O(n)` time and `O(1)` space.",
    },
    constraints: {
      uz: "0 <= len(cost) <= 10^4, 0 <= cost[i] <= 10^4",
      ru: "0 <= len(cost) <= 10^4, 0 <= cost[i] <= 10^4",
      en: "0 <= len(cost) <= 10^4, 0 <= cost[i] <= 10^4",
    },
    starterCode: `def min_climbing_cost(cost):
    # Rolling 1D DP: dp[i] = cost[i] + min(dp[i-1], dp[i-2])
    pass
`,
    editorialMeta: {
      patternTag: "dp-1d-rolling-min-cost",
      inspiredConcepts: ["leetcode:min-cost-climbing-stairs", "algomaster:1d-dp"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[10, 15, 20]]", expectedJson: "15", displayInput: "cost=[10,15,20]", displayExpected: "15" },
      { id: "s2", argsJson: "[[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]]", expectedJson: "6", displayInput: "skip 100s = 6", displayExpected: "6" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty stairs", displayExpected: "0" },
      { id: "h2", argsJson: "[[5]]", expectedJson: "0", displayInput: "single step can start past", displayExpected: "0" },
      { id: "h3", argsJson: "[[10, 2]]", expectedJson: "2", displayInput: "two steps pick cheaper", displayExpected: "2" },
      { id: "h4", argsJson: "[[0, 0, 0, 0]]", expectedJson: "0", displayInput: "all zeros", displayExpected: "0" },
      { id: "h5", argsJson: "[[5, 5, 5, 5, 5]]", expectedJson: "10", displayInput: "uniform costs", displayExpected: "10" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "6", displayInput: "increasing costs (2+4)", displayExpected: "6" },
      { id: "h7", argsJson: "[[5, 4, 3, 2, 1]]", expectedJson: "6", displayInput: "decreasing costs (4+2)", displayExpected: "6" },
    ],
  },
  {
    id: 145,
    slug: "house-robber-max",
    difficulty: "easy",
    category: "dp",
    functionName: "max_non_adjacent_sum",
    title: {
      uz: "Qo'shni bo'lmagan maksimal yig'indi",
      ru: "Максимальная сумма несмежных элементов",
      en: "Max Non-Adjacent Sum (House Robber)",
    },
    statement: {
      uz: "Nomanfiy `nums` ro'yxati berilgan. Yonma-yon turgan ikki elementni bir vaqtda tanlamasdan olinadigan maksimal yig'indini `O(n)` vaqt va `O(1)` xotirada toping.",
      ru: "Дан список неотрицательных чисел `nums`. Найдите максимальную сумму элементов так, чтобы никакие два выбранных элемента не стояли рядом (`O(n)` времени, `O(1)` памяти).",
      en: "Given non-negative integers `nums`, return the maximum sum achievable without selecting any two adjacent elements (`O(n)` time, `O(1)` space).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, 0 <= nums[i] <= 10^5",
      ru: "0 <= len(nums) <= 10^4, 0 <= nums[i] <= 10^5",
      en: "0 <= len(nums) <= 10^4, 0 <= nums[i] <= 10^5",
    },
    starterCode: `def max_non_adjacent_sum(nums):
    # Track prev2 and prev1: best = max(prev1, prev2 + x)
    pass
`,
    editorialMeta: {
      patternTag: "dp-1d-take-skip",
      inspiredConcepts: ["leetcode:house-robber", "algomaster:1d-dp"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, 1]]", expectedJson: "4", displayInput: "nums=[1,2,3,1]", displayExpected: "4" },
      { id: "s2", argsJson: "[[2, 7, 9, 3, 1]]", expectedJson: "12", displayInput: "nums=[2,7,9,3,1]", displayExpected: "12" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[8]]", expectedJson: "8", displayInput: "single house", displayExpected: "8" },
      { id: "h3", argsJson: "[[3, 9]]", expectedJson: "9", displayInput: "two houses pick max", displayExpected: "9" },
      { id: "h4", argsJson: "[[2, 1, 1, 2]]", expectedJson: "4", displayInput: "skips two middle houses", displayExpected: "4" },
      { id: "h5", argsJson: "[[0, 0, 0]]", expectedJson: "0", displayInput: "all zeros", displayExpected: "0" },
      { id: "h6", argsJson: "[[10, 1, 1, 10, 1, 10]]", expectedJson: "30", displayInput: "picks 10+10+10", displayExpected: "30" },
      { id: "h7", argsJson: JSON.stringify([Array(200).fill(5)]), expectedJson: "500", displayInput: "200 equal values of 5", displayExpected: "500" },
    ],
  },
  {
    id: 146,
    slug: "unique-grid-paths",
    difficulty: "medium",
    category: "dp",
    functionName: "count_grid_paths",
    title: {
      uz: "Matritsadagi noyob yo'llar soni (2D DP)",
      ru: "Число уникальных путей по сетке (2D DP)",
      en: "Unique Grid Paths Count",
    },
    statement: {
      uz: "`m x n` o'lchamli matritsaning `(0, 0)` katagidan `(m - 1, n - 1)` katagiga faqat o'ngga yoki pastga yurish orqali yetib borishning nechta noyob yo'li borligini 2D/1D DP yordamida toping.",
      ru: "Дана сетка `m x n`. Сколькими уникальными путями можно дойти из `(0, 0)` в `(m - 1, n - 1)`, двигаясь только вправо или вниз?",
      en: "On an `m x n` grid, return the number of unique paths from `(0, 0)` to `(m - 1, n - 1)` moving only right or down.",
    },
    constraints: {
      uz: "1 <= m, n <= 30",
      ru: "1 <= m, n <= 30",
      en: "1 <= m, n <= 30",
    },
    starterCode: `def count_grid_paths(m, n):
    # 1D row DP: dp[c] += dp[c - 1]
    pass
`,
    editorialMeta: {
      patternTag: "dp-2d-grid-paths",
      inspiredConcepts: ["leetcode:unique-paths", "algomaster:2d-dp"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[3, 7]", expectedJson: "28", displayInput: "m=3, n=7", displayExpected: "28" },
      { id: "s2", argsJson: "[3, 2]", expectedJson: "3", displayInput: "m=3, n=2", displayExpected: "3" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[1, 1]", expectedJson: "1", displayInput: "1x1 grid", displayExpected: "1" },
      { id: "h2", argsJson: "[1, 10]", expectedJson: "1", displayInput: "single row", displayExpected: "1" },
      { id: "h3", argsJson: "[10, 1]", expectedJson: "1", displayInput: "single column", displayExpected: "1" },
      { id: "h4", argsJson: "[4, 4]", expectedJson: "20", displayInput: "4x4 grid", displayExpected: "20" },
      { id: "h5", argsJson: "[5, 5]", expectedJson: "70", displayInput: "5x5 grid", displayExpected: "70" },
      { id: "h6", argsJson: "[7, 3]", expectedJson: "28", displayInput: "symmetry 7x3 == 3x7", displayExpected: "28" },
      { id: "h7", argsJson: "[10, 10]", expectedJson: "48620", displayInput: "10x10 grid", displayExpected: "48620" },
    ],
  },
  {
    id: 147,
    slug: "longest-increasing-subseq",
    difficulty: "medium",
    category: "dp",
    functionName: "length_of_lis",
    title: {
      uz: "Eng uzun qat'iy o'suvchi qism ketma-ketlik (LIS)",
      ru: "Наибольшая возрастающая подпоследовательность (LIS)",
      en: "Longest Increasing Subsequence",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` berilgan. Qat'iy o'suvchi eng uzun qism ketma-ketlik (elementlar uzluksiz bo'lishi shart emas) uzunligini `O(n log n)` vaqtda toping.",
      ru: "Дан список целых чисел `nums`. Найдите длину самой длинной строго возрастающей подпоследовательности за `O(n log n)`.",
      en: "Given integer list `nums`, return the length of the longest strictly increasing subsequence (not necessarily contiguous) in `O(n log n)` time.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^9 <= nums[i] <= 10^9",
      ru: "0 <= len(nums) <= 10^4, -10^9 <= nums[i] <= 10^9",
      en: "0 <= len(nums) <= 10^4, -10^9 <= nums[i] <= 10^9",
    },
    starterCode: `from bisect import bisect_left

def length_of_lis(nums):
    # Patience sorting tails array with bisect_left
    pass
`,
    editorialMeta: {
      patternTag: "dp-lis-patience-bs",
      inspiredConcepts: ["leetcode:longest-increasing-subsequence", "cses:increasing-subsequence"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[10, 9, 2, 5, 3, 7, 101, 18]]", expectedJson: "4", displayInput: "nums=[10,9,2,5,3,7,101,18]", displayExpected: "4" },
      { id: "s2", argsJson: "[[0, 1, 0, 3, 2, 3]]", expectedJson: "4", displayInput: "nums=[0,1,0,3,2,3]", displayExpected: "4" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[9]]", expectedJson: "1", displayInput: "single item", displayExpected: "1" },
      { id: "h3", argsJson: "[[7, 7, 7, 7]]", expectedJson: "1", displayInput: "equal values strictly increasing", displayExpected: "1" },
      { id: "h4", argsJson: "[[5, 4, 3, 2, 1]]", expectedJson: "1", displayInput: "strictly decreasing", displayExpected: "1" },
      { id: "h5", argsJson: "[[-10, -5, -8, -3, 0, -2, 4]]", expectedJson: "5", displayInput: "negatives -10,-8,-3,0,4", displayExpected: "5" },
      { id: "h6", argsJson: "[[1, 3, 6, 7, 9, 4, 10, 5, 6]]", expectedJson: "6", displayInput: "multiple branches", displayExpected: "6" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 5000 }, (_, i) => i)]), expectedJson: "5000", displayInput: "already ascending 5000", displayExpected: "5000" },
    ],
  },
  {
    id: 148,
    slug: "longest-common-subseq",
    difficulty: "medium",
    category: "dp",
    functionName: "lcs_length",
    title: {
      uz: "Eng uzun umumiy qism ketma-ketlik (LCS)",
      ru: "Наибольшая общая подпоследовательность (LCS)",
      en: "Longest Common Subsequence",
    },
    statement: {
      uz: "Ikki satr `a` va `b` berilgan. Ikkala satrda ham bir xil nisbiy tartibda uchraydigan eng uzun umumiy qism ketma-ketlik uzunligini 2D DP yordamida `O(m * n)` vaqtda toping.",
      ru: "Даны две строки `a` и `b`. Найдите длину их наибольшей общей подпоследовательности с помощью 2D DP за `O(m * n)`.",
      en: "Given strings `a` and `b`, return the length of their longest common subsequence using 2D DP in `O(m * n)` time.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 500",
      ru: "0 <= len(a), len(b) <= 500",
      en: "0 <= len(a), len(b) <= 500",
    },
    starterCode: `def lcs_length(a, b):
    # Classic 2D table dp[i][j] for prefixes a[:i] and b[:j]
    pass
`,
    editorialMeta: {
      patternTag: "dp-2d-string-lcs",
      inspiredConcepts: ["leetcode:longest-common-subsequence", "algomaster:2d-dp"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: '["abcde", "ace"]', expectedJson: "3", displayInput: 'a="abcde", b="ace"', displayExpected: "3" },
      { id: "s2", argsJson: '["abc", "def"]', expectedJson: "0", displayInput: "no common chars", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", "abc"]', expectedJson: "0", displayInput: "empty first string", displayExpected: "0" },
      { id: "h2", argsJson: '["abc", ""]', expectedJson: "0", displayInput: "empty second string", displayExpected: "0" },
      { id: "h3", argsJson: '["algouz", "algouz"]', expectedJson: "6", displayInput: "identical strings", displayExpected: "6" },
      { id: "h4", argsJson: '["aggtab", "gxtxayb"]', expectedJson: "4", displayInput: "classic LCS gtab", displayExpected: "4" },
      { id: "h5", argsJson: '["aaaaaa", "aaa"]', expectedJson: "3", displayInput: "repeated characters", displayExpected: "3" },
      { id: "h6", argsJson: '["bl", "yby"]', expectedJson: "1", displayInput: "short asymmetric", displayExpected: "1" },
      { id: "h7", argsJson: '["oxcpqrsvwf", "shmtulqrypy"]', expectedJson: "2", displayInput: "sparse matches q, r", displayExpected: "2" },
    ],
  },
  {
    id: 149,
    slug: "partition-equal-subset",
    difficulty: "medium",
    category: "dp",
    functionName: "can_partition_equal",
    title: {
      uz: "Teng yig'indili ikki qismga bo'lish",
      ru: "Разбиение на два равных подмножества",
      en: "Partition Equal Subset Sum",
    },
    statement: {
      uz: "Musbat butun sonlar `nums` berilgan. Elementlarni yig'indisi bir-biriga teng bo'lgan ikki qismga bo'lish mumkin bo'lsa `True`, aks holda `False` qaytaring (0/1 Knapsack DP).",
      ru: "Дан список положительных чисел `nums`. Верните `True`, если его можно разбить на два подмножества с равной суммой (0/1 рюкзак).",
      en: "Given positive integers `nums`, return `True` if it can be partitioned into two subsets with equal sum using 0/1 subset-sum DP.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 200, 1 <= nums[i] <= 100",
      ru: "0 <= len(nums) <= 200, 1 <= nums[i] <= 100",
      en: "0 <= len(nums) <= 200, 1 <= nums[i] <= 100",
    },
    starterCode: `def can_partition_equal(nums):
    # Check total % 2 == 0, then 0/1 subset sum to total // 2
    pass
`,
    editorialMeta: {
      patternTag: "dp-01-subset-sum",
      inspiredConcepts: ["leetcode:partition-equal-subset-sum", "cses:money-sums"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 5, 11, 5]]", expectedJson: "true", displayInput: "nums=[1,5,11,5]", displayExpected: "True" },
      { id: "s2", argsJson: "[[1, 2, 3, 5]]", expectedJson: "false", displayInput: "odd total 11", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "true", displayInput: "empty partitions to 0/0", displayExpected: "True" },
      { id: "h2", argsJson: "[[4]]", expectedJson: "false", displayInput: "single element", displayExpected: "False" },
      { id: "h3", argsJson: "[[2, 2, 1, 1]]", expectedJson: "true", displayInput: "balanced pairs", displayExpected: "True" },
      { id: "h4", argsJson: "[[1, 2, 5]]", expectedJson: "false", displayInput: "even sum 8, no subset=4", displayExpected: "False" },
      { id: "h5", argsJson: "[[3, 3, 3, 4, 5]]", expectedJson: "true", displayInput: "3+3+3 == 4+5", displayExpected: "True" },
      { id: "h6", argsJson: "[[100, 100, 100, 100, 100, 100]]", expectedJson: "true", displayInput: "six equal 100s", displayExpected: "True" },
      { id: "h7", argsJson: "[[2, 2, 3, 5]]", expectedJson: "false", displayInput: "even sum 12, impossible", displayExpected: "False" },
    ],
  },
  {
    id: 150,
    slug: "knapsack-max-value",
    difficulty: "medium",
    category: "dp",
    functionName: "zero_one_knapsack",
    title: {
      uz: "0/1 Ryukzak — maksimal qiymat",
      ru: "Рюкзак 0/1 — максимальная ценность",
      en: "0/1 Knapsack Maximum Value",
    },
    statement: {
      uz: "Har bir buyumning vazni `weights[i]` va qiymati `values[i]` hamda ryukzak sig'imi `cap` berilgan. Har bir buyumdan ko'pi bilan bir marta olib, umumiy vazni `<= cap` bo'ladigan maksimal qiymatni 1D DP yordamida qaytaring.",
      ru: "Даны веса `weights[i]`, ценности `values[i]` и вместимость рюкзака `cap`. Каждый предмет можно взять не более одного раза. Найдите максимальную ценность с весом `<= cap` (1D DP).",
      en: "Given item `weights`, `values`, and knapsack capacity `cap`, pick each item at most once to maximize total value within weight `cap` using 1D reverse-capacity DP.",
    },
    constraints: {
      uz: "0 <= len(weights) == len(values) <= 200, 0 <= cap <= 2000",
      ru: "0 <= len(weights) == len(values) <= 200, 0 <= cap <= 2000",
      en: "0 <= len(weights) == len(values) <= 200, 0 <= cap <= 2000",
    },
    starterCode: `def zero_one_knapsack(weights, values, cap):
    # Iterate capacity downward from cap to w so each item is used once
    pass
`,
    editorialMeta: {
      patternTag: "dp-01-knapsack-1d",
      inspiredConcepts: ["cses:book-shop", "algomaster:knapsack"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 3, 4, 5], [1, 4, 5, 7], 7]", expectedJson: "9", displayInput: "cap=7 -> w=3+4, v=4+5=9", displayExpected: "9" },
      { id: "s2", argsJson: "[[10, 20, 30], [60, 100, 120], 50]", expectedJson: "220", displayInput: "greedy ratio fails: 20+30=220", displayExpected: "220" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], [], 10]", expectedJson: "0", displayInput: "no items", displayExpected: "0" },
      { id: "h2", argsJson: "[[2, 3], [5, 8], 0]", expectedJson: "0", displayInput: "zero capacity", displayExpected: "0" },
      { id: "h3", argsJson: "[[10, 12], [100, 200], 5]", expectedJson: "0", displayInput: "all items too heavy", displayExpected: "0" },
      { id: "h4", argsJson: "[[2, 2, 2], [10, 10, 10], 4]", expectedJson: "20", displayInput: "at most 2 of 3 items", displayExpected: "20" },
      { id: "h5", argsJson: "[[5], [42], 5]", expectedJson: "42", displayInput: "exact single fit", displayExpected: "42" },
      { id: "h6", argsJson: "[[4, 8, 5, 3], [5, 12, 8, 1], 10]", expectedJson: "13", displayInput: "picks 5+8=13", displayExpected: "13" },
      { id: "h7", argsJson: "[[1, 2, 3, 4], [10, 15, 40, 50], 6]", expectedJson: "65", displayInput: "picks 2+4 -> 15+50=65", displayExpected: "65" },
    ],
  },
];
