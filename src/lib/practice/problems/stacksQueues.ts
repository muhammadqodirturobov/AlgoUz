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
  {
    id: 80,
    slug: "remove-adjacent-dupes",
    difficulty: "easy",
    category: "stack",
    functionName: "collapse_adjacent_pairs",
    title: {
      uz: "Yonma-yon bir xil harflarni o'chirish",
      ru: "Удаление соседних одинаковых символов",
      en: "Collapse Adjacent Duplicate Pairs",
    },
    statement: {
      uz: "`s` satri berilgan. Yonma-yon turgan bir xil belgilar juftliklarini ular qolmaguncha qayta-qayta o'chirib tashlang va yakuniy satrni `O(n)` vaqtda qaytaring.",
      ru: "Дана строка `s`. Повторяйте удаление пар соседних одинаковых символов, пока такие пары остаются, и верните итоговую строку за `O(n)`.",
      en: "Given string `s`, repeatedly remove pairs of equal adjacent characters until none remain, returning the final string in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def collapse_adjacent_pairs(s):
    # Push onto a stack or pop when matching top
    pass
`,
    editorialMeta: {
      patternTag: "stack-adjacent-cancel",
      inspiredConcepts: ["leetcode:remove-all-adjacent-duplicates", "algomaster:stack-string"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: '["abbaca"]', expectedJson: '"ca"', displayInput: 's = "abbaca"', displayExpected: '"ca"' },
      { id: "s2", argsJson: '["azxxzy"]', expectedJson: '"ay"', displayInput: 's = "azxxzy"', displayExpected: '"ay"' },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '[""]', expectedJson: '""', displayInput: "empty string", displayExpected: '""' },
      { id: "h2", argsJson: '["a"]', expectedJson: '"a"', displayInput: "single char", displayExpected: '"a"' },
      { id: "h3", argsJson: '["aabbcc"]', expectedJson: '""', displayInput: "all pairs cancel", displayExpected: '""' },
      { id: "h4", argsJson: '["aaa"]', expectedJson: '"a"', displayInput: "odd run leaves one", displayExpected: '"a"' },
      { id: "h5", argsJson: '["abcba"]', expectedJson: '"abcba"', displayInput: "no adjacent equals", displayExpected: '"abcba"' },
      { id: "h6", argsJson: '["abccba"]', expectedJson: '""', displayInput: "nested chain collapse", displayExpected: '""' },
      { id: "h7", argsJson: '["aAa"]', expectedJson: '"aAa"', displayInput: "case sensitive", displayExpected: '"aAa"' },
    ],
  },
  {
    id: 81,
    slug: "min-stack-queries",
    difficulty: "easy",
    category: "stack",
    functionName: "run_min_stack",
    title: {
      uz: "Minimumli stek so'rovlari",
      ru: "Запросы к стеку с минимумом",
      en: "Min Stack Query Runner",
    },
    statement: {
      uz: "Amallar ro'yxati `ops` berilgan: `[\"push\", x]`, `[\"pop\"]`, `[\"top\"]`, `[\"getMin\"]`. Har bir `\"top\"` va `\"getMin\"` amalining natijasini ro'yxatda qaytaring (stek bo'sh bo'lsa bunday amallar e'tiborsiz qoldiriladi). Har bir amal `O(1)` vaqtda ishlashi kerak.",
      ru: "Дан список операций `ops`: `[\"push\", x]`, `[\"pop\"]`, `[\"top\"]`, `[\"getMin\"]`. Верните список результатов всех операций `\"top\"` и `\"getMin\"` (на пустом стеке они игнорируются). Каждая операция должна работать за `O(1)`.",
      en: "Given operations `ops` containing `[\"push\", x]`, `[\"pop\"]`, `[\"top\"]`, and `[\"getMin\"]`, return the list of outputs for every `\"top\"` and `\"getMin\"` (ignore `pop`, `top`, `getMin` when empty). Each operation must run in `O(1)` time.",
    },
    constraints: {
      uz: "0 <= len(ops) <= 10^4, -10^9 <= x <= 10^9",
      ru: "0 <= len(ops) <= 10^4, -10^9 <= x <= 10^9",
      en: "0 <= len(ops) <= 10^4, -10^9 <= x <= 10^9",
    },
    starterCode: `def run_min_stack(ops):
    # Track current minimum alongside each pushed value
    pass
`,
    editorialMeta: {
      patternTag: "auxiliary-min-stack",
      inspiredConcepts: ["leetcode:min-stack", "algomaster:stack-design"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: '[[["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]]]', expectedJson: "[-3, 0, -2]", displayInput: "push -2,0,-3, getMin, pop, top, getMin", displayExpected: "[-3, 0, -2]" },
      { id: "s2", argsJson: '[[["push", 5], ["push", 5], ["pop"], ["getMin"]]]', expectedJson: "[5]", displayInput: "duplicate min values", displayExpected: "[5]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "no operations", displayExpected: "[]" },
      { id: "h2", argsJson: '[[["pop"], ["top"], ["getMin"]]]', expectedJson: "[]", displayInput: "queries on empty stack ignored", displayExpected: "[]" },
      { id: "h3", argsJson: '[[["push", 10], ["top"], ["getMin"], ["pop"], ["getMin"]]]', expectedJson: "[10, 10]", displayInput: "push then empty", displayExpected: "[10, 10]" },
      { id: "h4", argsJson: '[[["push", 4], ["push", 2], ["push", 3], ["push", 1], ["getMin"], ["pop"], ["getMin"], ["pop"], ["getMin"]]]', expectedJson: "[1, 2, 2]", displayInput: "min rolls back after pops", displayExpected: "[1, 2, 2]" },
      { id: "h5", argsJson: '[[["push", 2], ["push", 1], ["push", 1], ["pop"], ["getMin"], ["pop"], ["getMin"]]]', expectedJson: "[1, 2]", displayInput: "popping one duplicate keeps min", displayExpected: "[1, 2]" },
      { id: "h6", argsJson: '[[["push", 7], ["pop"], ["push", -5], ["getMin"], ["top"]]]', expectedJson: "[-5, -5]", displayInput: "refill after clearing", displayExpected: "[-5, -5]" },
      { id: "h7", argsJson: '[[["push", 9], ["push", 8], ["push", 7], ["top"], ["getMin"], ["pop"], ["top"], ["getMin"]]]', expectedJson: "[7, 7, 8, 8]", displayInput: "strictly decreasing pushes", displayExpected: "[7, 7, 8, 8]" },
    ],
  },
  {
    id: 82,
    slug: "eval-postfix-rpn",
    difficulty: "easy",
    category: "stack",
    functionName: "evaluate_rpn",
    title: {
      uz: "Postfiks (RPN) ifodani hisoblash",
      ru: "Вычисление постфиксного выражения (RPN)",
      en: "Evaluate Postfix (RPN) Expression",
    },
    statement: {
      uz: "Teskari polyak yozuvidagi (RPN) `tokens` ro'yxati berilgan. Operatorlar: `+`, `-`, `*`, `/` (bo'lish nol tomonga yaxlitlanadi: `int(a / b)`). Ifodaning yakuniy butun qiymatini qaytaring.",
      ru: "Дан список токенов выражения в обратной польской записи (RPN) с операторами `+`, `-`, `*`, `/` (деление округляется к нулю: `int(a / b)`). Верните итоговое целое значение.",
      en: "Given a Reverse Polish Notation token list `tokens` using `+`, `-`, `*`, and `/` (division truncates toward zero via `int(a / b)`), return the evaluated integer value.",
    },
    constraints: {
      uz: "1 <= len(tokens) <= 10^4 (to'g'ri RPN, nolga bo'lish yo'q)",
      ru: "1 <= len(tokens) <= 10^4 (корректная RPN, без деления на 0)",
      en: "1 <= len(tokens) <= 10^4 (valid RPN, no division by zero)",
    },
    starterCode: `def evaluate_rpn(tokens):
    # Push operands; pop b then a on operator
    pass
`,
    editorialMeta: {
      patternTag: "stack-rpn-eval",
      inspiredConcepts: ["leetcode:evaluate-rpn", "algomaster:stack-expression"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: '[["2", "1", "+", "3", "*"]]', expectedJson: "9", displayInput: 'tokens = ["2","1","+","3","*"]', displayExpected: "9" },
      { id: "s2", argsJson: '[["4", "13", "5", "/", "+"]]', expectedJson: "6", displayInput: 'tokens = ["4","13","5","/","+"]', displayExpected: "6" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '[["42"]]', expectedJson: "42", displayInput: "single number", displayExpected: "42" },
      { id: "h2", argsJson: '[["-7", "3", "/"]]', expectedJson: "-2", displayInput: "negative division truncates to zero", displayExpected: "-2" },
      { id: "h3", argsJson: '[["10", "6", "-"]]', expectedJson: "4", displayInput: "operand order matters in -", displayExpected: "4" },
      { id: "h4", argsJson: '[["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]]', expectedJson: "22", displayInput: "complex multi-op expression", displayExpected: "22" },
      { id: "h5", argsJson: '[["-3", "-4", "*"]]', expectedJson: "12", displayInput: "negative times negative", displayExpected: "12" },
      { id: "h6", argsJson: '[["0", "5", "/"]]', expectedJson: "0", displayInput: "zero divided by 5", displayExpected: "0" },
      { id: "h7", argsJson: '[["18", "3", "/", "2", "-", "4", "*"]]', expectedJson: "16", displayInput: "chained div, sub, mul", displayExpected: "16" },
    ],
  },
  {
    id: 83,
    slug: "recent-pings-counter",
    difficulty: "easy",
    category: "stack",
    functionName: "count_recent_events",
    title: {
      uz: "Oxirgi oynadagi so'rovlar soni",
      ru: "Счётчик недавних событий в окне",
      en: "Recent Events Window Counter",
    },
    statement: {
      uz: "Kamaymaydigan vaqt belgilari ro'yxati `timestamps` va `window >= 0` berilgan. Har bir `t` hodisasi uchun `[t - window, t]` oralig'idagi (chegaralari ham kiradi) hodisalar sonini `collections.deque` yordamida `O(n)` vaqtda qaytaring.",
      ru: "Дан неубывающий список меток времени `timestamps` и окно `window >= 0`. Для каждого события `t` верните число событий в отрезке `[t - window, t]` (включительно), используя очередь `collections.deque` за `O(n)`.",
      en: "Given non-decreasing event `timestamps` and `window >= 0`, return for each event `t` the count of events in the inclusive range `[t - window, t]` using a FIFO `deque` in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(timestamps) <= 10^4, 0 <= window <= 10^9",
      ru: "0 <= len(timestamps) <= 10^4, 0 <= window <= 10^9",
      en: "0 <= len(timestamps) <= 10^4, 0 <= window <= 10^9",
    },
    starterCode: `from collections import deque

def count_recent_events(timestamps, window):
    # Maintain a FIFO queue of timestamps inside [t - window, t]
    pass
`,
    editorialMeta: {
      patternTag: "fifo-queue-time-window",
      inspiredConcepts: ["leetcode:number-of-recent-calls", "algomaster:queue-sliding-window"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 100, 3001, 3002], 3000]", expectedJson: "[1, 2, 3, 3]", displayInput: "timestamps = [1,100,3001,3002], window = 3000", displayExpected: "[1, 2, 3, 3]" },
      { id: "s2", argsJson: "[[10, 20, 30], 5]", expectedJson: "[1, 1, 1]", displayInput: "timestamps = [10,20,30], window = 5", displayExpected: "[1, 1, 1]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 1000]", expectedJson: "[]", displayInput: "empty timestamps", displayExpected: "[]" },
      { id: "h2", argsJson: "[[50], 10]", expectedJson: "[1]", displayInput: "single event", displayExpected: "[1]" },
      { id: "h3", argsJson: "[[10, 10, 10, 15], 0]", expectedJson: "[1, 2, 3, 1]", displayInput: "window = 0 with equal timestamps", displayExpected: "[1, 2, 3, 1]" },
      { id: "h4", argsJson: "[[0, 100, 200], 100]", expectedJson: "[1, 2, 2]", displayInput: "exact boundary t - window included", displayExpected: "[1, 2, 2]" },
      { id: "h5", argsJson: "[[5, 6, 7, 8], 100]", expectedJson: "[1, 2, 3, 4]", displayInput: "all events stay in window", displayExpected: "[1, 2, 3, 4]" },
      { id: "h6", argsJson: "[[1, 2, 3, 1000, 1001], 5]", expectedJson: "[1, 2, 3, 1, 2]", displayInput: "burst separated by big gap", displayExpected: "[1, 2, 3, 1, 2]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => i), 9]), expectedJson: JSON.stringify(Array.from({ length: 1000 }, (_, i) => Math.min(i + 1, 10))), displayInput: "1000 ticks, window = 9", displayExpected: "[1..10, 10, ...]" },
    ],
  },
  {
    id: 84,
    slug: "warmer-day-wait",
    difficulty: "medium",
    category: "stack",
    functionName: "days_until_warmer",
    title: {
      uz: "Issiqroq kungacha kutish vaqti",
      ru: "Сколько дней ждать потепления",
      en: "Days Until a Warmer Reading",
    },
    statement: {
      uz: "Kunlik haroratlar ro'yxati `temps` berilgan. Har bir kun `i` uchun qat'iy issiqroq harorat kelishigacha necha kun kutish kerakligini `O(n)` vaqtda qaytaring (bunday kun bo'lmasa `0`).",
      ru: "Дан список дневных температур `temps`. Для каждого дня `i` определите за `O(n)`, сколько дней нужно ждать до строго более тёплого дня (`0`, если такого нет).",
      en: "Given daily temperatures `temps`, return for each day `i` how many days you must wait for a strictly warmer temperature in `O(n)` time (`0` if none follows).",
    },
    constraints: {
      uz: "0 <= len(temps) <= 10^4, -100 <= temps[i] <= 100",
      ru: "0 <= len(temps) <= 10^4, -100 <= temps[i] <= 100",
      en: "0 <= len(temps) <= 10^4, -100 <= temps[i] <= 100",
    },
    starterCode: `def days_until_warmer(temps):
    # Monotonic decreasing stack of indices
    pass
`,
    editorialMeta: {
      patternTag: "monotonic-decreasing-stack",
      inspiredConcepts: ["leetcode:daily-temperatures", "algomaster:monotonic-stack"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[23, 24, 25, 21, 19, 22, 26, 23]]", expectedJson: "[1, 1, 4, 2, 1, 1, 0, 0]", displayInput: "temps = [23,24,25,21,19,22,26,23]", displayExpected: "[1, 1, 4, 2, 1, 1, 0, 0]" },
      { id: "s2", argsJson: "[[10, 10, 10]]", expectedJson: "[0, 0, 0]", displayInput: "temps = [10,10,10]", displayExpected: "[0, 0, 0]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[15]]", expectedJson: "[0]", displayInput: "single day", displayExpected: "[0]" },
      { id: "h3", argsJson: "[[30, 25, 20, 15]]", expectedJson: "[0, 0, 0, 0]", displayInput: "strictly decreasing", displayExpected: "[0, 0, 0, 0]" },
      { id: "h4", argsJson: "[[10, 12, 15, 20]]", expectedJson: "[1, 1, 1, 0]", displayInput: "strictly increasing", displayExpected: "[1, 1, 1, 0]" },
      { id: "h5", argsJson: "[[-10, -10, -5, -8, 0]]", expectedJson: "[2, 1, 2, 1, 0]", displayInput: "negatives with equal plateau", displayExpected: "[2, 1, 2, 1, 0]" },
      { id: "h6", argsJson: "[[50, 40, 40, 40, 51]]", expectedJson: "[4, 3, 2, 1, 0]", displayInput: "flat valley then spike", displayExpected: "[4, 3, 2, 1, 0]" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 500 }, (_, i) => 500 - i).concat([600])]), expectedJson: JSON.stringify(Array.from({ length: 500 }, (_, i) => 500 - i).concat([0])), displayInput: "500 falling days then spike", displayExpected: "[500,499,...,1,0]" },
    ],
  },
  {
    id: 85,
    slug: "asteroid-row-collisions",
    difficulty: "medium",
    category: "stack",
    functionName: "resolve_collisions",
    title: {
      uz: "Asteroidlar to'qnashuvini modellashtirish",
      ru: "Столкновение астероидов",
      en: "Asteroid Row Collisions",
    },
    statement: {
      uz: "Noldan farqli butun sonlar `masses` berilgan: musbat qiymat o'ngga, manfiy qiymat chapga bir xil tezlikda harakatlanadi. Qarshi yo'nalishda uchrashgan ikki asteroiddan kichik absolyut massalisi yo'qoladi; teng bo'lsa ikkalasi ham yo'qoladi. Omon qolganlarni `O(n)` vaqtda qaytaring.",
      ru: "Дан список ненулевых целых `masses`: положительные движутся вправо, отрицательные — влево с одинаковой скоростью. При встрече меньший по модулю взрывается; при равенстве — оба. Верните выжившие астероиды за `O(n)`.",
      en: "Given non-zero integers `masses` where positive values move right and negative values move left at equal speed, colliding pairs destroy the smaller absolute mass (or both on a tie). Return surviving masses in `O(n)` time.",
    },
    constraints: {
      uz: "0 <= len(masses) <= 10^4, masses[i] != 0",
      ru: "0 <= len(masses) <= 10^4, masses[i] != 0",
      en: "0 <= len(masses) <= 10^4, masses[i] != 0",
    },
    starterCode: `def resolve_collisions(masses):
    # Only stack[-1] > 0 and cur < 0 collide
    pass
`,
    editorialMeta: {
      patternTag: "stack-collision-simulation",
      inspiredConcepts: ["leetcode:asteroid-collision", "algomaster:stack-simulation"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[5, 10, -5]]", expectedJson: "[5, 10]", displayInput: "masses = [5,10,-5]", displayExpected: "[5, 10]" },
      { id: "s2", argsJson: "[[8, -8]]", expectedJson: "[]", displayInput: "masses = [8,-8]", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty list", displayExpected: "[]" },
      { id: "h2", argsJson: "[[-2, -1, 1, 2]]", expectedJson: "[-2, -1, 1, 2]", displayInput: "moving apart never collide", displayExpected: "[-2, -1, 1, 2]" },
      { id: "h3", argsJson: "[[10, 2, -5]]", expectedJson: "[10]", displayInput: "right chain partially stops", displayExpected: "[10]" },
      { id: "h4", argsJson: "[[1, 2, 3, -10]]", expectedJson: "[-10]", displayInput: "large left destroys all right", displayExpected: "[-10]" },
      { id: "h5", argsJson: "[[1, 2, -2, -1]]", expectedJson: "[]", displayInput: "symmetric chain annihilates", displayExpected: "[]" },
      { id: "h6", argsJson: "[[-5, 3, -3, 4]]", expectedJson: "[-5, 4]", displayInput: "mid pair cancels", displayExpected: "[-5, 4]" },
      { id: "h7", argsJson: "[[5, 5, -5]]", expectedJson: "[5]", displayInput: "only one right cancels equal left", displayExpected: "[5]" },
    ],
  },
  {
    id: 86,
    slug: "simplify-unix-route",
    difficulty: "medium",
    category: "stack",
    functionName: "normalize_unix_path",
    title: {
      uz: "Unix fayl yo'lini soddalashtirish",
      ru: "Упрощение Unix-пути",
      en: "Simplify Unix File Path",
    },
    statement: {
      uz: "Mutlaq Unix fayl yo'li `path` berilgan. Takroriy `/` belgilari, `.` (joriy papka), `..` (yuqori papka) va oxirgi `/` ni hisobga olib, kanonik yo'lni qaytaring. `...` kabi nomlar oddiy papka nomi hisoblanadi.",
      ru: "Дан абсолютный Unix-путь `path`. Учитывая повторяющиеся `/`, `.` (текущий каталог), `..` (родительский каталог) и конечный `/`, верните канонический путь. Имена вроде `...` считаются обычными каталогами.",
      en: "Given an absolute Unix-style `path`, return its canonical form resolving duplicate `/`, `.` (current directory), `..` (parent directory), and trailing `/`. Names such as `...` are ordinary directory names.",
    },
    constraints: {
      uz: "1 <= len(path) <= 10^4",
      ru: "1 <= len(path) <= 10^4",
      en: "1 <= len(path) <= 10^4",
    },
    starterCode: `def normalize_unix_path(path):
    # Split on '/' and process directory segments with a stack
    pass
`,
    editorialMeta: {
      patternTag: "stack-path-canonicalization",
      inspiredConcepts: ["leetcode:simplify-path", "algomaster:stack-string"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: '["/home//projects/./algo/../web/"]', expectedJson: '"/home/projects/web"', displayInput: 'path = "/home//projects/./algo/../web/"', displayExpected: '"/home/projects/web"' },
      { id: "s2", argsJson: '["/../../"]', expectedJson: '"/"', displayInput: 'path = "/../../"', displayExpected: '"/"' },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["/"]', expectedJson: '"/"', displayInput: "root path", displayExpected: '"/"' },
      { id: "h2", argsJson: '["////"]', expectedJson: '"/"', displayInput: "only slashes", displayExpected: '"/"' },
      { id: "h3", argsJson: '["/a/./b/../../c/"]', expectedJson: '"/c"', displayInput: "mixed dot navigation", displayExpected: '"/c"' },
      { id: "h4", argsJson: '["/a/b/.../c"]', expectedJson: '"/a/b/.../c"', displayInput: "triple dot is valid dir", displayExpected: '"/a/b/.../c"' },
      { id: "h5", argsJson: '["/..hidden/file.txt"]', expectedJson: '"/..hidden/file.txt"', displayInput: "name starting with ..", displayExpected: '"/..hidden/file.txt"' },
      { id: "h6", argsJson: '["/usr/local/bin/../../../etc"]', expectedJson: '"/etc"', displayInput: "pop back to root then enter", displayExpected: '"/etc"' },
      { id: "h7", argsJson: '["/a/b/c/.."]', expectedJson: '"/a/b"', displayInput: "ends with parent dir", displayExpected: '"/a/b"' },
    ],
  },
  {
    id: 87,
    slug: "largest-bar-rectangle",
    difficulty: "hard",
    category: "stack",
    functionName: "max_histogram_area",
    title: {
      uz: "Gistogrammadagi eng katta to'rtburchak",
      ru: "Наибольший прямоугольник в гистограмме",
      en: "Largest Rectangle in Histogram",
    },
    statement: {
      uz: "Har bir ustun eni `1` ga teng bo'lgan gistogramma balandliklari `heights` (manfiy bo'lmagan) berilgan. Ustunlar ichiga sig'adigan eng katta to'rtburchak yuzasini monoton stek yordamida `O(n)` vaqtda toping.",
      ru: "Даны неотрицательные высоты столбцов гистограммы `heights` (ширина каждого равна `1`). Найдите площадь наибольшего прямоугольника, вписанного в гистограмму, с помощью монотонного стека за `O(n)`.",
      en: "Given non-negative bar heights `heights` (each width `1`), return the area of the largest axis-aligned rectangle fitting inside the histogram in `O(n)` time using a monotonic stack.",
    },
    constraints: {
      uz: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^4",
      ru: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^4",
      en: "0 <= len(heights) <= 10^4, 0 <= heights[i] <= 10^4",
    },
    starterCode: `def max_histogram_area(heights):
    # Monotonic increasing stack of bar indices with trailing sentinel 0
    pass
`,
    editorialMeta: {
      patternTag: "monotonic-increasing-histogram",
      inspiredConcepts: ["leetcode:largest-rectangle-histogram", "cses:advertisement"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 1, 5, 6, 2, 3]]", expectedJson: "10", displayInput: "heights = [2,1,5,6,2,3]", displayExpected: "10" },
      { id: "s2", argsJson: "[[2, 4]]", expectedJson: "4", displayInput: "heights = [2,4]", displayExpected: "4" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[7]]", expectedJson: "7", displayInput: "single bar", displayExpected: "7" },
      { id: "h3", argsJson: "[[0, 0, 0]]", expectedJson: "0", displayInput: "all zero heights", displayExpected: "0" },
      { id: "h4", argsJson: "[[1, 2, 3, 4, 5]]", expectedJson: "9", displayInput: "strictly increasing", displayExpected: "9" },
      { id: "h5", argsJson: "[[5, 4, 3, 2, 1]]", expectedJson: "9", displayInput: "strictly decreasing", displayExpected: "9" },
      { id: "h6", argsJson: "[[4, 2, 0, 3, 2, 5]]", expectedJson: "6", displayInput: "zero bar splits skyline", displayExpected: "6" },
      { id: "h7", argsJson: JSON.stringify([Array(500).fill(10)]), expectedJson: "5000", displayInput: "500 uniform bars of height 10", displayExpected: "5000" },
    ],
  },
  {
    id: 88,
    slug: "calculate-infix-expr",
    difficulty: "hard",
    category: "stack",
    functionName: "evaluate_infix",
    title: {
      uz: "Qavsli arifmetik ifodani hisoblash",
      ru: "Вычисление арифметического выражения со скобками",
      en: "Evaluate Infix Arithmetic Expression",
    },
    statement: {
      uz: "Manfiy bo'lmagan butun sonlar, `+`, `-`, `*`, `/`, qavslar `(...)` va bo'sh joylardan iborat to'g'ri arifmetik `expr` satri berilgan. Amallar ustuvorligi (`*`, `/` avval) va nol tomonga yaxlitlanuvchi bo'lish (`int(a / b)`) qoidalari asosida yakuniy butun qiymatni qaytaring.",
      ru: "Дана корректная строка арифметического выражения `expr`, содержащая неотрицательные целые числа, `+`, `-`, `*`, `/`, скобки `(...)` и пробелы. Вычислите целое значение с учётом приоритета (`*`, `/` выше `+`, `-`) и деления с округлением к нулю (`int(a / b)`).",
      en: "Given a valid arithmetic expression `expr` with non-negative integers, `+`, `-`, `*`, `/`, parentheses `(...)`, and spaces, evaluate its integer value honoring operator precedence and truncation toward zero (`int(a / b)`).",
    },
    constraints: {
      uz: "1 <= len(expr) <= 10^4 (to'g'ri ifoda, unar minus va nolga bo'lish yo'q)",
      ru: "1 <= len(expr) <= 10^4 (корректное выражение, без унарного минуса и деления на 0)",
      en: "1 <= len(expr) <= 10^4 (valid infix, no unary minus, no division by zero)",
    },
    starterCode: `def evaluate_infix(expr):
    # Track pending sign/operator and push outer frame on '('
    pass
`,
    editorialMeta: {
      patternTag: "stack-infix-precedence",
      inspiredConcepts: ["leetcode:basic-calculator-iii", "algomaster:expression-stack"],
      authorVerifiedAt: "2026-12-23",
    },
    sampleCases: [
      { id: "s1", argsJson: '["2 * (5 + 5 * 2) / 3"]', expectedJson: "10", displayInput: 'expr = "2 * (5 + 5 * 2) / 3"', displayExpected: "10" },
      { id: "s2", argsJson: '["(2 + 6 * 3 + 5 - (3 * 14 / 7 + 2) * 5) + 3"]', expectedJson: "-12", displayInput: 'expr = "(2+6*3+5-(3*14/7+2)*5)+3"', displayExpected: "-12" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["42"]', expectedJson: "42", displayInput: "single multi-digit number", displayExpected: "42" },
      { id: "h2", argsJson: '["14 - 3 / 2"]', expectedJson: "13", displayInput: "precedence over subtraction", displayExpected: "13" },
      { id: "h3", argsJson: '["(1 - 8) / 3"]', expectedJson: "-2", displayInput: "negative division truncates to zero", displayExpected: "-2" },
      { id: "h4", argsJson: '["10 - (2 + 3) * (4 - 1)"]', expectedJson: "-5", displayInput: "parenthesized product after minus", displayExpected: "-5" },
      { id: "h5", argsJson: '["((100))"]', expectedJson: "100", displayInput: "redundant nested parentheses", displayExpected: "100" },
      { id: "h6", argsJson: '["100 / 5 / 4 * 3"]', expectedJson: "15", displayInput: "left-associative div and mul", displayExpected: "15" },
      { id: "h7", argsJson: '["1 + 2 * (3 + 4 * (5 - 2))"]', expectedJson: "31", displayInput: "deeply nested expression", displayExpected: "31" },
    ],
  },
];
