import type { PracticeProblem } from "../types";

export const TWO_POINTERS_PROBLEMS: PracticeProblem[] = [
  {
    id: 4,
    slug: "is-palindrome-clean",
    difficulty: "easy",
    category: "twoPointers",
    functionName: "is_palindrome",
    title: {
      uz: "Tozalangan palindrom",
      ru: "Корректный палиндром",
      en: "Valid Alphanumeric Palindrome",
    },
    statement: {
      uz: "Berilgan `s` satrida faqat harf va raqamlarni qoldirib, katta-kichikligini e'tiborsiz qoldirganda palindrom bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Верните `True`, если строка `s` является палиндромом после удаления всех небуквенно-цифровых символов и приведения к нижнему регистру, иначе `False`.",
      en: "Return `True` if string `s` is a palindrome after keeping only alphanumeric characters and ignoring case; otherwise return `False`.",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def is_palindrome(s):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: '["A man, a plan, a canal: Panama"]',
        expectedJson: "true",
        displayInput: 's = "A man, a plan, a canal: Panama"',
        displayExpected: "True",
      },
      {
        id: "s2",
        argsJson: '["race a car"]',
        expectedJson: "false",
        displayInput: 's = "race a car"',
        displayExpected: "False",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: '["   "]',
        expectedJson: "true",
        displayInput: 's = "   "',
        displayExpected: "True",
      },
      {
        id: "h2",
        argsJson: '["0P"]',
        expectedJson: "false",
        displayInput: 's = "0P"',
        displayExpected: "False",
      },
      {
        id: "h3",
        argsJson: '["a"]',
        expectedJson: "true",
        displayInput: 's = "a"',
        displayExpected: "True",
      },
      {
        id: "h4",
        argsJson: '["ab_a"]',
        expectedJson: "true",
        displayInput: 's = "ab_a"',
        displayExpected: "True",
      },
    ],
  },
  {
    id: 7,
    slug: "move-zeros-end",
    difficulty: "easy",
    category: "twoPointers",
    functionName: "move_zeros",
    title: {
      uz: "Nollarni oxiriga surish",
      ru: "Переместить нули в конец",
      en: "Move Zeros to End",
    },
    statement: {
      uz: "`nums` ro'yxatidagi barcha `0` larni oxiriga suring, qolgan nolga teng bo'lmagan elementlarning nisbiy tartibini saqlab qoling va yangi/yangilangan ro'yxatni qaytaring.",
      ru: "Переместите все нули `0` в конец списка `nums`, сохранив относительный порядок ненулевых элементов, и верните результирующий список.",
      en: "Move all `0`s in `nums` to the end while preserving the relative order of non-zero elements, and return the resulting list.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4",
      ru: "0 <= len(nums) <= 10^4",
      en: "0 <= len(nums) <= 10^4",
    },
    starterCode: `def move_zeros(nums):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[0, 1, 0, 3, 12]]",
        expectedJson: "[1, 3, 12, 0, 0]",
        displayInput: "nums = [0, 1, 0, 3, 12]",
        displayExpected: "[1, 3, 12, 0, 0]",
      },
      {
        id: "s2",
        argsJson: "[[0]]",
        expectedJson: "[0]",
        displayInput: "nums = [0]",
        displayExpected: "[0]",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[1, 2, 3]]",
        expectedJson: "[1, 2, 3]",
        displayInput: "nums = [1, 2, 3]",
        displayExpected: "[1, 2, 3]",
      },
      {
        id: "h2",
        argsJson: "[[0, 0, 5, 0, -2]]",
        expectedJson: "[5, -2, 0, 0, 0]",
        displayInput: "nums = [0, 0, 5, 0, -2]",
        displayExpected: "[5, -2, 0, 0, 0]",
      },
      {
        id: "h3",
        argsJson: "[[]]",
        expectedJson: "[]",
        displayInput: "nums = []",
        displayExpected: "[]",
      },
      {
        id: "h4",
        argsJson: "[[0, 0, 0]]",
        expectedJson: "[0, 0, 0]",
        displayInput: "nums = [0, 0, 0]",
        displayExpected: "[0, 0, 0]",
      },
    ],
  },
  {
    id: 55,
    slug: "sorted-pair-target",
    difficulty: "easy",
    category: "twoPointers",
    functionName: "sorted_two_sum",
    title: {
      uz: "Saralangan massivda juftlik yig'indisi",
      ru: "Пара с заданной суммой в отсортированном массиве",
      en: "Sorted Pair Target Sum",
    },
    statement: {
      uz: "O'sish tartibida saralangan `nums` ro'yxati va `target` berilgan. Yig'indisi `target` ga teng ikki har xil indeksni `[i, j]` (`i < j`) ko'rinishida qaytaring. Bir nechta juftlik bo'lsa eng kichik `i`, keyin eng katta `j` ni qaytaring; topilmasa `[]`.",
      ru: "Дан отсортированный по возрастанию список `nums` и число `target`. Верните индексы `[i, j]` (`i < j`) двух элементов с суммой `target`. Если решений несколько, верните найденную первым с концов пару; иначе `[]`.",
      en: "Given an ascending sorted integer list `nums` and `target`, use opposite-end two pointers to return `[i, j]` (`i < j`) such that `nums[i] + nums[j] == target`, or `[]` if no pair exists.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^6 <= nums[i], target <= 10^6",
      ru: "0 <= len(nums) <= 10^4, -10^6 <= nums[i], target <= 10^6",
      en: "0 <= len(nums) <= 10^4, -10^6 <= nums[i], target <= 10^6",
    },
    starterCode: `def sorted_two_sum(nums, target):
    # Write your solution using two pointers
    pass
`,
    editorialMeta: {
      patternTag: "opposite-two-pointers",
      inspiredConcepts: ["algomaster:two-pointers-sum", "leetcode:two-sum-ii"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 7, 11, 15], 9]", expectedJson: "[0, 1]", displayInput: "nums = [2, 7, 11, 15], target = 9", displayExpected: "[0, 1]" },
      { id: "s2", argsJson: "[[1, 3, 5, 8], 10]", expectedJson: "[]", displayInput: "nums = [1, 3, 5, 8], target = 10", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 5]", expectedJson: "[]", displayInput: "nums = [], target = 5", displayExpected: "[]" },
      { id: "h2", argsJson: "[[5], 10]", expectedJson: "[]", displayInput: "nums = [5], target = 10", displayExpected: "[]" },
      { id: "h3", argsJson: "[[-10, -3, 0, 4, 9], -6]", expectedJson: "[0, 3]", displayInput: "nums = [-10,-3,0,4,9], target = -6", displayExpected: "[0, 3]" },
      { id: "h4", argsJson: "[[3, 3], 6]", expectedJson: "[0, 1]", displayInput: "nums = [3, 3], target = 6", displayExpected: "[0, 1]" },
      { id: "h5", argsJson: "[[1, 2, 4, 6, 10], 16]", expectedJson: "[3, 4]", displayInput: "nums = [1,2,4,6,10], target = 16", displayExpected: "[3, 4]" },
      { id: "h6", argsJson: "[[-5, -2, -1, 0], -7]", expectedJson: "[0, 1]", displayInput: "nums = [-5,-2,-1,0], target = -7", displayExpected: "[0, 1]" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i), 1999]),
        expectedJson: "[0, 1999]",
        displayInput: "nums = [0..1999], target = 1999",
        displayExpected: "[0, 1999]",
      },
    ],
  },
  {
    id: 56,
    slug: "deduplicate-sorted-length",
    difficulty: "easy",
    category: "twoPointers",
    functionName: "unique_sorted_count",
    title: {
      uz: "Saralangan massivdagi noyob elementlar soni",
      ru: "Количество уникальных элементов в отсортированном списке",
      en: "Unique Count in Sorted Array",
    },
    statement: {
      uz: "Kamaymaydigan tartibda saralangan `nums` ro'yxati berilgan. Ikki ko'rsatkich (sekin/tez) yordamida qo'shimcha `set` ishlatmasdan `O(1)` xotirada noyob elementlar sonini qaytaring.",
      ru: "Дан неубывающий отсортированный список `nums`. Посчитайте количество уникальных элементов за `O(n)` времени и `O(1)` дополнительной памяти (без `set`).",
      en: "Given a non-decreasing sorted list `nums`, return the count of distinct elements in `O(n)` time and `O(1)` extra space using slow/fast pointers.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
      ru: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
      en: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
    },
    starterCode: `def unique_sorted_count(nums):
    # Write your solution in O(n) time, O(1) space
    pass
`,
    editorialMeta: {
      patternTag: "slow-fast-dedup",
      inspiredConcepts: ["algomaster:fast-slow-pointers", "leetcode:remove-duplicates-sorted"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]]", expectedJson: "5", displayInput: "nums = [0,0,1,1,1,2,2,3,3,4]", displayExpected: "5" },
      { id: "s2", argsJson: "[[1, 1, 2]]", expectedJson: "2", displayInput: "nums = [1, 1, 2]", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "nums = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[7]]", expectedJson: "1", displayInput: "nums = [7]", displayExpected: "1" },
      { id: "h3", argsJson: "[[5, 5, 5, 5]]", expectedJson: "1", displayInput: "nums = [5,5,5,5]", displayExpected: "1" },
      { id: "h4", argsJson: "[[-3, -3, -1, 0, 0, 2]]", expectedJson: "4", displayInput: "nums = [-3,-3,-1,0,0,2]", displayExpected: "4" },
      { id: "h5", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "5", displayInput: "nums = [1,2,3,4,5]", displayExpected: "5" },
      { id: "h6", argsJson: "[[-100, -100]]", expectedJson: "1", displayInput: "nums = [-100,-100]", displayExpected: "1" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => Math.floor(i / 4))]),
        expectedJson: "500",
        displayInput: "500 distinct values repeated 4x each",
        displayExpected: "500",
      },
    ],
  },
  {
    id: 57,
    slug: "sorted-squares-array",
    difficulty: "easy",
    category: "twoPointers",
    functionName: "sorted_squares",
    title: {
      uz: "Saralangan kvadratlar ro'yxati",
      ru: "Отсортированные квадраты чисел",
      en: "Sorted Squares Array",
    },
    statement: {
      uz: "Kamaymaydigan tartibda saralangan `nums` ro'yxati (manfiy sonlar ham bo'lishi mumkin) berilgan. Har bir element kvadratidan tashkil topgan ro'yxatni o'sish tartibida `O(n)` vaqtda qaytaring.",
      ru: "Дан неубывающий список `nums` (могут быть отрицательные числа). Верните список квадратов каждого элемента в неубывающем порядке за `O(n)`.",
      en: "Given a non-decreasing integer list `nums` (may include negatives), return the list of squares in non-decreasing order in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^4 <= nums[i] <= 10^4",
      ru: "0 <= len(nums) <= 10^4, -10^4 <= nums[i] <= 10^4",
      en: "0 <= len(nums) <= 10^4, -10^4 <= nums[i] <= 10^4",
    },
    starterCode: `def sorted_squares(nums):
    # Write your solution in O(n) time
    pass
`,
    editorialMeta: {
      patternTag: "opposite-end-merge",
      inspiredConcepts: ["leetcode:squares-sorted-array", "algomaster:two-pointers-merge"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[-4, -1, 0, 3, 10]]", expectedJson: "[0, 1, 9, 16, 100]", displayInput: "nums = [-4, -1, 0, 3, 10]", displayExpected: "[0, 1, 9, 16, 100]" },
      { id: "s2", argsJson: "[[-7, -3, 2, 3, 11]]", expectedJson: "[4, 9, 9, 49, 121]", displayInput: "nums = [-7, -3, 2, 3, 11]", displayExpected: "[4, 9, 9, 49, 121]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "nums = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[0]]", expectedJson: "[0]", displayInput: "nums = [0]", displayExpected: "[0]" },
      { id: "h3", argsJson: "[[-5, -3, -1]]", expectedJson: "[1, 9, 25]", displayInput: "nums = [-5, -3, -1]", displayExpected: "[1, 9, 25]" },
      { id: "h4", argsJson: "[[1, 2, 3, 4]]", expectedJson: "[1, 4, 9, 16]", displayInput: "nums = [1, 2, 3, 4]", displayExpected: "[1, 4, 9, 16]" },
      { id: "h5", argsJson: "[[-2, -2, 2, 2]]", expectedJson: "[4, 4, 4, 4]", displayInput: "nums = [-2, -2, 2, 2]", displayExpected: "[4, 4, 4, 4]" },
      { id: "h6", argsJson: "[[-10000, 10000]]", expectedJson: "[100000000, 100000000]", displayInput: "nums = [-10000, 10000]", displayExpected: "[10^8, 10^8]" },
      { id: "h7", argsJson: "[[-3, 0, 0, 2]]", expectedJson: "[0, 0, 4, 9]", displayInput: "nums = [-3, 0, 0, 2]", displayExpected: "[0, 0, 4, 9]" },
    ],
  },
  {
    id: 58,
    slug: "max-water-basin",
    difficulty: "medium",
    category: "twoPointers",
    functionName: "max_water_area",
    title: {
      uz: "Eng katta suv havzasi maydoni",
      ru: "Контейнер с наибольшим объёмом воды",
      en: "Maximum Water Basin Area",
    },
    statement: {
      uz: "Nomanfiy balandliklar ro'yxati `heights` berilgan. Ikkita vertikal ustun `(i, j)` orasida saqlanadigan maksimal suv maydoni `min(heights[i], heights[j]) * (j - i)` ni `O(n)` vaqtda toping.",
      ru: "Дан список неотрицательных высот `heights`. Найдите максимальную площадь контейнера `min(heights[i], heights[j]) * (j - i)` между двумя линиями за `O(n)`.",
      en: "Given non-negative vertical wall `heights`, return the maximum water area `min(heights[i], heights[j]) * (j - i)` formed by any two walls in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^4",
      ru: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^4",
      en: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^4",
    },
    starterCode: `def max_water_area(heights):
    # Write your solution using opposite two pointers
    pass
`,
    editorialMeta: {
      patternTag: "greedy-two-pointers",
      inspiredConcepts: ["algomaster:container-most-water", "leetcode:container-most-water"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 8, 6, 2, 5, 4, 8, 3, 7]]", expectedJson: "49", displayInput: "heights = [1,8,6,2,5,4,8,3,7]", displayExpected: "49" },
      { id: "s2", argsJson: "[[1, 1]]", expectedJson: "1", displayInput: "heights = [1, 1]", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "heights = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[5]]", expectedJson: "0", displayInput: "heights = [5]", displayExpected: "0" },
      { id: "h3", argsJson: "[[0, 0, 0]]", expectedJson: "0", displayInput: "heights = [0, 0, 0]", displayExpected: "0" },
      { id: "h4", argsJson: "[[4, 3, 2, 1, 4]]", expectedJson: "16", displayInput: "heights = [4,3,2,1,4]", displayExpected: "16" },
      { id: "h5", argsJson: "[[1, 2, 1]]", expectedJson: "2", displayInput: "heights = [1, 2, 1]", displayExpected: "2" },
      { id: "h6", argsJson: "[[2, 3, 4, 5, 18, 17, 6]]", expectedJson: "17", displayInput: "heights = [2,3,4,5,18,17,6]", displayExpected: "17" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i + 1)]),
        expectedJson: "250000",
        displayInput: "heights = [1, 2, ..., 1000]",
        displayExpected: "250000",
      },
    ],
  },
  {
    id: 59,
    slug: "partition-three-colors",
    difficulty: "medium",
    category: "twoPointers",
    functionName: "sort_three_zones",
    title: {
      uz: "Uchta zonani joyida saralash (0, 1, 2)",
      ru: "Сортировка трёх цветов на месте (0, 1, 2)",
      en: "Partition Three Zones",
    },
    statement: {
      uz: "Faqat `0`, `1` va `2` qiymatlaridan iborat `codes` ro'yxati berilgan. Ichki `sort()` funksiyasidan foydalanmasdan, uch ko'rsatkich (Dutch National Flag) yordamida bir marta o'tishda saralab qaytaring.",
      ru: "Дан список `codes`, содержащий только `0`, `1` и `2`. Отсортируйте его за один проход и `O(1)` памяти методом голландского национального флага (без `sort`).",
      en: "Given a list `codes` containing only `0`, `1`, and `2`, sort it in one pass with `O(1)` extra space using three pointers (Dutch National Flag) without calling `sort`.",
    },
    constraints: {
      uz: "0 <= len(codes) <= 10^4, codes[i] in {0, 1, 2}",
      ru: "0 <= len(codes) <= 10^4, codes[i] in {0, 1, 2}",
      en: "0 <= len(codes) <= 10^4, codes[i] in {0, 1, 2}",
    },
    starterCode: `def sort_three_zones(codes):
    # Write your solution using low, mid, high pointers
    pass
`,
    editorialMeta: {
      patternTag: "dutch-national-flag",
      inspiredConcepts: ["algomaster:dutch-flag", "leetcode:sort-colors"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 0, 2, 1, 1, 0]]", expectedJson: "[0, 0, 1, 1, 2, 2]", displayInput: "codes = [2,0,2,1,1,0]", displayExpected: "[0,0,1,1,2,2]" },
      { id: "s2", argsJson: "[[2, 0, 1]]", expectedJson: "[0, 1, 2]", displayInput: "codes = [2,0,1]", displayExpected: "[0,1,2]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "codes = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[1]]", expectedJson: "[1]", displayInput: "codes = [1]", displayExpected: "[1]" },
      { id: "h3", argsJson: "[[2, 2, 2]]", expectedJson: "[2, 2, 2]", displayInput: "codes = [2,2,2]", displayExpected: "[2,2,2]" },
      { id: "h4", argsJson: "[[0, 0, 0]]", expectedJson: "[0, 0, 0]", displayInput: "codes = [0,0,0]", displayExpected: "[0,0,0]" },
      { id: "h5", argsJson: "[[1, 2, 0, 0, 2, 1]]", expectedJson: "[0, 0, 1, 1, 2, 2]", displayInput: "codes = [1,2,0,0,2,1]", displayExpected: "[0,0,1,1,2,2]" },
      { id: "h6", argsJson: "[[2, 1, 0, 2, 1, 0]]", expectedJson: "[0, 0, 1, 1, 2, 2]", displayInput: "codes = [2,1,0,2,1,0]", displayExpected: "[0,0,1,1,2,2]" },
      { id: "h7", argsJson: "[[1, 0, 1, 0, 1]]", expectedJson: "[0, 0, 1, 1, 1]", displayInput: "codes = [1,0,1,0,1]", displayExpected: "[0,0,1,1,1]" },
    ],
  },
  {
    id: 60,
    slug: "count-unique-triplets-zero",
    difficulty: "medium",
    category: "twoPointers",
    functionName: "three_sum_zero_triplets",
    title: {
      uz: "Yig'indisi 0 ga teng noyob uchliklar",
      ru: "Уникальные тройки с суммой 0",
      en: "Unique Zero-Sum Triplets",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` berilgan. Yig'indisi `0` ga teng bo'lgan barcha takrorlanmas uchliklarni `[a, b, c]` (`a <= b <= c`) ko'rinishida leksikografik o'sish tartibida qaytaring.",
      ru: "Дан список целых чисел `nums`. Верните все уникальные тройки `[a, b, c]` (`a <= b <= c`) с суммой `0`, отсортированные в лексикографическом порядке.",
      en: "Given an integer list `nums`, return all unique triplets `[a, b, c]` (`a <= b <= c`) that sum to `0`, sorted lexicographically.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 500, -10^5 <= nums[i] <= 10^5",
      ru: "0 <= len(nums) <= 500, -10^5 <= nums[i] <= 10^5",
      en: "0 <= len(nums) <= 500, -10^5 <= nums[i] <= 10^5",
    },
    starterCode: `def three_sum_zero_triplets(nums):
    # Write your solution using sorting + two pointers
    pass
`,
    editorialMeta: {
      patternTag: "sort-and-two-pointers-3sum",
      inspiredConcepts: ["algomaster:3sum", "leetcode:3sum"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[-1, 0, 1, 2, -1, -4]]", expectedJson: "[[-1, -1, 2], [-1, 0, 1]]", displayInput: "nums = [-1,0,1,2,-1,-4]", displayExpected: "[[-1,-1,2],[-1,0,1]]" },
      { id: "s2", argsJson: "[[0, 1, 1]]", expectedJson: "[]", displayInput: "nums = [0, 1, 1]", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "nums = []", displayExpected: "[]" },
      { id: "h2", argsJson: "[[0, 0, 0, 0]]", expectedJson: "[[0, 0, 0]]", displayInput: "nums = [0,0,0,0]", displayExpected: "[[0,0,0]]" },
      { id: "h3", argsJson: "[[-2, 0, 0, 2, 2]]", expectedJson: "[[-2, 0, 2]]", displayInput: "nums = [-2,0,0,2,2]", displayExpected: "[[-2,0,2]]" },
      { id: "h4", argsJson: "[[-2, 0, 1, 1, 2]]", expectedJson: "[[-2, 0, 2], [-2, 1, 1]]", displayInput: "nums = [-2,0,1,1,2]", displayExpected: "[[-2,0,2],[-2,1,1]]" },
      { id: "h5", argsJson: "[[1, 2, 3]]", expectedJson: "[]", displayInput: "nums = [1, 2, 3]", displayExpected: "[]" },
      { id: "h6", argsJson: "[[-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6]]", expectedJson: "[[-4, -2, 6], [-4, 0, 4], [-4, 1, 3], [-4, 2, 2], [-2, -2, 4], [-2, 0, 2]]", displayInput: "duplicate-heavy array", displayExpected: "6 unique triplets" },
      { id: "h7", argsJson: "[[1, -1]]", expectedJson: "[]", displayInput: "nums = [1, -1]", displayExpected: "[]" },
    ],
  },
  {
    id: 61,
    slug: "rainwater-trapped-units",
    difficulty: "hard",
    category: "twoPointers",
    functionName: "trap_rainwater",
    title: {
      uz: "To'plangan yomg'ir suvi hajmi",
      ru: "Объём накопленной дождевой воды",
      en: "Trapped Rainwater Units",
    },
    statement: {
      uz: "Nomanfiy balandliklar xaritasi `heights` berilgan (har bir ustun kengligi `1`). Yomg'irdan keyin ustunlar orasida to'planib qoladigan jami suv birliklarini `O(n)` vaqtda va `O(1)` qo'shimcha xotirada toping.",
      ru: "Дана карта высот столбцов `heights` шириной `1`. Посчитайте общий объём дождевой воды, который удержится между столбцами, за `O(n)` времени и `O(1)` дополнительной памяти.",
      en: "Given an elevation map `heights` where each bar has width `1`, compute the total units of rainwater trapped between the bars in `O(n)` time and `O(1)` extra space.",
    },
    constraints: {
      uz: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^5",
      ru: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^5",
      en: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^5",
    },
    starterCode: `def trap_rainwater(heights):
    # Write your solution in O(n) time, O(1) space
    pass
`,
    editorialMeta: {
      patternTag: "two-pointer-water-trap",
      inspiredConcepts: ["algomaster:trapping-rain-water", "leetcode:trapping-rain-water"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]]", expectedJson: "6", displayInput: "heights = [0,1,0,2,1,0,1,3,2,1,2,1]", displayExpected: "6" },
      { id: "s2", argsJson: "[[4, 2, 0, 3, 2, 5]]", expectedJson: "9", displayInput: "heights = [4,2,0,3,2,5]", displayExpected: "9" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "heights = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[5, 1]]", expectedJson: "0", displayInput: "heights = [5, 1]", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "0", displayInput: "ascending heights", displayExpected: "0" },
      { id: "h4", argsJson: "[[5, 4, 3, 2, 1]]", expectedJson: "0", displayInput: "descending heights", displayExpected: "0" },
      { id: "h5", argsJson: "[[3, 0, 3]]", expectedJson: "3", displayInput: "heights = [3, 0, 3]", displayExpected: "3" },
      { id: "h6", argsJson: "[[2, 0, 2, 0, 2]]", expectedJson: "4", displayInput: "heights = [2,0,2,0,2]", displayExpected: "4" },
      {
        id: "h7",
        argsJson: JSON.stringify([[100, ...Array(1000).fill(0), 100]]),
        expectedJson: "100000",
        displayInput: "1000-wide basin of depth 100",
        displayExpected: "100000",
      },
    ],
  },
  {
    id: 62,
    slug: "closest-triplet-sum",
    difficulty: "hard",
    category: "twoPointers",
    functionName: "three_sum_closest_val",
    title: {
      uz: "Nishonga eng yaqin uchlik yig'indisi",
      ru: "Сумма тройки, ближайшая к цели",
      en: "Closest Triplet Sum",
    },
    statement: {
      uz: "Kamida `3` ta elementli `nums` ro'yxati va `target` berilgan. Yig'indisi `target` ga eng yaqin bo'ladigan uchta turli element yig'indisini qaytaring. Masofa teng bo'lgan ikki yig'indi chiqsa, kichikrog'ini qaytaring.",
      ru: "Дан список `nums` (не менее 3 элементов) и число `target`. Верните сумму трёх различных элементов, наиболее близкую к `target`. При равной близости выберите меньшую сумму.",
      en: "Given `nums` (length >= 3) and `target`, return the sum of three distinct elements closest to `target`. On a tie in distance, return the smaller sum.",
    },
    constraints: {
      uz: "3 <= len(nums) <= 500, -10^4 <= nums[i], target <= 10^4",
      ru: "3 <= len(nums) <= 500, -10^4 <= nums[i], target <= 10^4",
      en: "3 <= len(nums) <= 500, -10^4 <= nums[i], target <= 10^4",
    },
    starterCode: `def three_sum_closest_val(nums, target):
    # Write your solution using sorting + two pointers
    pass
`,
    editorialMeta: {
      patternTag: "closest-3sum-two-pointers",
      inspiredConcepts: ["leetcode:3sum-closest", "algomaster:3sum-variants"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[-1, 2, 1, -4], 1]", expectedJson: "2", displayInput: "nums = [-1,2,1,-4], target = 1", displayExpected: "2" },
      { id: "s2", argsJson: "[[0, 0, 0], 1]", expectedJson: "0", displayInput: "nums = [0,0,0], target = 1", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[1, 1, 1, 0], -100]", expectedJson: "2", displayInput: "nums = [1,1,1,0], target = -100", displayExpected: "2" },
      { id: "h2", argsJson: "[[1, 2, 4, 8], 10]", expectedJson: "11", displayInput: "nums = [1,2,4,8], target = 10", displayExpected: "11" },
      { id: "h3", argsJson: "[[1, 1, -1, -1, 3], -1]", expectedJson: "-1", displayInput: "exact match with duplicates", displayExpected: "-1" },
      { id: "h4", argsJson: "[[0, 1, 2, 3], 4]", expectedJson: "4", displayInput: "nums = [0,1,2,3], target = 4", displayExpected: "4" },
      { id: "h5", argsJson: "[[1, 2, 5, 10, 11], 12]", expectedJson: "13", displayInput: "nums = [1,2,5,10,11], target = 12", displayExpected: "13" },
      { id: "h6", argsJson: "[[-1, 0, 1, 3], 1]", expectedJson: "0", displayInput: "tie break: 0 vs 2 -> 0", displayExpected: "0" },
      { id: "h7", argsJson: "[[-100, -50, 0, 50, 100], 0]", expectedJson: "0", displayInput: "symmetric around 0", displayExpected: "0" },
    ],
  },
];
