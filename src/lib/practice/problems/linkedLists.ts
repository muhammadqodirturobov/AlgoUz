import type { PracticeProblem } from "../types";

export const LINKED_LISTS_PROBLEMS: PracticeProblem[] = [
  {
    id: 17,
    slug: "reverse-linked-list",
    difficulty: "easy",
    category: "linkedList",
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
      {
        id: "h3",
        argsJson: "[[1, 2, 1, 3]]",
        expectedJson: "[3, 1, 2, 1]",
        displayInput: "head = [1, 2, 1, 3]",
        displayExpected: "[3, 1, 2, 1]",
      },
    ],
  },
];
