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
];
