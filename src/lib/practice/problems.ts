import type { PracticeProblem } from "@/lib/practice/types";

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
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
    ],
  },
  {
    id: 2,
    slug: "count-vowels",
    difficulty: "easy",
    category: "strings",
    functionName: "count_vowels",
    title: {
      uz: "Unli harflarni sanash",
      ru: "Подсчёт гласных букв",
      en: "Count Vowels",
    },
    statement: {
      uz: "Ingliz alifbosi harflaridan iborat `s` satri berilgan. Undagi unli harflar (`a, e, i, o, u`, katta va kichik) sonini qaytaring.",
      ru: "Дана строка `s` из латинских символов. Верните количество гласных букв (`a, e, i, o, u` в любом регистре).",
      en: "Given a string `s`, return the count of English vowels (`a, e, i, o, u`, case-insensitive).",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def count_vowels(s):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: '["AlgoUZ Platform"]',
        expectedJson: "5",
        displayInput: 's = "AlgoUZ Platform"',
        displayExpected: "5",
      },
      {
        id: "s2",
        argsJson: '["rhythm"]',
        expectedJson: "0",
        displayInput: 's = "rhythm"',
        displayExpected: "0",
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
        argsJson: '["AEIOUaeiou"]',
        expectedJson: "10",
        displayInput: 's = "AEIOUaeiou"',
        displayExpected: "10",
      },
    ],
  },
  {
    id: 3,
    slug: "reverse-words-order",
    difficulty: "easy",
    category: "strings",
    functionName: "reverse_words",
    title: {
      uz: "So'zlar tartibini teskari qilish",
      ru: "Обратный порядок слов",
      en: "Reverse Word Order",
    },
    statement: {
      uz: "Bo'shliqlar bilan ajratilgan so'zlardan iborat `s` satri berilgan. Ortiqcha bo'shliqlarni olib tashlab, so'zlar tartibini teskari qilib qaytaring.",
      ru: "Дана строка `s`, состоящая из слов, разделённых пробелами. Удалите лишние пробелы и верните слова в обратном порядке через один пробел.",
      en: "Given a string `s` of space-separated words, trim extra spaces and return the words in reversed order separated by a single space.",
    },
    constraints: {
      uz: "1 <= len(s) <= 10^4",
      ru: "1 <= len(s) <= 10^4",
      en: "1 <= len(s) <= 10^4",
    },
    starterCode: `def reverse_words(s):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: '["  hello   world  "]',
        expectedJson: '"world hello"',
        displayInput: 's = "  hello   world  "',
        displayExpected: '"world hello"',
      },
      {
        id: "s2",
        argsJson: '["algo uz lab"]',
        expectedJson: '"lab uz algo"',
        displayInput: 's = "algo uz lab"',
        displayExpected: '"lab uz algo"',
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: '["single"]',
        expectedJson: '"single"',
        displayInput: 's = "single"',
        displayExpected: '"single"',
      },
      {
        id: "h2",
        argsJson: '["   a   b   c   "]',
        expectedJson: '"c b a"',
        displayInput: 's = "   a   b   c   "',
        displayExpected: '"c b a"',
      },
      {
        id: "h3",
        argsJson: '["   "]',
        expectedJson: '""',
        displayInput: 's = "   "',
        displayExpected: '""',
      },
    ],
  },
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
    ],
  },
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
    ],
  },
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
    ],
  },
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
    id: 10,
    slug: "valid-brackets",
    difficulty: "medium",
    category: "stack",
    functionName: "is_valid_brackets",
    title: {
      uz: "To'g'ri qavslar ketma-ketligi",
      ru: "Корректная скобочная последовательность",
      en: "Valid Parentheses",
    },
    statement: {
      uz: "`()[]{}` belgilaridan iborat `s` satri berilgan. Qavslar to'g'ri tartibda ochilib-yopilgan bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Дана строка `s` из символов `()[]{}`. Верните `True`, если все скобки открыты и закрыты в правильном порядке, иначе `False`.",
      en: "Given a string `s` containing `()[]{}`, return `True` if the brackets are properly nested and matched; otherwise return `False`.",
    },
    constraints: {
      uz: "1 <= len(s) <= 10^4",
      ru: "1 <= len(s) <= 10^4",
      en: "1 <= len(s) <= 10^4",
    },
    starterCode: `def is_valid_brackets(s):
    # Write your solution here
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: '["({[]})"]',
        expectedJson: "true",
        displayInput: 's = "({[]})"',
        displayExpected: "True",
      },
      {
        id: "s2",
        argsJson: '["([)]"]',
        expectedJson: "false",
        displayInput: 's = "([)]"',
        displayExpected: "False",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: '["]"]',
        expectedJson: "false",
        displayInput: 's = "]"',
        displayExpected: "False",
      },
      {
        id: "h2",
        argsJson: '["()[]{}"]',
        expectedJson: "true",
        displayInput: 's = "()[]{}"',
        displayExpected: "True",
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
    ],
  },
  {
    id: 12,
    slug: "longest-unique-substring",
    difficulty: "medium",
    category: "twoPointers",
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
    ],
  },
  {
    id: 17,
    slug: "reverse-linked-list",
    difficulty: "easy",
    category: "twoPointers",
    functionName: "reverse_linked_list",
    title: {
      uz: "Bog'langan ro'yxatni teskari qilish",
      ru: "Разворот связного списка",
      en: "Reverse Linked List",
    },
    statement: {
      uz: "Bir yo'nalishli bog'langan ro'yxat tugunlarining qiymatlari `values` berilgan. Ko'rsatkichlarni (`prev`, `curr`, `next`) teskari yo'naltirib, teskari tartibdagi tugun qiymatlari ro'yxatini qaytaring.",
      ru: "Даны значения узлов односвязного списка `values`. Разверните указатели (`prev`, `curr`, `next`) и верните список значений узлов в обратном порядке.",
      en: "Given the node values `values` of a singly linked list, reverse its pointers (`prev`, `curr`, `next`) and return the reversed list of node values.",
    },
    constraints: {
      uz: "0 <= len(values) <= 5000",
      ru: "0 <= len(values) <= 5000",
      en: "0 <= len(values) <= 5000",
    },
    starterCode: `def reverse_linked_list(values):
    # Reverse using prev, curr, next_node pointers
    pass
`,
    sampleCases: [
      {
        id: "s1",
        argsJson: "[[1, 2, 3, 4, 5]]",
        expectedJson: "[5, 4, 3, 2, 1]",
        displayInput: "head = [1, 2, 3, 4, 5]",
        displayExpected: "[5, 4, 3, 2, 1]",
      },
      {
        id: "s2",
        argsJson: "[[1, 2]]",
        expectedJson: "[2, 1]",
        displayInput: "head = [1, 2]",
        displayExpected: "[2, 1]",
      },
    ],
    hiddenCases: [
      {
        id: "h1",
        argsJson: "[[]]",
        expectedJson: "[]",
        displayInput: "head = []",
        displayExpected: "[]",
      },
      {
        id: "h2",
        argsJson: "[[42]]",
        expectedJson: "[42]",
        displayInput: "head = [42]",
        displayExpected: "[42]",
      },
    ],
  },
];

export function getProblemBySlug(slug: string): PracticeProblem | undefined {
  return PRACTICE_PROBLEMS.find((p) => p.slug === slug);
}
