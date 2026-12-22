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
];
