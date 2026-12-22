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
  {
    id: 27,
    slug: "run-length-badge-encode",
    difficulty: "easy",
    category: "strings",
    functionName: "encode_runs",
    title: {
      uz: "Ketma-ket belgilarni siqish",
      ru: "Сжатие серий символов (RLE)",
      en: "Run-Length Badge Encode",
    },
    statement: {
      uz: "Lotin harflaridan iborat `s` satri berilgan. Har bir ketma-ket bir xil belgilar guruhini `<belgi><soni>` ko'rinishida yozib, yangi satr qaytaring. Katta va kichik harflar farqlanadi (`'A' != 'a'`).",
      ru: "Дана строка `s` из латинских букв. Замените каждую группу подряд идущих одинаковых символов на `<символ><количество>`. Регистр букв учитывается (`'A' != 'a'`).",
      en: "Given a string `s` of ASCII letters, encode each consecutive run of identical characters as `<char><count>`. Matching is case-sensitive (`'A' != 'a'`).",
    },
    constraints: {
      uz: "0 <= len(s) <= 10^4",
      ru: "0 <= len(s) <= 10^4",
      en: "0 <= len(s) <= 10^4",
    },
    starterCode: `def encode_runs(s):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "run-length-encoding",
      inspiredConcepts: ["robocontest:string-compression", "codeforces:grouping-800"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: '["AAABBC"]',
        expectedJson: '"A3B2C1"',
        displayInput: 's = "AAABBC"',
        displayExpected: '"A3B2C1"',
      },
      {
        id: "s2",
        argsJson: '["ABA"]',
        expectedJson: '"A1B1A1"',
        displayInput: 's = "ABA"',
        displayExpected: '"A1B1A1"',
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '[""]', expectedJson: '""', displayInput: 's = ""', displayExpected: '""' },
      { id: "h2", argsJson: '["X"]', expectedJson: '"X1"', displayInput: 's = "X"', displayExpected: '"X1"' },
      { id: "h3", argsJson: '["AaA"]', expectedJson: '"A1a1A1"', displayInput: 's = "AaA"', displayExpected: '"A1a1A1"' },
      { id: "h4", argsJson: '["wwwwaaadexxxxxx"]', expectedJson: '"w4a3d1e1x6"', displayInput: 's = "wwwwaaadexxxxxx"', displayExpected: '"w4a3d1e1x6"' },
      { id: "h5", argsJson: '["zzzzzzzzzzzz"]', expectedJson: '"z12"', displayInput: 's = "z" * 12', displayExpected: '"z12"' },
      { id: "h6", argsJson: '["ab"]', expectedJson: '"a1b1"', displayInput: 's = "ab"', displayExpected: '"a1b1"' },
      {
        id: "h7",
        argsJson: JSON.stringify(["a".repeat(1500) + "b".repeat(500)]),
        expectedJson: '"a1500b500"',
        displayInput: 's = "a"*1500 + "b"*500',
        displayExpected: '"a1500b500"',
      },
    ],
  },
  {
    id: 28,
    slug: "check-rotation-password",
    difficulty: "easy",
    category: "strings",
    functionName: "is_rotation",
    title: {
      uz: "Siklik siljish tekshiruvi",
      ru: "Проверка циклического сдвига строк",
      en: "Check Rotation Token",
    },
    statement: {
      uz: "Ikkita `a` va `b` satri berilgan. Agar `a` satrini bir necha marta (jumladan `0` marta) siklik aylantirish orqali `b` satrini hosil qilish mumkin bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Даны две строки `a` и `b`. Верните `True`, если строку `b` можно получить из `a` циклическим сдвигом (в том числе на `0` позиций), иначе `False`.",
      en: "Given two strings `a` and `b`, return `True` if `b` can be obtained by cyclically rotating `a` (including by `0` positions); otherwise return `False`.",
    },
    constraints: {
      uz: "0 <= len(a), len(b) <= 10^4",
      ru: "0 <= len(a), len(b) <= 10^4",
      en: "0 <= len(a), len(b) <= 10^4",
    },
    starterCode: `def is_rotation(a, b):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "doubled-string-check",
      inspiredConcepts: ["algomaster:string-rotation", "leetcode:rotate-string"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: '["algouz", "ouzalg"]',
        expectedJson: "true",
        displayInput: 'a = "algouz", b = "ouzalg"',
        displayExpected: "True",
      },
      {
        id: "s2",
        argsJson: '["abcd", "acbd"]',
        expectedJson: "false",
        displayInput: 'a = "abcd", b = "acbd"',
        displayExpected: "False",
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", ""]', expectedJson: "true", displayInput: 'a = "", b = ""', displayExpected: "True" },
      { id: "h2", argsJson: '["a", ""]', expectedJson: "false", displayInput: 'a = "a", b = ""', displayExpected: "False" },
      { id: "h3", argsJson: '["ab", "aba"]', expectedJson: "false", displayInput: 'a = "ab", b = "aba"', displayExpected: "False" },
      { id: "h4", argsJson: '["same", "same"]', expectedJson: "true", displayInput: 'a = "same", b = "same"', displayExpected: "True" },
      { id: "h5", argsJson: '["z", "z"]', expectedJson: "true", displayInput: 'a = "z", b = "z"', displayExpected: "True" },
      { id: "h6", argsJson: '["aaab", "abaa"]', expectedJson: "true", displayInput: 'a = "aaab", b = "abaa"', displayExpected: "True" },
      { id: "h7", argsJson: '["aabb", "abab"]', expectedJson: "false", displayInput: 'a = "aabb", b = "abab"', displayExpected: "False" },
    ],
  },
  {
    id: 29,
    slug: "longest-shared-prefix",
    difficulty: "easy",
    category: "strings",
    functionName: "longest_shared_prefix",
    title: {
      uz: "Eng uzun umumiy prefiks",
      ru: "Самый длинный общий префикс",
      en: "Longest Shared Prefix",
    },
    statement: {
      uz: "Avtobus bekatlari yoki marshrut nomlaridan iborat `routes` satrlar ro'yxati berilgan. Ro'yxatdagi barcha satrlar uchun umumiy bo'lgan eng uzun boshlang'ich qism satrni (prefiksni) qaytaring. Umumiy prefiks bo'lmasa `\"\"` qaytaring.",
      ru: "Дан список строк `routes` с названиями маршрутов или остановок. Верните самый длинный общий префикс всех строк списка, либо `\"\"`, если общего префикса нет.",
      en: "Given a list of route names `routes`, return the longest common prefix shared by every string in the list, or `\"\"` if none exists.",
    },
    constraints: {
      uz: "0 <= len(routes) <= 10^3, 0 <= len(routes[i]) <= 500",
      ru: "0 <= len(routes) <= 10^3, 0 <= len(routes[i]) <= 500",
      en: "0 <= len(routes) <= 10^3, 0 <= len(routes[i]) <= 500",
    },
    starterCode: `def longest_shared_prefix(routes):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "vertical-prefix-scan",
      inspiredConcepts: ["leetcode:longest-common-prefix", "algomaster:string-scan"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: '[["toshkent", "toshbuloq", "toshsoy"]]',
        expectedJson: '"tosh"',
        displayInput: 'routes = ["toshkent", "toshbuloq", "toshsoy"]',
        displayExpected: '"tosh"',
      },
      {
        id: "s2",
        argsJson: '[["bus", "metro", "tram"]]',
        expectedJson: '""',
        displayInput: 'routes = ["bus", "metro", "tram"]',
        displayExpected: '""',
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: '""', displayInput: "routes = []", displayExpected: '""' },
      { id: "h2", argsJson: '[["solo"]]', expectedJson: '"solo"', displayInput: 'routes = ["solo"]', displayExpected: '"solo"' },
      { id: "h3", argsJson: '[["prefix", "pre", "present"]]', expectedJson: '"pre"', displayInput: 'routes = ["prefix", "pre", "present"]', displayExpected: '"pre"' },
      { id: "h4", argsJson: '[["algo", "", "algouz"]]', expectedJson: '""', displayInput: 'routes = ["algo", "", "algouz"]', displayExpected: '""' },
      { id: "h5", argsJson: '[["sam", "sam", "sam"]]', expectedJson: '"sam"', displayInput: 'routes = ["sam", "sam", "sam"]', displayExpected: '"sam"' },
      { id: "h6", argsJson: '[["Case", "case"]]', expectedJson: '""', displayInput: 'routes = ["Case", "case"]', displayExpected: '""' },
      { id: "h7", argsJson: '[["abcde", "abcdf", "abc"]]', expectedJson: '"abc"', displayInput: 'routes = ["abcde", "abcdf", "abc"]', displayExpected: '"abc"' },
    ],
  },
  {
    id: 30,
    slug: "decode-nested-repeat",
    difficulty: "medium",
    category: "strings",
    functionName: "decode_schedule",
    title: {
      uz: "Ichma-ich takrorlanishni ochish",
      ru: "Распаковка вложенных повторов",
      en: "Decode Nested Schedule",
    },
    statement: {
      uz: "`k[matn]` ko'rinishidagi siqilgan `encoded` satri berilgan. Har bir `k[matn]` bo'lagini `k` marta takrorlab, to'liq ochilgan satrni qaytaring. Qavslar ichma-ich joylashgan va `k` ko'p xonali musbat butun son bo'lishi mumkin.",
      ru: "Дана закодированная строка `encoded`, где фрагмент `k[текст]` означает повторение `текст` ровно `k` раз. Конструкции могут быть вложенными, а `k` — многозначным положительным числом. Верните распакованную строку.",
      en: "Given an encoded string `encoded` where `k[pattern]` means `pattern` repeated `k` times (with arbitrary nesting and multi-digit positive integers `k`), return the fully decoded string.",
    },
    constraints: {
      uz: "0 <= len(encoded) <= 500, chiqish uzunligi <= 2 * 10^4",
      ru: "0 <= len(encoded) <= 500, длина вывода <= 2 * 10^4",
      en: "0 <= len(encoded) <= 500, output length <= 2 * 10^4",
    },
    starterCode: `def decode_schedule(encoded):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "nested-parser-stack",
      inspiredConcepts: ["algomaster:string-decoding", "leetcode:decode-string"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: '["3[uz2[a]]"]',
        expectedJson: '"uzaauzaauzaa"',
        displayInput: 'encoded = "3[uz2[a]]"',
        displayExpected: '"uzaauzaauzaa"',
      },
      {
        id: "s2",
        argsJson: '["x2[b]3[c]y"]',
        expectedJson: '"xbbcccy"',
        displayInput: 'encoded = "x2[b]3[c]y"',
        displayExpected: '"xbbcccy"',
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '[""]', expectedJson: '""', displayInput: 'encoded = ""', displayExpected: '""' },
      { id: "h2", argsJson: '["plain"]', expectedJson: '"plain"', displayInput: 'encoded = "plain"', displayExpected: '"plain"' },
      { id: "h3", argsJson: '["12[x]"]', expectedJson: '"xxxxxxxxxxxx"', displayInput: 'encoded = "12[x]"', displayExpected: '"xxxxxxxxxxxx"' },
      { id: "h4", argsJson: '["2[a2[b3[c]]]"]', expectedJson: '"abcccbcccabcccbccc"', displayInput: 'encoded = "2[a2[b3[c]]]"', displayExpected: '"abcccbcccabcccbccc"' },
      { id: "h5", argsJson: '["1[ab]2[cd]"]', expectedJson: '"abcdcd"', displayInput: 'encoded = "1[ab]2[cd]"', displayExpected: '"abcdcd"' },
      { id: "h6", argsJson: '["3[a]2[b1[c]]d"]', expectedJson: '"aaabcbcd"', displayInput: 'encoded = "3[a]2[b1[c]]d"', displayExpected: '"aaabcbcd"' },
      { id: "h7", argsJson: '["10[hi]"]', expectedJson: '"hihihihihihihihihihi"', displayInput: 'encoded = "10[hi]"', displayExpected: '"hihihihihihihihihihi"' },
    ],
  },
  {
    id: 31,
    slug: "format-message-lines",
    difficulty: "medium",
    category: "strings",
    functionName: "wrap_message_lines",
    title: {
      uz: "Matnni qator kengligiga moslash",
      ru: "Перенос слов по ширине строки",
      en: "Format Message Lines",
    },
    statement: {
      uz: "`text` satri va maksimal qator kengligi `width` (`>= 1`) berilgan. Ortiqcha bo'shliqlarni olib tashlab, so'zlarni ochko'z (greedy) tartibda qatorlarga joylashtiring: har bir qatorga sig'adigan barcha so'zlarni bitta bo'shliq bilan qo'shing (uzunligi `<= width`). Agar bitta so'zning o'zi `width` dan uzun bo'lsa, u alohida qatorga joylashtiriladi. Bo'sh yoki faqat bo'shliqlardan iborat matn uchun `[]` qaytaring.",
      ru: "Дана строка `text` и максимальная ширина строки `width` (`>= 1`). Удалите лишние пробелы и распределите слова по строкам жадно: добавляйте очередное слово через один пробел, пока длина строки не превышает `width`. Если отдельное слово длиннее `width`, поместите его на отдельную строку. Для пустой строки верните `[]`.",
      en: "Given `text` and maximum line width `width` (`>= 1`), ignore extra whitespace and greedily pack words onto lines separated by single spaces so each line has length `<= width`. If a single word exceeds `width`, place it alone on its own line. Return `[]` if `text` contains no words.",
    },
    constraints: {
      uz: "0 <= len(text) <= 5000, 1 <= width <= 200",
      ru: "0 <= len(text) <= 5000, 1 <= width <= 200",
      en: "0 <= len(text) <= 5000, 1 <= width <= 200",
    },
    starterCode: `def wrap_message_lines(text, width):
    # Write your solution here
    pass
`,
    editorialMeta: {
      patternTag: "greedy-line-wrap",
      inspiredConcepts: ["kattis:word-wrap", "codeforces:string-formatting"],
      authorVerifiedAt: "2026-12-22",
    },
    sampleCases: [
      {
        id: "s1",
        argsJson: '["AlgoUZ helps learners master Python", 12]',
        expectedJson: '["AlgoUZ helps", "learners", "master", "Python"]',
        displayInput: 'text = "AlgoUZ helps learners master Python", width = 12',
        displayExpected: '["AlgoUZ helps", "learners", "master", "Python"]',
      },
      {
        id: "s2",
        argsJson: '["hi superlongword ok", 5]',
        expectedJson: '["hi", "superlongword", "ok"]',
        displayInput: 'text = "hi superlongword ok", width = 5',
        displayExpected: '["hi", "superlongword", "ok"]',
      },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["", 10]', expectedJson: "[]", displayInput: 'text = "", width = 10', displayExpected: "[]" },
      { id: "h2", argsJson: '["   ", 5]', expectedJson: "[]", displayInput: 'text = "   ", width = 5', displayExpected: "[]" },
      { id: "h3", argsJson: '["one two", 7]', expectedJson: '["one two"]', displayInput: 'text = "one two", width = 7', displayExpected: '["one two"]' },
      { id: "h4", argsJson: '["one two", 6]', expectedJson: '["one", "two"]', displayInput: 'text = "one two", width = 6', displayExpected: '["one", "two"]' },
      { id: "h5", argsJson: '["  a   b   c  d ", 3]', expectedJson: '["a b", "c d"]', displayInput: 'text = "  a   b   c  d ", width = 3', displayExpected: '["a b", "c d"]' },
      { id: "h6", argsJson: '["exact", 5]', expectedJson: '["exact"]', displayInput: 'text = "exact", width = 5', displayExpected: '["exact"]' },
      { id: "h7", argsJson: '["a b c", 1]', expectedJson: '["a", "b", "c"]', displayInput: 'text = "a b c", width = 1', displayExpected: '["a", "b", "c"]' },
    ],
  },
];
