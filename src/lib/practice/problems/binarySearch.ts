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
];
