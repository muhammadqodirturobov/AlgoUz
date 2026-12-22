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
  {
    id: 46,
    slug: "check-anagram-pair",
    difficulty: "easy",
    category: "hashing",
    functionName: "are_anagrams",
    title: {
      uz: "Anagramma juftligini tekshirish",
      ru: "Проверка пары анаграмм",
      en: "Check Anagram Pair",
    },
    statement: {
      uz: "Ikkita `a` va `b` satri berilgan. Agar ularning har bir belgisi aynan bir xil miqdorda uchrasa (ya'ni `b` ni `a` belgilarini qayta tartiblash bilan hosil qilish mumkin bo'lsa) `True`, aks holda `False` qaytaring. Katta-kichik harflar farqlanadi.",
      ru: "Даны две строки `a` и `b`. Верните `True`, если каждый символ встречается в обеих строках одинаковое число раз (учитывая регистр), иначе `False`.",
      en: "Given strings `a` and `b`, return `True` if every character appears with the exact same frequency in both strings (case-sensitive); otherwise return `False`.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 10^4",
      ru: "0 <= len(a), len(b) <= 10^4",
      en: "0 <= len(a), len(b) <= 10^4",
    },
    starterCode: `def are_anagrams(a, b):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "frequency-equality",
      inspiredConcepts: ["algomaster:hash-frequency", "leetcode:valid-anagram"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: '["listen", "silent"]', expectedJson: "true", displayInput: 'a = "listen", b = "silent"', displayExpected: "True" },
      { id: "s2", argsJson: '["aacc", "ccac"]', expectedJson: "false", displayInput: 'a = "aacc", b = "ccac"', displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", ""]', expectedJson: "true", displayInput: 'a = "", b = ""', displayExpected: "True" },
      { id: "h2", argsJson: '["a", "ab"]', expectedJson: "false", displayInput: 'a = "a", b = "ab"', displayExpected: "False" },
      { id: "h3", argsJson: '["Algo", "algo"]', expectedJson: "false", displayInput: 'a = "Algo", b = "algo"', displayExpected: "False" },
      { id: "h4", argsJson: '["triangle", "integral"]', expectedJson: "true", displayInput: 'a = "triangle", b = "integral"', displayExpected: "True" },
      { id: "h5", argsJson: '["aabbcc", "abcabc"]', expectedJson: "true", displayInput: 'a = "aabbcc", b = "abcabc"', displayExpected: "True" },
      { id: "h6", argsJson: '["x", "x"]', expectedJson: "true", displayInput: 'a = "x", b = "x"', displayExpected: "True" },
      { id: "h7", argsJson: '["ab", "ba"]', expectedJson: "true", displayInput: 'a = "ab", b = "ba"', displayExpected: "True" },
    ],
  },
  {
    id: 47,
    slug: "has-duplicate-ticket",
    difficulty: "easy",
    category: "hashing",
    functionName: "has_duplicate_ticket",
    title: {
      uz: "Takroriy chipta bormi?",
      ru: "Проверка дубликатов билетов",
      en: "Duplicate Ticket Check",
    },
    statement: {
      uz: "Chipta ID lari ro'yxati `tickets` berilgan. Agar birorta ham ID kamida ikki marta uchrasa `True`, barcha ID lar takrorlanmas bo'lsa `False` qaytaring.",
      ru: "Дан список идентификаторов билетов `tickets`. Верните `True`, если хотя бы один ID встречается не менее двух раз, иначе `False`.",
      en: "Given a list of `tickets` IDs, return `True` if any ID appears at least twice, or `False` if all IDs are distinct.",
    },
    constraints: {
      uz: "0 <= len(tickets) <= 10^4, -10^6 <= tickets[i] <= 10^6",
      ru: "0 <= len(tickets) <= 10^4, -10^6 <= tickets[i] <= 10^6",
      en: "0 <= len(tickets) <= 10^4, -10^6 <= tickets[i] <= 10^6",
    },
    starterCode: `def has_duplicate_ticket(tickets):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "hash-set-seen",
      inspiredConcepts: ["algomaster:hash-set", "leetcode:contains-duplicate"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[101, 205, 309, 205]]", expectedJson: "true", displayInput: "tickets = [101, 205, 309, 205]", displayExpected: "True" },
      { id: "s2", argsJson: "[[1, 2, 3, 4]]", expectedJson: "false", displayInput: "tickets = [1, 2, 3, 4]", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "false", displayInput: "tickets = []", displayExpected: "False" },
      { id: "h2", argsJson: "[[7]]", expectedJson: "false", displayInput: "tickets = [7]", displayExpected: "False" },
      { id: "h3", argsJson: "[[0, 0]]", expectedJson: "true", displayInput: "tickets = [0, 0]", displayExpected: "True" },
      { id: "h4", argsJson: "[[-5, -1, 0, -5]]", expectedJson: "true", displayInput: "tickets = [-5, -1, 0, -5]", displayExpected: "True" },
      { id: "h5", argsJson: "[[-10, 10, -20, 20]]", expectedJson: "false", displayInput: "tickets = [-10, 10, -20, 20]", displayExpected: "False" },
      {
        id: "h6",
        argsJson: JSON.stringify([Array.from({ length: 2000 }, (_, i) => i)]),
        expectedJson: "false",
        displayInput: "tickets = [0..1999]",
        displayExpected: "False",
      },
      {
        id: "h7",
        argsJson: JSON.stringify([[...Array.from({ length: 1999 }, (_, i) => i), 0]]),
        expectedJson: "true",
        displayInput: "tickets = [0..1998, 0]",
        displayExpected: "True",
      },
    ],
  },
  {
    id: 48,
    slug: "shared-unique-elements",
    difficulty: "easy",
    category: "hashing",
    functionName: "shared_unique",
    title: {
      uz: "Umumiy noyob elementlar",
      ru: "Общие уникальные элементы",
      en: "Shared Unique Elements",
    },
    statement: {
      uz: "Ikkita butun sonlar ro'yxati `a` va `b` berilgan. Ikkala ro'yxatda ham uchraydigan takrorlanmas sonlarni o'sish tartibida saralab qaytaring.",
      ru: "Даны два списка целых чисел `a` и `b`. Верните отсортированный по возрастанию список уникальных чисел, присутствующих в обоих списках.",
      en: "Given integer lists `a` and `b`, return the sorted list of unique integers that appear in both lists.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 10^4, -10^6 <= val <= 10^6",
      ru: "0 <= len(a), len(b) <= 10^4, -10^6 <= val <= 10^6",
      en: "0 <= len(a), len(b) <= 10^4, -10^6 <= val <= 10^6",
    },
    starterCode: `def shared_unique(a, b):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "set-intersection",
      inspiredConcepts: ["usaco:sets-maps", "leetcode:intersection-two-arrays"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[4, 9, 5, 4], [9, 4, 9, 8]]", expectedJson: "[4, 9]", displayInput: "a = [4, 9, 5, 4], b = [9, 4, 9, 8]", displayExpected: "[4, 9]" },
      { id: "s2", argsJson: "[[1, 2, 3], [4, 5, 6]]", expectedJson: "[]", displayInput: "a = [1, 2, 3], b = [4, 5, 6]", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], [1, 2]]", expectedJson: "[]", displayInput: "a = [], b = [1, 2]", displayExpected: "[]" },
      { id: "h2", argsJson: "[[1, 2], []]", expectedJson: "[]", displayInput: "a = [1, 2], b = []", displayExpected: "[]" },
      { id: "h3", argsJson: "[[-3, 0, 5, -3], [5, -3, -3, 1]]", expectedJson: "[-3, 5]", displayInput: "a = [-3,0,5,-3], b = [5,-3,-3,1]", displayExpected: "[-3, 5]" },
      { id: "h4", argsJson: "[[2, 2, 2], [2, 2]]", expectedJson: "[2]", displayInput: "a = [2,2,2], b = [2,2]", displayExpected: "[2]" },
      { id: "h5", argsJson: "[[0], [0]]", expectedJson: "[0]", displayInput: "a = [0], b = [0]", displayExpected: "[0]" },
      { id: "h6", argsJson: "[[10, 3, 7, 1], [1, 7, 3, 10]]", expectedJson: "[1, 3, 7, 10]", displayInput: "full match unsorted", displayExpected: "[1, 3, 7, 10]" },
      { id: "h7", argsJson: "[[], []]", expectedJson: "[]", displayInput: "a = [], b = []", displayExpected: "[]" },
    ],
  },
  {
    id: 49,
    slug: "single-unpaired-badge",
    difficulty: "easy",
    category: "hashing",
    functionName: "find_single_badge",
    title: {
      uz: "Juftsiz qolgan yagona ID",
      ru: "Единственный непарный ID",
      en: "Single Unpaired Badge",
    },
    statement: {
      uz: "Bo'sh bo'lmagan `badges` ro'yxatida bitta ID dan tashqari barcha ID lar roppa-rosa ikki martadan uchraydi. Yagona marta uchragan ID ni qaytaring.",
      ru: "В непустом списке `badges` все идентификаторы, кроме одного, встречаются ровно по два раза. Верните единственный непарный ID.",
      en: "In the non-empty list `badges`, every ID appears exactly twice except for one. Return the ID that appears only once.",
    },
    constraints: {
      uz: "1 <= len(badges) <= 10^4 (toq uzunlik), -10^6 <= badges[i] <= 10^6",
      ru: "1 <= len(badges) <= 10^4 (нечётная длина), -10^6 <= badges[i] <= 10^6",
      en: "1 <= len(badges) <= 10^4 (odd length), -10^6 <= badges[i] <= 10^6",
    },
    starterCode: `def find_single_badge(badges):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "frequency-or-xor",
      inspiredConcepts: ["codeforces:xor-basics", "leetcode:single-number"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[4, 1, 2, 1, 2]]", expectedJson: "4", displayInput: "badges = [4, 1, 2, 1, 2]", displayExpected: "4" },
      { id: "s2", argsJson: "[[9]]", expectedJson: "9", displayInput: "badges = [9]", displayExpected: "9" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[-7, 3, -7]]", expectedJson: "3", displayInput: "badges = [-7, 3, -7]", displayExpected: "3" },
      { id: "h2", argsJson: "[[0, 5, 5]]", expectedJson: "0", displayInput: "badges = [0, 5, 5]", displayExpected: "0" },
      { id: "h3", argsJson: "[[-2, -2, -9]]", expectedJson: "-9", displayInput: "badges = [-2, -2, -9]", displayExpected: "-9" },
      { id: "h4", argsJson: "[[100, 200, 300, 100, 200]]", expectedJson: "300", displayInput: "badges = [100,200,300,100,200]", displayExpected: "300" },
      { id: "h5", argsJson: "[[8, 8, 1, 2, 2, 3, 3]]", expectedJson: "1", displayInput: "badges = [8,8,1,2,2,3,3]", displayExpected: "1" },
      { id: "h6", argsJson: "[[10, 20, 10]]", expectedJson: "20", displayInput: "badges = [10, 20, 10]", displayExpected: "20" },
      {
        id: "h7",
        argsJson: JSON.stringify([[...Array.from({ length: 500 }, (_, i) => i), ...Array.from({ length: 500 }, (_, i) => i), 9999]]),
        expectedJson: "9999",
        displayInput: "500 pairs + 9999",
        displayExpected: "9999",
      },
    ],
  },
  {
    id: 50,
    slug: "longest-consecutive-run",
    difficulty: "medium",
    category: "hashing",
    functionName: "longest_consecutive",
    title: {
      uz: "Eng uzun ketma-ket sonlar zanjiri",
      ru: "Самая длинная последовательная цепочка",
      en: "Longest Consecutive Run",
    },
    statement: {
      uz: "Tartibsiz butun sonlar ro'yxati `nums` berilgan. Qiymatlari ketma-ket (`x, x+1, x+2, ...`) keladigan (ro'yxatda yonma-yon bo'lishi shart emas) eng uzun zanjir uzunligini `O(n)` vaqtda toping.",
      ru: "Дан неотсортированный список целых чисел `nums`. Найдите длину самой длинной последовательности подряд идущих значений (`x, x+1, x+2, ...`, не обязательно соседних в списке) за `O(n)` времени.",
      en: "Given an unsorted integer list `nums`, return the length of the longest sequence of consecutive integer values (`x, x + 1, x + 2, ...`, not necessarily adjacent) in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
      ru: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
      en: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
    },
    starterCode: `def longest_consecutive(nums):
    # Write your solution in O(n) time
    pass
`,
    editorialMeta: {
      patternTag: "hash-set-sequence-start",
      inspiredConcepts: ["algomaster:hash-set-sequence", "leetcode:longest-consecutive"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[100, 4, 200, 1, 3, 2]]", expectedJson: "4", displayInput: "nums = [100, 4, 200, 1, 3, 2]", displayExpected: "4" },
      { id: "s2", argsJson: "[[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]]", expectedJson: "9", displayInput: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", displayExpected: "9" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "nums = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[42]]", expectedJson: "1", displayInput: "nums = [42]", displayExpected: "1" },
      { id: "h3", argsJson: "[[5, 5, 5, 5]]", expectedJson: "1", displayInput: "nums = [5, 5, 5, 5]", displayExpected: "1" },
      { id: "h4", argsJson: "[[-2, -1, 0, 1, 10, 11]]", expectedJson: "4", displayInput: "nums = [-2, -1, 0, 1, 10, 11]", displayExpected: "4" },
      { id: "h5", argsJson: "[[10, 30, 50]]", expectedJson: "1", displayInput: "nums = [10, 30, 50]", displayExpected: "1" },
      { id: "h6", argsJson: "[[1, 2, 0, 1]]", expectedJson: "3", displayInput: "nums = [1, 2, 0, 1]", displayExpected: "3" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1500 }, (_, i) => 1500 - i)]),
        expectedJson: "1500",
        displayInput: "nums = [1500, 1499, ..., 1]",
        displayExpected: "1500",
      },
    ],
  },
  {
    id: 51,
    slug: "longest-balanced-binary",
    difficulty: "medium",
    category: "hashing",
    functionName: "max_balanced_length",
    title: {
      uz: "Eng uzun muvozanatli 0-1 qism massiv",
      ru: "Самый длинный сбалансированный отрезок 0 и 1",
      en: "Longest Balanced Binary Subarray",
    },
    statement: {
      uz: "Faqat `0` va `1` lardan iborat `bits` ro'yxati berilgan. `0` lar va `1` lar soni teng bo'lgan eng uzun uzluksiz qism massiv uzunligini `O(n)` vaqtda qaytaring.",
      ru: "Дан список `bits`, состоящий только из `0` и `1`. Найдите длину самого длинного непрерывного подмассива с равным числом нулей и единиц за `O(n)`.",
      en: "Given a binary list `bits` containing only `0` and `1`, return the length of the longest contiguous subarray with an equal number of `0`s and `1`s in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(bits) <= 10^4, bits[i] in {0, 1}",
      ru: "0 <= len(bits) <= 10^4, bits[i] in {0, 1}",
      en: "0 <= len(bits) <= 10^4, bits[i] in {0, 1}",
    },
    starterCode: `def max_balanced_length(bits):
    # Write your solution using prefix balance + hash map
    pass
`,
    editorialMeta: {
      patternTag: "prefix-balance-first-index",
      inspiredConcepts: ["algomaster:prefix-sum-map", "leetcode:contiguous-array"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[0, 1, 0]]", expectedJson: "2", displayInput: "bits = [0, 1, 0]", displayExpected: "2" },
      { id: "s2", argsJson: "[[0, 0, 1, 0, 0, 0, 1, 1]]", expectedJson: "6", displayInput: "bits = [0,0,1,0,0,0,1,1]", displayExpected: "6" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "bits = []", displayExpected: "0" },
      { id: "h2", argsJson: "[[1]]", expectedJson: "0", displayInput: "bits = [1]", displayExpected: "0" },
      { id: "h3", argsJson: "[[0, 0, 0]]", expectedJson: "0", displayInput: "bits = [0, 0, 0]", displayExpected: "0" },
      { id: "h4", argsJson: "[[1, 1, 0, 0]]", expectedJson: "4", displayInput: "bits = [1, 1, 0, 0]", displayExpected: "4" },
      { id: "h5", argsJson: "[[0, 1, 1, 0, 1, 1, 1, 0]]", expectedJson: "4", displayInput: "bits = [0,1,1,0,1,1,1,0]", displayExpected: "4" },
      { id: "h6", argsJson: "[[1, 0]]", expectedJson: "2", displayInput: "bits = [1, 0]", displayExpected: "2" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i % 2)]),
        expectedJson: "1000",
        displayInput: "bits = alternating 0, 1 (len 1000)",
        displayExpected: "1000",
      },
    ],
  },
  {
    id: 52,
    slug: "group-anagram-counts",
    difficulty: "medium",
    category: "hashing",
    functionName: "max_anagram_group_size",
    title: {
      uz: "Eng katta anagramma guruhi o'lchami",
      ru: "Размер наибольшей группы анаграмм",
      en: "Largest Anagram Group Size",
    },
    statement: {
      uz: "Kichik lotin harflaridan iborat `words` so'zlar ro'yxati berilgan. O'zaro anagramma bo'lgan so'zlarni bir guruhga birlashtirganda eng katta guruhda nechta so'z bo'lishini qaytaring. Bo'sh ro'yxat uchun `0` qaytaring.",
      ru: "Дан список слов `words` из строчных латинских букв. Сгруппируйте слова-анаграммы и верните размер самой большой группы. Для пустого списка верните `0`.",
      en: "Given a list of lowercase words `words`, group words that are anagrams of each other and return the size of the largest group (`0` if `words` is empty).",
    },
    constraints: {
      uz: "0 <= len(words) <= 5000, 0 <= len(words[i]) <= 100",
      ru: "0 <= len(words) <= 5000, 0 <= len(words[i]) <= 100",
      en: "0 <= len(words) <= 5000, 0 <= len(words[i]) <= 100",
    },
    starterCode: `def max_anagram_group_size(words):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "canonical-key-grouping",
      inspiredConcepts: ["algomaster:group-anagrams", "leetcode:group-anagrams"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: '[["eat", "tea", "tan", "ate", "nat", "bat"]]', expectedJson: "3", displayInput: 'words = ["eat","tea","tan","ate","nat","bat"]', displayExpected: "3" },
      { id: "s2", argsJson: '[["abc", "def", "ghi"]]', expectedJson: "1", displayInput: 'words = ["abc","def","ghi"]', displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "words = []", displayExpected: "0" },
      { id: "h2", argsJson: '[["", ""]]', expectedJson: "2", displayInput: 'words = ["", ""]', displayExpected: "2" },
      { id: "h3", argsJson: '[["a"]]', expectedJson: "1", displayInput: 'words = ["a"]', displayExpected: "1" },
      { id: "h4", argsJson: '[["ab", "ba", "ab", "ba", "cc"]]', expectedJson: "4", displayInput: 'words = ["ab","ba","ab","ba","cc"]', displayExpected: "4" },
      { id: "h5", argsJson: '[["aa", "a", "aaa"]]', expectedJson: "1", displayInput: 'words = ["aa","a","aaa"]', displayExpected: "1" },
      { id: "h6", argsJson: '[["listen", "silent", "enlist", "tinsel", "inlets"]]', expectedJson: "5", displayInput: "5-word anagram group", displayExpected: "5" },
      { id: "h7", argsJson: '[["cab", "tin", "pew", "duh", "may", "ill", "buy", "bar", "max", "doc"]]', expectedJson: "1", displayInput: "10 distinct non-anagrams", displayExpected: "1" },
    ],
  },
  {
    id: 53,
    slug: "count-k-diff-pairs",
    difficulty: "medium",
    category: "hashing",
    functionName: "count_distinct_k_diff_pairs",
    title: {
      uz: "Farqi K ga teng noyob juftliklar",
      ru: "Количество уникальных пар с разностью K",
      en: "Distinct K-Diff Pairs Count",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va butun `k` soni berilgan. Ro'yxatning har xil indekslardagi elementlaridan tashkil topgan va `b - a == k` shartini qanoatlantiruvchi takrorlanmas qiymat juftliklari `(a, b)` sonini qaytaring (`k < 0` bo'lsa `0`).",
      ru: "Дан список целых чисел `nums` и число `k`. Верните количество уникальных пар значений `(a, b)` из различных позиций списка таких, что `b - a == k` (при `k < 0` верните `0`).",
      en: "Given an integer list `nums` and integer `k`, return the count of unique value pairs `(a, b)` formed from distinct indices such that `b - a == k` (`0` if `k < 0`).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^6 <= nums[i], k <= 10^6",
      ru: "0 <= len(nums) <= 10^4, -10^6 <= nums[i], k <= 10^6",
      en: "0 <= len(nums) <= 10^4, -10^6 <= nums[i], k <= 10^6",
    },
    starterCode: `def count_distinct_k_diff_pairs(nums, k):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "frequency-pair-lookup",
      inspiredConcepts: ["leetcode:k-diff-pairs", "algomaster:hash-counting"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 1, 4, 1, 5], 2]", expectedJson: "2", displayInput: "nums = [3, 1, 4, 1, 5], k = 2", displayExpected: "2" },
      { id: "s2", argsJson: "[[1, 3, 1, 5, 4], 0]", expectedJson: "1", displayInput: "nums = [1, 3, 1, 5, 4], k = 0", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[1, 2, 3], -1]", expectedJson: "0", displayInput: "nums = [1, 2, 3], k = -1", displayExpected: "0" },
      { id: "h2", argsJson: "[[1, 2, 3], 0]", expectedJson: "0", displayInput: "nums = [1, 2, 3], k = 0", displayExpected: "0" },
      { id: "h3", argsJson: "[[1, 1, 1, 1], 0]", expectedJson: "1", displayInput: "nums = [1, 1, 1, 1], k = 0", displayExpected: "1" },
      { id: "h4", argsJson: "[[], 2]", expectedJson: "0", displayInput: "nums = [], k = 2", displayExpected: "0" },
      { id: "h5", argsJson: "[[-1, -2, -3], 1]", expectedJson: "2", displayInput: "nums = [-1, -2, -3], k = 1", displayExpected: "2" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 5], 1]", expectedJson: "4", displayInput: "nums = [1, 2, 3, 4, 5], k = 1", displayExpected: "4" },
      { id: "h7", argsJson: "[[2, 2, 4, 4, 6], 2]", expectedJson: "2", displayInput: "nums = [2, 2, 4, 4, 6], k = 2", displayExpected: "2" },
    ],
  },
  {
    id: 54,
    slug: "count-zero-sum-quads",
    difficulty: "hard",
    category: "hashing",
    functionName: "count_four_sum_zero",
    title: {
      uz: "Yig'indisi 0 ga teng to'rtliklar soni",
      ru: "Количество четвёрок с суммой 0",
      en: "Zero-Sum Quadruplets Count",
    },
    statement: {
      uz: "Teng uzunlikdagi to'rtta butun sonlar ro'yxati `a`, `b`, `c`, `d` berilgan. `a[i] + b[j] + c[k] + d[l] == 0` tenglamasini qanoatlantiruvchi `(i, j, k, l)` indeks to'rtliklari sonini `O(n^2)` vaqtda toping.",
      ru: "Даны четыре списка целых чисел одинаковой длины `a`, `b`, `c`, `d`. Найдите количество четвёрок индексов `(i, j, k, l)`, для которых `a[i] + b[j] + c[k] + d[l] == 0`, за `O(n^2)`.",
      en: "Given four equal-length integer lists `a`, `b`, `c`, and `d`, return the number of index tuples `(i, j, k, l)` such that `a[i] + b[j] + c[k] + d[l] == 0` in `O(n^2)` time.",
    },
    constraints: {
      uz: "0 <= n <= 200, -10^5 <= val <= 10^5",
      ru: "0 <= n <= 200, -10^5 <= val <= 10^5",
      en: "0 <= n <= 200, -10^5 <= val <= 10^5",
    },
    starterCode: `def count_four_sum_zero(a, b, c, d):
    # Write your solution using meet-in-the-middle hashing
    pass
`,
    editorialMeta: {
      patternTag: "meet-in-the-middle-hash",
      inspiredConcepts: ["usaco:meet-in-the-middle", "leetcode:4sum-ii"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2], [-2, -1], [-1, 2], [0, 2]]", expectedJson: "2", displayInput: "a=[1,2], b=[-2,-1], c=[-1,2], d=[0,2]", displayExpected: "2" },
      { id: "s2", argsJson: "[[0], [0], [0], [0]]", expectedJson: "1", displayInput: "a=[0], b=[0], c=[0], d=[0]", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], [], [], []]", expectedJson: "0", displayInput: "all empty", displayExpected: "0" },
      { id: "h2", argsJson: "[[1], [1], [1], [1]]", expectedJson: "0", displayInput: "all ones", displayExpected: "0" },
      { id: "h3", argsJson: "[[-1, -1], [-1, 1], [-1, 1], [1, -1]]", expectedJson: "6", displayInput: "negative/positive mix", displayExpected: "6" },
      { id: "h4", argsJson: "[[0, 0], [0, 0], [0, 0], [0, 0]]", expectedJson: "16", displayInput: "all zeros n=2", displayExpected: "16" },
      { id: "h5", argsJson: "[[1, -1], [1, -1], [1, -1], [1, -1]]", expectedJson: "6", displayInput: "alternating 1/-1 n=2", displayExpected: "6" },
      { id: "h6", argsJson: "[[1, 2, 3], [-1, -2, -3], [1, 2, 3], [-1, -2, -3]]", expectedJson: "19", displayInput: "symmetric n=3", displayExpected: "19" },
      {
        id: "h7",
        argsJson: JSON.stringify([Array(20).fill(0), Array(20).fill(0), Array(20).fill(0), Array(20).fill(0)]),
        expectedJson: "160000",
        displayInput: "all zeros n=20 (20^4 = 160000)",
        displayExpected: "160000",
      },
    ],
  },
];
