import type { PracticeProblem } from "../types";

export const STACKS_QUEUES_PROBLEMS: PracticeProblem[] = [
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
      {
        id: "h3",
        argsJson: '["((("]',
        expectedJson: "false",
        displayInput: 's = "((("',
        displayExpected: "False",
      },
      {
        id: "h4",
        argsJson: '["["]',
        expectedJson: "false",
        displayInput: 's = "["',
        displayExpected: "False",
      },
      {
        id: "h5",
        argsJson: '["({[()]})"]',
        expectedJson: "true",
        displayInput: 's = "({[()]})"',
        displayExpected: "True",
      },
    ],
  },
];
