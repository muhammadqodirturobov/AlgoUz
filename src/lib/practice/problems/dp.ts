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
];
