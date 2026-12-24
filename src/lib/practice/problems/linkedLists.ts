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
  {
    id: 89,
    slug: "middle-node-value",
    difficulty: "easy",
    category: "linkedList",
    functionName: "middle_node_value",
    title: {
      uz: "Bog'langan ro'yxatning o'rta tuguni",
      ru: "Средний узел связного списка",
      en: "Middle Node Value",
    },
    statement: {
      uz: "Bir yo'nalishli bog'langan ro'yxat qiymatlari `values` berilgan. Tez va sekin ko'rsatkichlar (`slow`, `fast`) yordamida o'rta tugun qiymatini `O(n)` vaqt va `O(1)` xotirada qaytaring. Tugunlar soni juft bo'lsa ikkinchi o'rta tugunni, ro'yxat bo'sh bo'lsa `None` qaytaring.",
      ru: "Даны значения узлов односвязного списка `values`. С помощью быстрого и медленного указателей (`slow`, `fast`) верните значение среднего узла за `O(n)` времени и `O(1)` памяти. При чётной длине верните второй средний узел; при пустом списке — `None`.",
      en: "Given node values `values` of a singly linked list, return the value of the middle node using slow/fast pointers in `O(n)` time and `O(1)` space. Return the second middle node on even lengths, or `None` if empty.",
    },
    constraints: {
      uz: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      ru: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      en: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
    },
    starterCode: `def middle_node_value(values):
    # Advance slow by 1 step and fast by 2 steps
    pass
`,
    editorialMeta: {
      patternTag: "fast-slow-middle-node",
      inspiredConcepts: ["leetcode:middle-of-the-linked-list", "algomaster:fast-slow-pointers"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "3", displayInput: "values = [1, 2, 3, 4, 5]", displayExpected: "3" },
      { id: "s2", argsJson: "[[1, 2, 3, 4, 5, 6]]", expectedJson: "4", displayInput: "values = [1, 2, 3, 4, 5, 6]", displayExpected: "4" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "null", displayInput: "empty list", displayExpected: "None" },
      { id: "h2", argsJson: "[[9]]", expectedJson: "9", displayInput: "single node", displayExpected: "9" },
      { id: "h3", argsJson: "[[10, 20]]", expectedJson: "20", displayInput: "two nodes returns second", displayExpected: "20" },
      { id: "h4", argsJson: "[[-5, -2, 0]]", expectedJson: "-2", displayInput: "odd length with negatives", displayExpected: "-2" },
      { id: "h5", argsJson: "[[7, 7, 7, 7]]", expectedJson: "7", displayInput: "duplicate values", displayExpected: "7" },
      { id: "h6", argsJson: "[[100, -100, 50, -50]]", expectedJson: "50", displayInput: "even len = 4 with negatives", displayExpected: "50" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i + 1)]), expectedJson: "501", displayInput: "values = [1..1000]", displayExpected: "501" },
    ],
  },
  {
    id: 90,
    slug: "merge-two-sorted-lists",
    difficulty: "easy",
    category: "linkedList",
    functionName: "merge_sorted_lists",
    title: {
      uz: "Ikki saralangan bog'langan ro'yxatni birlashtirish",
      ru: "Слияние двух отсортированных связных списков",
      en: "Merge Two Sorted Linked Lists",
    },
    statement: {
      uz: "O'sish tartibida saralangan ikkita bog'langan ro'yxat qiymatlari `a` va `b` berilgan. Soxta bosh tugun (`dummy`) va ikki ko'rsatkich usuli bilan ularni bitta saralangan ro'yxatga `O(n + m)` vaqtda birlashtiring.",
      ru: "Даны значения двух отсортированных по возрастанию связных списков `a` и `b`. Объедините их в один отсортированный список за `O(n + m)` с помощью фиктивной головы (`dummy`) и двух указателей.",
      en: "Given node values `a` and `b` of two ascending sorted linked lists, merge them into one sorted list in `O(n + m)` time using a dummy head and two pointers.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 5000, -10^9 <= a[i], b[j] <= 10^9",
      ru: "0 <= len(a), len(b) <= 5000, -10^9 <= a[i], b[j] <= 10^9",
      en: "0 <= len(a), len(b) <= 5000, -10^9 <= a[i], b[j] <= 10^9",
    },
    starterCode: `def merge_sorted_lists(a, b):
    # Merge using two pointers (or dummy head ListNode)
    pass
`,
    editorialMeta: {
      patternTag: "dummy-head-merge-lists",
      inspiredConcepts: ["leetcode:merge-two-sorted-lists", "algomaster:linked-list-merge"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 4], [1, 3, 4]]", expectedJson: "[1, 1, 2, 3, 4, 4]", displayInput: "a = [1,2,4], b = [1,3,4]", displayExpected: "[1, 1, 2, 3, 4, 4]" },
      { id: "s2", argsJson: "[[], [0]]", expectedJson: "[0]", displayInput: "a = [], b = [0]", displayExpected: "[0]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], []]", expectedJson: "[]", displayInput: "both empty", displayExpected: "[]" },
      { id: "h2", argsJson: "[[5, 10], []]", expectedJson: "[5, 10]", displayInput: "second empty", displayExpected: "[5, 10]" },
      { id: "h3", argsJson: "[[-10, -3, 2], [-7, -3, 8]]", expectedJson: "[-10, -7, -3, -3, 2, 8]", displayInput: "negatives and duplicates", displayExpected: "[-10, -7, -3, -3, 2, 8]" },
      { id: "h4", argsJson: "[[1, 2, 3], [10, 20]]", expectedJson: "[1, 2, 3, 10, 20]", displayInput: "disjoint ranges", displayExpected: "[1, 2, 3, 10, 20]" },
      { id: "h5", argsJson: "[[10, 20], [1, 2, 3]]", expectedJson: "[1, 2, 3, 10, 20]", displayInput: "reversed disjoint ranges", displayExpected: "[1, 2, 3, 10, 20]" },
      { id: "h6", argsJson: "[[2, 2, 2], [2, 2]]", expectedJson: "[2, 2, 2, 2, 2]", displayInput: "all duplicates", displayExpected: "[2, 2, 2, 2, 2]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 500 }, (_, i) => i * 2), Array.from({ length: 500 }, (_, i) => i * 2 + 1)]), expectedJson: JSON.stringify(Array.from({ length: 1000 }, (_, i) => i)), displayInput: "500 evens + 500 odds", displayExpected: "[0..999]" },
    ],
  },
  {
    id: 91,
    slug: "dedupe-sorted-list-nodes",
    difficulty: "easy",
    category: "linkedList",
    functionName: "remove_sorted_dupes",
    title: {
      uz: "Saralangan ro'yxatdan takroriy tugunlarni o'chirish",
      ru: "Удаление дубликатов из отсортированного списка",
      en: "Remove Duplicates from Sorted List",
    },
    statement: {
      uz: "Saralangan bir yo'nalishli bog'langan ro'yxat qiymatlari `values` berilgan. Har bir qiymat faqat bir marta qoladigan qilib takroriy tugunlarni o'chirib, natijaviy tugun qiymatlarini `O(n)` vaqtda qaytaring.",
      ru: "Даны значения узлов отсортированного односвязного списка `values`. Удалите повторяющиеся узлы так, чтобы каждое значение встречалось ровно один раз, за `O(n)`.",
      en: "Given node values `values` of a sorted singly linked list, unlink duplicate nodes so each distinct value appears once, returning the resulting values in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      ru: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      en: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
    },
    starterCode: `def remove_sorted_dupes(values):
    # Skip consecutive nodes sharing the same value
    pass
`,
    editorialMeta: {
      patternTag: "linked-list-skip-duplicates",
      inspiredConcepts: ["leetcode:remove-duplicates-from-sorted-list", "algomaster:linked-list-deletion"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 1, 2]]", expectedJson: "[1, 2]", displayInput: "values = [1, 1, 2]", displayExpected: "[1, 2]" },
      { id: "s2", argsJson: "[[1, 1, 2, 3, 3]]", expectedJson: "[1, 2, 3]", displayInput: "values = [1, 1, 2, 3, 3]", displayExpected: "[1, 2, 3]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[4]]", expectedJson: "[4]", displayInput: "single node", displayExpected: "[4]" },
      { id: "h3", argsJson: "[[8, 8, 8, 8]]", expectedJson: "[8]", displayInput: "all duplicates", displayExpected: "[8]" },
      { id: "h4", argsJson: "[[-5, -5, -1, 0, 0, 0, 2]]", expectedJson: "[-5, -1, 0, 2]", displayInput: "negatives and zero runs", displayExpected: "[-5, -1, 0, 2]" },
      { id: "h5", argsJson: "[[1, 2, 3, 4]]", expectedJson: "[1, 2, 3, 4]", displayInput: "already unique", displayExpected: "[1, 2, 3, 4]" },
      { id: "h6", argsJson: "[[1, 2, 2, 2, 3, 3, 4, 4, 4, 4]]", expectedJson: "[1, 2, 3, 4]", displayInput: "varying run lengths", displayExpected: "[1, 2, 3, 4]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => Math.floor(i / 5))]), expectedJson: JSON.stringify(Array.from({ length: 200 }, (_, i) => i)), displayInput: "1000 nodes with runs of 5", displayExpected: "[0..199]" },
    ],
  },
  {
    id: 92,
    slug: "remove-nth-from-tail",
    difficulty: "medium",
    category: "linkedList",
    functionName: "remove_nth_from_end",
    title: {
      uz: "Oxiridan N-chi tugunni o'chirish",
      ru: "Удалить N-й узел с конца",
      en: "Remove Nth Node from End",
    },
    statement: {
      uz: "Bir yo'nalishli bog'langan ro'yxat qiymatlari `values` va musbat `n` soni berilgan. Ikki ko'rsatkich orasida `n` qadam farq ushlab, oxiridan `n`-chi tugunni o'chiring va natijani bitta `O(L)` o'tishda qaytaring (`n <= 0` yoki `n > len(values)` bo'lsa ro'yxat o'zgarishsiz qoladi).",
      ru: "Даны значения узлов односвязного списка `values` и целое `n`. За один проход `O(L)` с двумя указателями на расстоянии `n` удалите `n`-й узел с конца (если `n <= 0` или `n > len(values)`, верните список без изменений).",
      en: "Given singly linked list values `values` and integer `n`, remove the `n`-th node from the end in one `O(L)` pass using two pointers spaced `n` apart (leave unchanged if `n <= 0` or `n > len(values)`).",
    },
    constraints: {
      uz: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      ru: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      en: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
    },
    starterCode: `def remove_nth_from_end(values, n):
    # Use a dummy head and advance fast by n + 1 steps
    pass
`,
    editorialMeta: {
      patternTag: "two-pointer-tail-deletion",
      inspiredConcepts: ["leetcode:remove-nth-node-from-end", "algomaster:linked-list-dummy-head"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, 4, 5], 2]", expectedJson: "[1, 2, 3, 5]", displayInput: "values = [1,2,3,4,5], n = 2", displayExpected: "[1, 2, 3, 5]" },
      { id: "s2", argsJson: "[[1], 1]", expectedJson: "[]", displayInput: "values = [1], n = 1", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 1]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[1, 2, 3], 3]", expectedJson: "[2, 3]", displayInput: "remove head node", displayExpected: "[2, 3]" },
      { id: "h3", argsJson: "[[1, 2, 3], 1]", expectedJson: "[1, 2]", displayInput: "remove tail node", displayExpected: "[1, 2]" },
      { id: "h4", argsJson: "[[1, 2, 3], 0]", expectedJson: "[1, 2, 3]", displayInput: "n = 0 unchanged", displayExpected: "[1, 2, 3]" },
      { id: "h5", argsJson: "[[1, 2, 3], 5]", expectedJson: "[1, 2, 3]", displayInput: "n > length unchanged", displayExpected: "[1, 2, 3]" },
      { id: "h6", argsJson: "[[-4, -2, -2, 7, 9], 4]", expectedJson: "[-4, -2, 7, 9]", displayInput: "negatives and duplicates", displayExpected: "[-4, -2, 7, 9]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i), 500]), expectedJson: JSON.stringify(Array.from({ length: 1000 }, (_, i) => i).filter((x) => x !== 500)), displayInput: "1000 nodes, remove 500th from end", displayExpected: "[0..499, 501..999]" },
    ],
  },
  {
    id: 93,
    slug: "detect-cycle-entry",
    difficulty: "medium",
    category: "linkedList",
    functionName: "find_cycle_entry_index",
    title: {
      uz: "Sikl boshlanish tugunini topish (Floyd)",
      ru: "Точка входа в цикл (алгоритм Флойда)",
      en: "Linked List Cycle Entry Index",
    },
    statement: {
      uz: "Tugun qiymatlari `values` va `pos` indeksi berilgan (`0 <= pos < len(values)` bo'lsa oxirgi tugun `pos`-indeksli tugunga ulanib sikl hosil qiladi, `-1` bo'lsa sikl yo'q). Tugunlarni bog'lab, `pos` ni to'g'ridan-to'g'ri qaytarmasdan Floydning tez-sekin ko'rsatkich algoritmi bilan sikl boshlanish indeksini (`O(n)` vaqt, `O(1)` qo'shimcha xotira) toping; sikl bo'lmasa `-1` qaytaring.",
      ru: "Даны значения узлов `values` и индекс `pos` (если `0 <= pos < len(values)`, хвост указывает на узел `pos`, образуя цикл; `-1` — цикла нет). Постройте связный список и найдите индекс входа в цикл алгоритмом Флойда за `O(n)` и `O(1)` дополнительной памяти (не возвращайте `pos` напрямую); если цикла нет — `-1`.",
      en: "Given node values `values` and index `pos` (if `0 <= pos < len(values)`, the tail connects back to node `pos` to form a cycle; `-1` means acyclic), build the linked list and find the cycle entry index using Floyd's tortoise-and-hare algorithm (`O(n)` time, `O(1)` extra space; do not simply return `pos`). Return `-1` if acyclic.",
    },
    constraints: {
      uz: "0 <= len(values) <= 5000, -1 <= pos < len(values)",
      ru: "0 <= len(values) <= 5000, -1 <= pos < len(values)",
      en: "0 <= len(values) <= 5000, -1 <= pos < len(values)",
    },
    starterCode: `class ListNode:
    def __init__(self, val, idx, nxt=None):
        self.val = val
        self.idx = idx
        self.next = nxt

def find_cycle_entry_index(values, pos):
    # Build nodes with optional cycle, then run Floyd's two-phase pointer check
    pass
`,
    editorialMeta: {
      patternTag: "floyd-cycle-entry",
      inspiredConcepts: ["leetcode:linked-list-cycle-ii", "algomaster:floyd-cycle"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 2, 0, -4], 1]", expectedJson: "1", displayInput: "values = [3,2,0,-4], pos = 1", displayExpected: "1" },
      { id: "s2", argsJson: "[[1, 2, 3], -1]", expectedJson: "-1", displayInput: "values = [1,2,3], pos = -1", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], -1]", expectedJson: "-1", displayInput: "empty list", displayExpected: "-1" },
      { id: "h2", argsJson: "[[42], -1]", expectedJson: "-1", displayInput: "single node acyclic", displayExpected: "-1" },
      { id: "h3", argsJson: "[[42], 0]", expectedJson: "0", displayInput: "single node self-loop", displayExpected: "0" },
      { id: "h4", argsJson: "[[10, 20, 30, 40], 0]", expectedJson: "0", displayInput: "cycle back to head", displayExpected: "0" },
      { id: "h5", argsJson: "[[5, 5, 5, 5, 5], 3]", expectedJson: "3", displayInput: "duplicate values cycle at 3", displayExpected: "3" },
      { id: "h6", argsJson: "[[1, 2, 3, 4, 5], 4]", expectedJson: "4", displayInput: "tail loops to itself", displayExpected: "4" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 600 }, (_, i) => i - 300), 273]), expectedJson: "273", displayInput: "600 nodes with negatives, cycle at 273", displayExpected: "273" },
    ],
  },
  {
    id: 94,
    slug: "add-reversed-digit-lists",
    difficulty: "medium",
    category: "linkedList",
    functionName: "add_digit_lists",
    title: {
      uz: "Teskari raqamli ro'yxatlarni qo'shish",
      ru: "Сложение чисел в обратных связных списках",
      en: "Add Two Reversed-Digit Lists",
    },
    statement: {
      uz: "Ikki manfiy bo'lmagan butun son teskari tartibda bitta raqamli tugunlar ro'yxati (`a` va `b`) ko'rinishida berilgan (masalan, `[2, 4, 3]` son `342` ni bildiradi). Tugunlar bo'ylab ko'chirish (`carry`) bilan ularni qo'shib, yig'indini ham xuddi shunday teskari raqamli ro'yxat ko'rinishida qaytaring.",
      ru: "Два неотрицательных числа заданы списками цифр в обратном порядке `a` и `b` (например, `[2, 4, 3]` означает `342`). Сложите их поразрядно с переносом `carry` и верните сумму в том же формате.",
      en: "Two non-negative integers are given as linked lists of single digits in reverse order (`[2, 4, 3]` represents `342`). Add them digit-by-digit with carry propagation and return the sum in the same reversed-digit list format.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 5000, 0 <= a[i], b[j] <= 9",
      ru: "0 <= len(a), len(b) <= 5000, 0 <= a[i], b[j] <= 9",
      en: "0 <= len(a), len(b) <= 5000, 0 <= a[i], b[j] <= 9",
    },
    starterCode: `def add_digit_lists(a, b):
    # Propagate carry while either list or carry remains
    pass
`,
    editorialMeta: {
      patternTag: "linked-list-carry-addition",
      inspiredConcepts: ["leetcode:add-two-numbers", "algomaster:linked-list-arithmetic"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 4, 3], [5, 6, 4]]", expectedJson: "[7, 0, 8]", displayInput: "a = [2,4,3], b = [5,6,4]", displayExpected: "[7, 0, 8]" },
      { id: "s2", argsJson: "[[9, 9, 9], [1]]", expectedJson: "[0, 0, 0, 1]", displayInput: "a = [9,9,9], b = [1]", displayExpected: "[0, 0, 0, 1]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[0], [0]]", expectedJson: "[0]", displayInput: "0 + 0", displayExpected: "[0]" },
      { id: "h2", argsJson: "[[], [5, 2]]", expectedJson: "[5, 2]", displayInput: "empty + 25", displayExpected: "[5, 2]" },
      { id: "h3", argsJson: "[[], []]", expectedJson: "[]", displayInput: "both empty", displayExpected: "[]" },
      { id: "h4", argsJson: "[[9, 9, 9, 9, 9, 9, 9], [9, 9, 9, 9]]", expectedJson: "[8, 9, 9, 9, 0, 0, 0, 1]", displayInput: "unequal lengths carry chain", displayExpected: "[8,9,9,9,0,0,0,1]" },
      { id: "h5", argsJson: "[[5], [5]]", expectedJson: "[0, 1]", displayInput: "single digit carry overflow", displayExpected: "[0, 1]" },
      { id: "h6", argsJson: "[[1, 8], [0]]", expectedJson: "[1, 8]", displayInput: "81 + 0", displayExpected: "[1, 8]" },
      { id: "h7", argsJson: JSON.stringify([Array(200).fill(9), [1]]), expectedJson: JSON.stringify([...Array(200).fill(0), 1]), displayInput: "200 nines + 1", displayExpected: "[0*200, 1]" },
    ],
  },
  {
    id: 95,
    slug: "reorder-list-zip",
    difficulty: "medium",
    category: "linkedList",
    functionName: "reorder_list_fold",
    title: {
      uz: "Ro'yxatni chetlardan ichkariga qayta tartiblash",
      ru: "Перестановка списка с чередованием краёв",
      en: "Reorder List by Folding Ends",
    },
    statement: {
      uz: "`L0, L1, ..., Ln` tugunlar qiymatlari berilgan. Ularni `L0, Ln, L1, Ln-1, L2, Ln-2, ...` tartibida `O(n)` vaqt va `O(1)` qo'shimcha xotira (bog'langan ro'yxatda: o'rtasidan bo'lish, ikkinchi yarmini teskari qilish va navbatma-navbat ulash) usuli bilan qayta tartiblang.",
      ru: "Даны значения узлов `L0, L1, ..., Ln`. Переупорядочьте их как `L0, Ln, L1, Ln-1, L2, Ln-2, ...` за `O(n)` (классический приём для связного списка: найти середину, развернуть вторую половину и слить с чередованием).",
      en: "Given node values `L0, L1, ..., Ln`, reorder them as `L0, Ln, L1, Ln-1, L2, Ln-2, ...` in `O(n)` time (via splitting at the middle, reversing the second half, and interleaving).",
    },
    constraints: {
      uz: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      ru: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
      en: "0 <= len(values) <= 10^4, -10^9 <= values[i] <= 10^9",
    },
    starterCode: `def reorder_list_fold(values):
    # Split at middle -> reverse second half -> interleave
    pass
`,
    editorialMeta: {
      patternTag: "linked-list-split-reverse-merge",
      inspiredConcepts: ["leetcode:reorder-list", "algomaster:linked-list-composite"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, 4]]", expectedJson: "[1, 4, 2, 3]", displayInput: "values = [1, 2, 3, 4]", displayExpected: "[1, 4, 2, 3]" },
      { id: "s2", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "[1, 5, 2, 4, 3]", displayInput: "values = [1, 2, 3, 4, 5]", displayExpected: "[1, 5, 2, 4, 3]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[7]]", expectedJson: "[7]", displayInput: "single node", displayExpected: "[7]" },
      { id: "h3", argsJson: "[[1, 2]]", expectedJson: "[1, 2]", displayInput: "two nodes unchanged", displayExpected: "[1, 2]" },
      { id: "h4", argsJson: "[[1, 2, 3]]", expectedJson: "[1, 3, 2]", displayInput: "three nodes", displayExpected: "[1, 3, 2]" },
      { id: "h5", argsJson: "[[-10, -5, 0, 5, 10, 15]]", expectedJson: "[-10, 15, -5, 10, 0, 5]", displayInput: "even len with negatives", displayExpected: "[-10, 15, -5, 10, 0, 5]" },
      { id: "h6", argsJson: "[[2, 2, 3, 3, 2]]", expectedJson: "[2, 2, 2, 3, 3]", displayInput: "duplicate values", displayExpected: "[2, 2, 2, 3, 3]" },
      { id: "h7", argsJson: "[[10, 20, 30, 40, 50, 60, 70]]", expectedJson: "[10, 70, 20, 60, 30, 50, 40]", displayInput: "odd len = 7", displayExpected: "[10,70,20,60,30,50,40]" },
    ],
  },
  {
    id: 96,
    slug: "reverse-nodes-in-k-groups",
    difficulty: "hard",
    category: "linkedList",
    functionName: "reverse_k_groups",
    title: {
      uz: "Tugunlarni K tadan guruhlab teskari qilish",
      ru: "Разворот узлов группами по K",
      en: "Reverse Nodes in K-Groups",
    },
    statement: {
      uz: "Bir yo'nalishli bog'langan ro'yxat qiymatlari `values` va `k >= 1` butun soni berilgan. Ro'yxat tugunlarini ketma-ket `k` tadan guruhlarga bo'lib, har bir to'liq guruhni teskari tartibda bog'lang. Oxirida `k` dan kam tugun qolsa, ular o'z tartibida qoladi (`O(n)` vaqt, tugun ko'rsatkichlarida `O(1)` qo'shimcha xotira).",
      ru: "Даны значения узлов односвязного списка `values` и целое `k >= 1`. Разверните каждую полную группу из `k` подряд идущих узлов; если в конце осталось меньше `k` узлов, оставьте их в исходном порядке.",
      en: "Given node values `values` of a singly linked list and `k >= 1`, reverse every full consecutive group of `k` nodes while keeping any trailing group shorter than `k` in its original order.",
    },
    constraints: {
      uz: "0 <= len(values) <= 10^4, 1 <= k <= 10^4",
      ru: "0 <= len(values) <= 10^4, 1 <= k <= 10^4",
      en: "0 <= len(values) <= 10^4, 1 <= k <= 10^4",
    },
    starterCode: `def reverse_k_groups(values, k):
    # Check k nodes exist, reverse that block in place, reconnect tail
    pass
`,
    editorialMeta: {
      patternTag: "linked-list-k-group-reverse",
      inspiredConcepts: ["leetcode:reverse-nodes-in-k-group", "algomaster:linked-list-hard"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3, 4, 5], 2]", expectedJson: "[2, 1, 4, 3, 5]", displayInput: "values = [1,2,3,4,5], k = 2", displayExpected: "[2, 1, 4, 3, 5]" },
      { id: "s2", argsJson: "[[1, 2, 3, 4, 5], 3]", expectedJson: "[3, 2, 1, 4, 5]", displayInput: "values = [1,2,3,4,5], k = 3", displayExpected: "[3, 2, 1, 4, 5]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 3]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[1, 2, 3, 4], 1]", expectedJson: "[1, 2, 3, 4]", displayInput: "k = 1 unchanged", displayExpected: "[1, 2, 3, 4]" },
      { id: "h3", argsJson: "[[1, 2, 3], 5]", expectedJson: "[1, 2, 3]", displayInput: "k > length unchanged", displayExpected: "[1, 2, 3]" },
      { id: "h4", argsJson: "[[1, 2, 3, 4, 5, 6], 3]", expectedJson: "[3, 2, 1, 6, 5, 4]", displayInput: "exact multiple of k", displayExpected: "[3, 2, 1, 6, 5, 4]" },
      { id: "h5", argsJson: "[[1, 2, 3, 4], 4]", expectedJson: "[4, 3, 2, 1]", displayInput: "k == length reverses all", displayExpected: "[4, 3, 2, 1]" },
      { id: "h6", argsJson: "[[-5, -2, 0, 2, 5, 8, 9], 2]", expectedJson: "[-2, -5, 2, 0, 8, 5, 9]", displayInput: "negatives with remainder 1", displayExpected: "[-2,-5,2,0,8,5,9]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 10 }, (_, i) => i + 1), 4]), expectedJson: "[4, 3, 2, 1, 8, 7, 6, 5, 9, 10]", displayInput: "len = 10, k = 4", displayExpected: "[4,3,2,1,8,7,6,5,9,10]" },
    ],
  },
  {
    id: 97,
    slug: "merge-k-sorted-lists",
    difficulty: "hard",
    category: "linkedList",
    functionName: "merge_k_sorted",
    title: {
      uz: "K ta saralangan ro'yxatni birlashtirish",
      ru: "Слияние K отсортированных списков",
      en: "Merge K Sorted Linked Lists",
    },
    statement: {
      uz: "Har biri o'sish tartibida saralangan `k` ta bog'langan ro'yxat (`lists`) berilgan. Ularni min-uyum (`heapq`) yoki bo'lib-birlash (divide & conquer) usuli bilan bitta saralangan ro'yxatga `O(N log k)` vaqtda birlashtiring (`N` — barcha tugunlar soni).",
      ru: "Даны `k` отсортированных по возрастанию связных списков `lists`. Объедините их в один отсортированный список за `O(N log k)` с помощью мин-кучи (`heapq`) или метода «разделяй и властвуй» (`N` — общее число узлов).",
      en: "Given `k` ascending sorted linked lists `lists`, merge all of them into a single sorted list in `O(N log k)` time using a min-heap (`heapq`) or divide-and-conquer pairwise merging (`N` = total nodes).",
    },
    constraints: {
      uz: "0 <= len(lists) <= 500, 0 <= N <= 10^4, -10^9 <= val <= 10^9",
      ru: "0 <= len(lists) <= 500, 0 <= N <= 10^4, -10^9 <= val <= 10^9",
      en: "0 <= len(lists) <= 500, 0 <= N <= 10^4, -10^9 <= val <= 10^9",
    },
    starterCode: `import heapq

def merge_k_sorted(lists):
    # Push (head_val, list_idx, node_idx) into a min-heap
    pass
`,
    editorialMeta: {
      patternTag: "k-way-merge-heap-dnc",
      inspiredConcepts: ["leetcode:merge-k-sorted-lists", "algomaster:k-way-merge"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 4, 5], [1, 3, 4], [2, 6]]]", expectedJson: "[1, 1, 2, 3, 4, 4, 5, 6]", displayInput: "lists = [[1,4,5],[1,3,4],[2,6]]", displayExpected: "[1,1,2,3,4,4,5,6]" },
      { id: "s2", argsJson: "[[[], []]]", expectedJson: "[]", displayInput: "lists = [[], []]", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "no lists", displayExpected: "[]" },
      { id: "h2", argsJson: "[[[-5, 0, 5]]]", expectedJson: "[-5, 0, 5]", displayInput: "single list with negative", displayExpected: "[-5, 0, 5]" },
      { id: "h3", argsJson: "[[[], [3], [], [-2, 4], []]]", expectedJson: "[-2, 3, 4]", displayInput: "sparse empty lists mixed in", displayExpected: "[-2, 3, 4]" },
      { id: "h4", argsJson: "[[[2, 2], [2, 2, 2], [2]]]", expectedJson: "[2, 2, 2, 2, 2, 2]", displayInput: "all duplicate values", displayExpected: "[2,2,2,2,2,2]" },
      { id: "h5", argsJson: "[[[10, 20], [-10, -5], [0, 5]]]", expectedJson: "[-10, -5, 0, 5, 10, 20]", displayInput: "disjoint negative/zero/positive", displayExpected: "[-10,-5,0,5,10,20]" },
      { id: "h6", argsJson: "[[[1], [5], [2], [4], [3]]]", expectedJson: "[1, 2, 3, 4, 5]", displayInput: "five single-node lists", displayExpected: "[1, 2, 3, 4, 5]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 10 }, (_, k) => Array.from({ length: 50 }, (_, i) => i * 10 + k))]), expectedJson: JSON.stringify(Array.from({ length: 500 }, (_, i) => i)), displayInput: "10 interleaved lists of 50 nodes", displayExpected: "[0..499]" },
    ],
  },
];
