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
];
