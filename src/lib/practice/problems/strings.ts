import type { PracticeProblem } from "../types";

export const STRINGS_PROBLEMS: PracticeProblem[] = [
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
      {
        id: "h3",
        argsJson: '["123!@# aE?"]',
        expectedJson: "2",
        displayInput: 's = "123!@# aE?"',
        displayExpected: "2",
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
      {
        id: "h4",
        argsJson: '["    one   two   three   four  "]',
        expectedJson: '"four three two one"',
        displayInput: 's = "    one   two   three   four  "',
        displayExpected: '"four three two one"',
      },
    ],
  },
];
