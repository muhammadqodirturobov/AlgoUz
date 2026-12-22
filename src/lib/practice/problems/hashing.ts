import type { PracticeProblem } from "../types";

export const HASHING_PROBLEMS: PracticeProblem[] = [
  {
    id: 5,
    slug: "first-unique-char",
    difficulty: "easy",
    category: "hashing",
    functionName: "first_unique_char",
    title: {
      uz: "Birinchi takrorlanmas belgi",
      ru: "Первый уникальный символ",
      en: "First Unique Character Index",
    },
    statement: {
      uz: "`s` satrida faqat bir marta uchraydigan birinchi belgining indeksini qaytaring. Agar bunday belgi bo'lmasa, `-1` qaytaring.",
      ru: "Верните индекс первого неповторяющегося символа в строке `s`. Если такого символа нет, верните `-1`.",
      en: "Return the index of the first non-repeating character in string `s`. If none exists, return `-1`.",
    },
    constraints: {
      uz: "1 <= len(s) <= 10^4",
      ru: "1 <= len(s) <= 10^4",
      en: "1 <= len(s) <= 10^4",
    },
    starterCode: `def first_unique_char(s):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: '["algouzlab"]',
        expectedJson: "2",
        displayInput: 's = "algouzlab"',
        displayExpected: "2",
        explanation: {
          uz: "'g' 2-indeksda va boshqa takrorlanmaydi.",
          ru: "Символ 'g' на индексе 2 не повторяется.",
          en: "'g' at index 2 appears only once.",
        },
      },
      {
        id: "s2",
        argsJson: '["aabbcc"]',
        expectedJson: "-1",
        displayInput: 's = "aabbcc"',
        displayExpected: "-1",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: '["z"]',
        expectedJson: "0",
        displayInput: 's = "z"',
        displayExpected: "0",
      },
      {
        id: "h2",
        argsJson: '["loveleetcode"]',
        expectedJson: "2",
        displayInput: 's = "loveleetcode"',
        displayExpected: "2",
      },
      {
        id: "h3",
        argsJson: JSON.stringify(["a".repeat(500) + "b" + "a".repeat(500)]),
        expectedJson: "500",
        displayInput: 's = "a"*500 + "b" + "a"*500',
        displayExpected: "500",
      },
    ],
  },
  {
    id: 6,
    slug: "two-sum-indices",
    difficulty: "easy",
    category: "hashing",
    functionName: "two_sum",
    title: {
      uz: "Ikki son yig'indisi (Two Sum)",
      ru: "Сумма двух чисел (Two Sum)",
      en: "Two Sum Indices",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va `target` berilgan. Yig'indisi `target` ga teng bo'ladigan ikkita har xil elementning indekslarini `[i, j]` ko'rinishida qaytaring (`i < j`). Aniq bitta yechim mavjud.",
      ru: "Дан список целых чисел `nums` и число `target`. Верните индексы `[i, j]` (`i < j`) двух различных элементов, сумма которых равна `target`. Гарантируется ровно одно решение.",
      en: "Given an integer list `nums` and `target`, return the indices `[i, j]` (`i < j`) of the two distinct elements that add up to `target`. Exactly one solution is guaranteed.",
    },
    constraints: {
      uz: "2 <= len(nums) <= 10^4",
      ru: "2 <= len(nums) <= 10^4",
      en: "2 <= len(nums) <= 10^4",
    },
    starterCode: `def two_sum(nums, target):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[2, 7, 11, 15], 9]",
        expectedJson: "[0, 1]",
        displayInput: "nums = [2, 7, 11, 15], target = 9",
        displayExpected: "[0, 1]",
      },
      {
        id: "s2",
        argsJson: "[[3, 2, 4], 6]",
        expectedJson: "[1, 2]",
        displayInput: "nums = [3, 2, 4], target = 6",
        displayExpected: "[1, 2]",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[3, 3], 6]",
        expectedJson: "[0, 1]",
        displayInput: "nums = [3, 3], target = 6",
        displayExpected: "[0, 1]",
      },
      {
        id: "h2",
        argsJson: "[[-4, -1, 0, 5, 9], 4]",
        expectedJson: "[1, 3]",
        displayInput: "nums = [-4, -1, 0, 5, 9], target = 4",
        displayExpected: "[1, 3]",
      },
      {
        id: "h3",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i), 3997]),
        expectedJson: "[1998, 1999]",
        displayInput: "nums = [0, 1, ..., 1999], target = 3997",
        displayExpected: "[1998, 1999]",
      },
    ],
  },
  {
    id: 16,
    slug: "subarray-sum-equals-k",
    difficulty: "hard",
    category: "hashing",
    functionName: "subarray_sum_k",
    title: {
      uz: "Yig'indisi K ga teng qism massivlar soni",
      ru: "Количество подмассивов с суммой K",
      en: "Subarray Sum Equals K",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` (manfiy sonlar ham bo'lishi mumkin) va `k` berilgan. Yig'indisi `k` ga teng bo'lgan barcha uzluksiz qism massivlar sonini qaytaring.",
      ru: "Дан список целых чисел `nums` (могут быть отрицательные) и число `k`. Верните общее количество непрерывных подмассивов, сумма элементов которых равна `k`.",
      en: "Given an integer list `nums` (may include negatives) and integer `k`, return the total number of contiguous subarrays whose sum equals `k`.",
    },
    constraints: {
      uz: "1 <= len(nums) <= 10^4",
      ru: "1 <= len(nums) <= 10^4",
      en: "1 <= len(nums) <= 10^4",
    },
    starterCode: `def subarray_sum_k(nums, k):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[1, 1, 1], 2]",
        expectedJson: "2",
        displayInput: "nums = [1, 1, 1], k = 2",
        displayExpected: "2",
      },
      {
        id: "s2",
        argsJson: "[[1, 2, 3, -2, 2], 3]",
        expectedJson: "4",
        displayInput: "nums = [1, 2, 3, -2, 2], k = 3",
        displayExpected: "4",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[0, 0, 0], 0]",
        expectedJson: "6",
        displayInput: "nums = [0, 0, 0], k = 0",
        displayExpected: "6",
      },
      {
        id: "h2",
        argsJson: "[[-1, -1, 1], 0]",
        expectedJson: "1",
        displayInput: "nums = [-1, -1, 1], k = 0",
        displayExpected: "1",
      },
      {
        id: "h3",
        argsJson: "[[1, -1, 1, -1], 0]",
        expectedJson: "4",
        displayInput: "nums = [1, -1, 1, -1], k = 0",
        displayExpected: "4",
      },
      {
        id: "h4",
        argsJson: "[[5], 5]",
        expectedJson: "1",
        displayInput: "nums = [5], k = 5",
        displayExpected: "1",
      },
      {
        id: "h5",
        argsJson: "[[5], 3]",
        expectedJson: "0",
        displayInput: "nums = [5], k = 3",
        displayExpected: "0",
      },
    ],
  },
];
