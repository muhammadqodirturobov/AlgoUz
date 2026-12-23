import type { PracticeProblem } from "../types";

export const SLIDING_WINDOW_PROBLEMS: PracticeProblem[] = [
  {
    id: 12,
    slug: "longest-unique-substring",
    difficulty: "medium",
    category: "slidingWindow",
    functionName: "longest_unique_substring",
    title: {
      uz: "Takrorlanmas belgili eng uzun qism satr",
      ru: "Самая длинная подстрока без повторов",
      en: "Longest Substring Without Repeating Characters",
    },
    statement: {
      uz: "`s` satri berilgan. Birorta ham belgisi takrorlanmaydigan eng uzun uzluksiz qism satr uzunligini qaytaring.",
      ru: "Дана строка `s`. Найдите длину самой длинной непрерывной подстроки без повторяющихся символов.",
      en: "Given a string `s`, return the length of the longest contiguous substring without duplicate characters.",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def longest_unique_substring(s):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: '["abcabcbb"]',
        expectedJson: "3",
        displayInput: 's = "abcabcbb"',
        displayExpected: "3",
      },
      {
        id: "s2",
        argsJson: '["pwwkew"]',
        expectedJson: "3",
        displayInput: 's = "pwwkew"',
        displayExpected: "3",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: '[""]',
        expectedJson: "0",
        displayInput: 's = ""',
        displayExpected: "0",
      },
      {
        id: "h2",
        argsJson: '["bbbbb"]',
        expectedJson: "1",
        displayInput: 's = "bbbbb"',
        displayExpected: "1",
      },
      {
        id: "h3",
        argsJson: '["abba"]',
        expectedJson: "2",
        displayInput: 's = "abba"',
        displayExpected: "2",
      },
      {
        id: "h4",
        argsJson: '["dvdf"]',
        expectedJson: "3",
        displayInput: 's = "dvdf"',
        displayExpected: "3",
      },
      {
        id: "h5",
        argsJson: JSON.stringify(["abcdefghij".repeat(200) + "kl"]),
        expectedJson: "12",
        displayInput: 's = "abcdefghij" * 200 + "kl"',
        displayExpected: "12",
      },
    ],
  },
  {
    id: 63,
    slug: "max-window-sum-k",
    difficulty: "easy",
    category: "slidingWindow",
    functionName: "max_sum_window",
    title: {
      uz: "Uzunligi K bo'lgan eng katta oyna yig'indisi",
      ru: "Максимальная сумма окна длины K",
      en: "Maximum Window Sum of Size K",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va `k` soni berilgan. Uzunligi aynan `k` ga teng uzluksiz qism massivlarning eng katta yig'indisini qaytaring. Agar `k <= 0` yoki `k > len(nums)` bo'lsa `0` qaytaring.",
      ru: "Дан список целых чисел `nums` и число `k`. Найдите максимальную сумму непрерывного подмассива длины ровно `k`. Если `k <= 0` или `k > len(nums)`, верните `0`.",
      en: "Given an integer list `nums` and window size `k`, return the maximum sum of any contiguous subarray of length `k` (`0` if `k <= 0` or `k > len(nums)`).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
      ru: "0 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
      en: "0 <= len(nums) <= 10^4, -10^5 <= nums[i] <= 10^5",
    },
    starterCode: `def max_sum_window(nums, k):
    # Write your solution using fixed sliding window
    pass
`,
    editorialMeta: {
      patternTag: "fixed-window-sum",
      inspiredConcepts: ["algomaster:fixed-sliding-window", "leetcode:max-avg-subarray"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 1, 5, 1, 3, 2], 3]", expectedJson: "9", displayInput: "nums = [2,1,5,1,3,2], k = 3", displayExpected: "9" },
      { id: "s2", argsJson: "[[-5, -2, -8, -1], 2]", expectedJson: "-7", displayInput: "nums = [-5,-2,-8,-1], k = 2", displayExpected: "-7" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 3]", expectedJson: "0", displayInput: "nums = [], k = 3", displayExpected: "0" },
      { id: "h2", argsJson: "[[1, 2], 5]", expectedJson: "0", displayInput: "nums = [1, 2], k = 5", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 2, 3], 0]", expectedJson: "0", displayInput: "nums = [1, 2, 3], k = 0", displayExpected: "0" },
      { id: "h4", argsJson: "[[7, 2, 9], 1]", expectedJson: "9", displayInput: "nums = [7, 2, 9], k = 1", displayExpected: "9" },
      { id: "h5", argsJson: "[[4, -1, 2], 3]", expectedJson: "5", displayInput: "nums = [4, -1, 2], k = 3", displayExpected: "5" },
      { id: "h6", argsJson: "[[-10, -20, -30], 2]", expectedJson: "-30", displayInput: "all negatives", displayExpected: "-30" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i % 10), 50]),
        expectedJson: "225",
        displayInput: "repeating 0..9 (len 2000), k = 50",
        displayExpected: "225",
      },
    ],
  },
  {
    id: 64,
    slug: "count-threshold-windows",
    difficulty: "easy",
    category: "slidingWindow",
    functionName: "count_avg_at_least",
    title: {
      uz: "O'rtacha qiymati chegaradan yuqori oynalar",
      ru: "Окна со средним значением не ниже порога",
      en: "Windows Meeting Average Threshold",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums`, oyna uzunligi `k` va `threshold` soni berilgan. Uzunligi `k` ga teng va o'rtacha qiymati `>= threshold` bo'lgan uzluksiz oynalar sonini qaytaring (`k <= 0` yoki `k > len(nums)` bo'lsa `0`).",
      ru: "Дан список целых чисел `nums`, длина окна `k` и порог `threshold`. Посчитайте число непрерывных окон длины `k`, среднее значение которых `>= threshold`.",
      en: "Given integer list `nums`, window size `k`, and `threshold`, return how many contiguous subarrays of length `k` have average `>= threshold` (`0` if `k <= 0` or `k > len(nums)`).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^5 <= nums[i], threshold <= 10^5",
      ru: "0 <= len(nums) <= 10^4, -10^5 <= nums[i], threshold <= 10^5",
      en: "0 <= len(nums) <= 10^4, -10^5 <= nums[i], threshold <= 10^5",
    },
    starterCode: `def count_avg_at_least(nums, k, threshold):
    # Write your solution avoiding float division
    pass
`,
    editorialMeta: {
      patternTag: "fixed-window-threshold",
      inspiredConcepts: ["algomaster:fixed-sliding-window", "leetcode:subarrays-threshold"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 2, 2, 2, 5, 5, 5, 8], 3, 4]", expectedJson: "3", displayInput: "nums = [2,2,2,2,5,5,5,8], k = 3, threshold = 4", displayExpected: "3" },
      { id: "s2", argsJson: "[[11, 13, 17, 23, 29, 31], 3, 20]", expectedJson: "2", displayInput: "nums = [11,13,17,23,29,31], k = 3, threshold = 20", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 2, 0]", expectedJson: "0", displayInput: "empty nums", displayExpected: "0" },
      { id: "h2", argsJson: "[[5, 5], 3, 1]", expectedJson: "0", displayInput: "k > len(nums)", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 2, 3], 0, 1]", expectedJson: "0", displayInput: "k = 0", displayExpected: "0" },
      { id: "h4", argsJson: "[[4, 4, 4], 3, 4]", expectedJson: "1", displayInput: "exact threshold match", displayExpected: "1" },
      { id: "h5", argsJson: "[[1, 2, 3], 3, 3]", expectedJson: "0", displayInput: "average 2 < 3", displayExpected: "0" },
      { id: "h6", argsJson: "[[-2, -2, -2, 6], 2, -2]", expectedJson: "3", displayInput: "negative threshold", displayExpected: "3" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i), 10, 500]),
        expectedJson: "495",
        displayInput: "nums = [0..999], k = 10, threshold = 500",
        displayExpected: "495",
      },
    ],
  },
  {
    id: 65,
    slug: "max-vowels-in-window",
    difficulty: "easy",
    category: "slidingWindow",
    functionName: "max_vowels_window",
    title: {
      uz: "Uzunligi K qism satrdagi eng ko'p unlilar",
      ru: "Максимум гласных в подстроке длины K",
      en: "Maximum Vowels in Window",
    },
    statement: {
      uz: "`s` satri va `k` butun soni berilgan. Uzunligi `k` ga teng har qanday uzluksiz qism satrda uchrashi mumkin bo'lgan ingliz unli harflari (`a, e, i, o, u`, katta/kichik) maksimal sonini qaytaring (`k <= 0` yoki `k > len(s)` bo'lsa `0`).",
      ru: "Дана строка `s` и число `k`. Найдите максимальное число гласных букв (`a, e, i, o, u`, без учёта регистра) в любой непрерывной подстроке длины `k`.",
      en: "Given string `s` and window size `k`, return the maximum number of English vowels (`a, e, i, o, u`, case-insensitive) in any contiguous substring of length `k` (`0` if `k <= 0` or `k > len(s)`).",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def max_vowels_window(s, k):
    # Write your solution using fixed sliding window
    pass
`,
    editorialMeta: {
      patternTag: "fixed-window-count",
      inspiredConcepts: ["leetcode:max-vowels-substring", "algomaster:fixed-sliding-window"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: '["abciiidef", 3]', expectedJson: "3", displayInput: 's = "abciiidef", k = 3', displayExpected: "3" },
      { id: "s2", argsJson: '["AlgoUZLab", 4]', expectedJson: "2", displayInput: 's = "AlgoUZLab", k = 4', displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", 2]', expectedJson: "0", displayInput: 's = "", k = 2', displayExpected: "0" },
      { id: "h2", argsJson: '["ae", 5]', expectedJson: "0", displayInput: "k > len(s)", displayExpected: "0" },
      { id: "h3", argsJson: '["rhythm", 3]', expectedJson: "0", displayInput: "no vowels", displayExpected: "0" },
      { id: "h4", argsJson: '["AEIOU", 5]', expectedJson: "5", displayInput: "all uppercase vowels", displayExpected: "5" },
      { id: "h5", argsJson: '["leetcode", 3]', expectedJson: "2", displayInput: 's = "leetcode", k = 3', displayExpected: "2" },
      { id: "h6", argsJson: '["a", 1]', expectedJson: "1", displayInput: "single vowel", displayExpected: "1" },
      {
        id: "h7",
        argsJson: JSON.stringify(["b".repeat(1000) + "aeiou" + "b".repeat(1000), 5]),
        expectedJson: "5",
        displayInput: "5 vowels surrounded by 2000 consonants",
        displayExpected: "5",
      },
    ],
  },
  {
    id: 66,
    slug: "min-subarray-sum-ge",
    difficulty: "medium",
    category: "slidingWindow",
    functionName: "min_length_subarray_sum",
    title: {
      uz: "Yig'indisi maqsaddan katta eng qisqa qism massiv",
      ru: "Минимальная длина подмассива с суммой >= target",
      en: "Shortest Subarray Meeting Target Sum",
    },
    statement: {
      uz: "Musbat butun sonlardan iborat `nums` ro'yxati va musbat `target` berilgan. Yig'indisi `>= target` bo'lgan eng qisqa uzluksiz qism massiv uzunligini `O(n)` vaqtda qaytaring. Bunday qism massiv bo'lmasa `0` qaytaring.",
      ru: "Дан список положительных целых чисел `nums` и положительное число `target`. Верните минимальную длину непрерывного подмассива с суммой `>= target` за `O(n)`, либо `0`, если такого нет.",
      en: "Given positive integers `nums` and positive `target`, return the minimum length of a contiguous subarray whose sum is `>= target` in `O(n)` time, or `0` if none exists.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, 1 <= nums[i] <= 10^4",
      ru: "0 <= len(nums) <= 10^4, 1 <= nums[i] <= 10^4",
      en: "0 <= len(nums) <= 10^4, 1 <= nums[i] <= 10^4",
    },
    starterCode: `def min_length_subarray_sum(nums, target):
    # Write your solution using variable sliding window
    pass
`,
    editorialMeta: {
      patternTag: "variable-window-shrink",
      inspiredConcepts: ["algomaster:variable-sliding-window", "leetcode:min-size-subarray-sum"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 3, 1, 2, 4, 3], 7]", expectedJson: "2", displayInput: "nums = [2,3,1,2,4,3], target = 7", displayExpected: "2" },
      { id: "s2", argsJson: "[[1, 1, 1, 1], 10]", expectedJson: "0", displayInput: "nums = [1,1,1,1], target = 10", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 5]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[4], 4]", expectedJson: "1", displayInput: "single exact match", displayExpected: "1" },
      { id: "h3", argsJson: "[[1, 4, 4], 4]", expectedJson: "1", displayInput: "single >= match", displayExpected: "1" },
      { id: "h4", argsJson: "[[5, 1, 3, 5, 10, 7, 4, 9, 2, 8], 15]", expectedJson: "2", displayInput: "nums len 10, target 15", displayExpected: "2" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5], 15]", expectedJson: "5", displayInput: "entire array required", displayExpected: "5" },
      { id: "h6", argsJson: "[[1, 1, 1, 1, 1, 10], 10]", expectedJson: "1", displayInput: "winner at end", displayExpected: "1" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array(2000).fill(1), 1500]),
        expectedJson: "1500",
        displayInput: "[1]*2000, target = 1500",
        displayExpected: "1500",
      },
    ],
  },
  {
    id: 67,
    slug: "max-consecutive-ones-flips",
    difficulty: "medium",
    category: "slidingWindow",
    functionName: "longest_ones_with_flips",
    title: {
      uz: "Ko'pi bilan K ta 0 ni almashtirib eng uzun 1 lar",
      ru: "Максимум единиц при замене до K нулей",
      en: "Longest Ones With K Flips",
    },
    statement: {
      uz: "Faqat `0` va `1` lardan iborat `bits` ro'yxati hamda `k` soni berilgan. Ko'pi bilan `k` ta `0` ni `1` ga almashtirish orqali hosil qilish mumkin bo'lgan eng uzun uzluksiz `1` lar ketma-ketligi uzunligini qaytaring.",
      ru: "Дан бинарный список `bits` (`0` и `1`) и число `k`. Найдите максимальную длину непрерывного отрезка из единиц, если разрешено заменить не более `k` нулей на единицы.",
      en: "Given a binary list `bits` and integer `k`, return the length of the longest contiguous subarray of `1`s achievable by flipping at most `k` zeros.",
    },
    constraints: {
      uz: "0 <= len(bits) <= 10^4, 0 <= k <= len(bits)",
      ru: "0 <= len(bits) <= 10^4, 0 <= k <= len(bits)",
      en: "0 <= len(bits) <= 10^4, 0 <= k <= len(bits)",
    },
    starterCode: `def longest_ones_with_flips(bits, k):
    # Write your solution using sliding window
    pass
`,
    editorialMeta: {
      patternTag: "variable-window-budget",
      inspiredConcepts: ["algomaster:sliding-window-flips", "leetcode:max-consecutive-ones-iii"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2]", expectedJson: "6", displayInput: "bits = [1,1,1,0,0,0,1,1,1,1,0], k = 2", displayExpected: "6" },
      { id: "s2", argsJson: "[[0, 0, 0], 0]", expectedJson: "0", displayInput: "bits = [0,0,0], k = 0", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 2]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[0, 0, 0], 3]", expectedJson: "3", displayInput: "flip all zeros", displayExpected: "3" },
      { id: "h3", argsJson: "[[1, 1, 1, 1], 0]", expectedJson: "4", displayInput: "all ones, k = 0", displayExpected: "4" },
      { id: "h4", argsJson: "[[0, 1, 0, 1, 0, 1], 1]", expectedJson: "3", displayInput: "alternating, k = 1", displayExpected: "3" },
      { id: "h5", argsJson: "[[1, 0, 1, 0, 1, 0, 1], 2]", expectedJson: "5", displayInput: "alternating, k = 2", displayExpected: "5" },
      { id: "h6", argsJson: "[[0], 1]", expectedJson: "1", displayInput: "single zero flipped", displayExpected: "1" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => (i % 5 === 0 ? 0 : 1)), 4]),
        expectedJson: "24",
        displayInput: "zero every 5th element, k = 4",
        displayExpected: "24",
      },
    ],
  },
  {
    id: 68,
    slug: "longest-k-distinct-chars",
    difficulty: "medium",
    category: "slidingWindow",
    functionName: "longest_k_distinct",
    title: {
      uz: "Ko'pi bilan K noyob belgili eng uzun qism satr",
      ru: "Самая длинная подстрока с не более K различными символами",
      en: "Longest Substring with K Distinct",
    },
    statement: {
      uz: "`s` satri va `k` butun soni berilgan. Ko'pi bilan `k` ta har xil belgini o'z ichiga oladigan eng uzun uzluksiz qism satr uzunligini qaytaring (`k <= 0` bo'lsa `0`).",
      ru: "Дана строка `s` и число `k`. Найдите длину самой длинной непрерывной подстроки, содержащей не более `k` различных символов (`0` при `k <= 0`).",
      en: "Given string `s` and integer `k`, return the length of the longest contiguous substring containing at most `k` distinct characters (`0` if `k <= 0`).",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def longest_k_distinct(s, k):
    # Write your solution using sliding window + frequency map
    pass
`,
    editorialMeta: {
      patternTag: "variable-window-distinct",
      inspiredConcepts: ["algomaster:sliding-window-k-distinct", "leetcode:k-distinct-substring"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: '["eceba", 2]', expectedJson: "3", displayInput: 's = "eceba", k = 2', displayExpected: "3" },
      { id: "s2", argsJson: '["aa", 1]', expectedJson: "2", displayInput: 's = "aa", k = 1', displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", 2]', expectedJson: "0", displayInput: 's = "", k = 2', displayExpected: "0" },
      { id: "h2", argsJson: '["abc", 0]', expectedJson: "0", displayInput: "k = 0", displayExpected: "0" },
      { id: "h3", argsJson: '["abc", 5]', expectedJson: "3", displayInput: "k > distinct count", displayExpected: "3" },
      { id: "h4", argsJson: '["abaccc", 2]', expectedJson: "4", displayInput: 's = "abaccc", k = 2', displayExpected: "4" },
      { id: "h5", argsJson: '["aabbccdd", 2]', expectedJson: "4", displayInput: 's = "aabbccdd", k = 2', displayExpected: "4" },
      { id: "h6", argsJson: '["abcabc", 1]', expectedJson: "1", displayInput: "k = 1", displayExpected: "1" },
      {
        id: "h7",
        argsJson: JSON.stringify(["a".repeat(500) + "b".repeat(500) + "c".repeat(100), 2]),
        expectedJson: "1000",
        displayInput: "a*500 + b*500 + c*100, k = 2",
        displayExpected: "1000",
      },
    ],
  },
  {
    id: 69,
    slug: "has-anagram-window",
    difficulty: "medium",
    category: "slidingWindow",
    functionName: "contains_permutation",
    title: {
      uz: "Matnda anagramma oynasi bormi?",
      ru: "Содержит ли строка перестановку шаблона",
      en: "Contains Permutation Window",
    },
    statement: {
      uz: "Kichik lotin harflaridan iborat `pattern` va `text` satrlari berilgan. Agar `text` ning birorta uzluksiz qism satri `pattern` ning anagrammasi (permutatsiyasi) bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Даны строки `pattern` и `text` из строчных латинских букв. Верните `True`, если некоторая непрерывная подстрока `text` является перестановкой (анаграммой) `pattern`, иначе `False`.",
      en: "Given lowercase strings `pattern` and `text`, return `True` if any contiguous substring of `text` is a permutation (anagram) of `pattern`; otherwise return `False`.",
    },
    constraints: {
      uz: "0 <= len(pattern), len(text) <= 10^4",
      ru: "0 <= len(pattern), len(text) <= 10^4",
      en: "0 <= len(pattern), len(text) <= 10^4",
    },
    starterCode: `def contains_permutation(pattern, text):
    # Write your solution using fixed sliding window
    pass
`,
    editorialMeta: {
      patternTag: "fixed-window-frequency",
      inspiredConcepts: ["algomaster:permutation-in-string", "leetcode:permutation-in-string"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: '["ab", "eidbaooo"]', expectedJson: "true", displayInput: 'pattern = "ab", text = "eidbaooo"', displayExpected: "True" },
      { id: "s2", argsJson: '["ab", "eidboaoo"]', expectedJson: "false", displayInput: 'pattern = "ab", text = "eidboaoo"', displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", "abc"]', expectedJson: "true", displayInput: "empty pattern", displayExpected: "True" },
      { id: "h2", argsJson: '["abc", "ab"]', expectedJson: "false", displayInput: "pattern longer than text", displayExpected: "False" },
      { id: "h3", argsJson: '["adc", "dcda"]', expectedJson: "true", displayInput: 'pattern = "adc", text = "dcda"', displayExpected: "True" },
      { id: "h4", argsJson: '["a", "a"]', expectedJson: "true", displayInput: "exact single match", displayExpected: "True" },
      { id: "h5", argsJson: '["aab", "aba"]', expectedJson: "true", displayInput: "full-length anagram", displayExpected: "True" },
      { id: "h6", argsJson: '["abc", "bbbca"]', expectedJson: "true", displayInput: "match at tail", displayExpected: "True" },
      { id: "h7", argsJson: '["xyz", "abcabcabc"]', expectedJson: "false", displayInput: "no match", displayExpected: "False" },
    ],
  },
  {
    id: 70,
    slug: "sliding-window-maximums",
    difficulty: "hard",
    category: "slidingWindow",
    functionName: "window_maximums",
    title: {
      uz: "Sirpanuvchi oynadagi maksimumlar",
      ru: "Максимумы в скользящем окне",
      en: "Sliding Window Maximums",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va oyna uzunligi `k` berilgan. Har bir uzunligi `k` ga teng uzluksiz oynadagi eng katta elementdan tashkil topgan ro'yxatni monoton `deque` yordamida `O(n)` vaqtda qaytaring.",
      ru: "Дан список целых чисел `nums` и ширина окна `k`. Верните список максимумов каждого непрерывного окна длины `k` за `O(n)` с помощью монотонной очереди `deque`.",
      en: "Given integer list `nums` and window size `k`, return the maximum value inside every contiguous window of size `k` in `O(n)` time using a monotonic deque.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, 0 <= k <= len(nums)",
      ru: "0 <= len(nums) <= 10^4, 0 <= k <= len(nums)",
      en: "0 <= len(nums) <= 10^4, 0 <= k <= len(nums)",
    },
    starterCode: `from collections import deque

def window_maximums(nums, k):
    # Write your solution in O(n) time using monotonic deque
    pass
`,
    editorialMeta: {
      patternTag: "monotonic-deque-window",
      inspiredConcepts: ["usaco:sliding-window-min-max", "leetcode:sliding-window-max"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 3, -1, -3, 5, 3, 6, 7], 3]", expectedJson: "[3, 3, 5, 5, 6, 7]", displayInput: "nums = [1,3,-1,-3,5,3,6,7], k = 3", displayExpected: "[3,3,5,5,6,7]" },
      { id: "s2", argsJson: "[[4, 2, 1], 1]", expectedJson: "[4, 2, 1]", displayInput: "nums = [4, 2, 1], k = 1", displayExpected: "[4, 2, 1]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 3]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[1, 2], 0]", expectedJson: "[]", displayInput: "k = 0", displayExpected: "[]" },
      { id: "h3", argsJson: "[[1, 2], 5]", expectedJson: "[]", displayInput: "k > len(nums)", displayExpected: "[]" },
      { id: "h4", argsJson: "[[9, 8, 7, 6, 5], 3]", expectedJson: "[9, 8, 7]", displayInput: "strictly decreasing", displayExpected: "[9, 8, 7]" },
      { id: "h5", argsJson: "[[-7, -8, -7, -5, -7, -1], 2]", expectedJson: "[-7, -7, -5, -5, -1]", displayInput: "all negative duplicates", displayExpected: "[-7,-7,-5,-5,-1]" },
      { id: "h6", argsJson: "[[5, 5, 5, 5], 2]", expectedJson: "[5, 5, 5]", displayInput: "all equal", displayExpected: "[5, 5, 5]" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i), 500]),
        expectedJson: JSON.stringify(Array.from({ length: 501 }, (_, i) => 499 + i)),
        displayInput: "nums = [0..999], k = 500",
        displayExpected: "[499..999]",
      },
    ],
  },
  {
    id: 71,
    slug: "subarrays-exactly-k-distinct",
    difficulty: "hard",
    category: "slidingWindow",
    functionName: "count_exact_k_distinct",
    title: {
      uz: "Aynan K ta noyob elementli qism massivlar",
      ru: "Подмассивы с ровно K различными элементами",
      en: "Subarrays with Exactly K Distinct",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va `k` soni berilgan. Ichida aynan `k` ta har xil element bo'lgan barcha uzluksiz qism massivlar sonini `O(n)` vaqtda toping (`k <= 0` bo'lsa `0`).",
      ru: "Дан список целых чисел `nums` и число `k`. Найдите количество непрерывных подмассивов, содержащих ровно `k` различных значений, за `O(n)` (`0` при `k <= 0`).",
      en: "Given integer list `nums` and integer `k`, return the count of contiguous subarrays containing exactly `k` distinct integers in `O(n)` time (`0` if `k <= 0`).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, 0 <= k <= len(nums)",
      ru: "0 <= len(nums) <= 10^4, 0 <= k <= len(nums)",
      en: "0 <= len(nums) <= 10^4, 0 <= k <= len(nums)",
    },
    starterCode: `def count_exact_k_distinct(nums, k):
    # Hint: at_most(k) - at_most(k - 1)
    pass
`,
    editorialMeta: {
      patternTag: "exact-k-via-at-most",
      inspiredConcepts: ["algomaster:at-most-k-trick", "leetcode:subarrays-k-distinct"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 1, 2, 3], 2]", expectedJson: "7", displayInput: "nums = [1,2,1,2,3], k = 2", displayExpected: "7" },
      { id: "s2", argsJson: "[[1, 2, 1, 3, 4], 3]", expectedJson: "3", displayInput: "nums = [1,2,1,3,4], k = 3", displayExpected: "3" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 1]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[1, 2, 3], 0]", expectedJson: "0", displayInput: "k = 0", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 1, 1], 1]", expectedJson: "6", displayInput: "all equal k = 1", displayExpected: "6" },
      { id: "h4", argsJson: "[[1, 1, 1], 2]", expectedJson: "0", displayInput: "not enough distinct", displayExpected: "0" },
      { id: "h5", argsJson: "[[1, 2, 3, 4], 4]", expectedJson: "1", displayInput: "all distinct k = n", displayExpected: "1" },
      { id: "h6", argsJson: "[[2, 1, 2, 1, 2], 2]", expectedJson: "10", displayInput: "alternating pair k = 2", displayExpected: "10" },
      { id: "h7", argsJson: "[[1, 2, 3, 2, 1], 2]", expectedJson: "5", displayInput: "symmetric k = 2", displayExpected: "5" },
    ],
  },
];
