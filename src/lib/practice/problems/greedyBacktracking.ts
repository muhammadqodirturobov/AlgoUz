import type { PracticeProblem } from "../types";

export const GREEDY_BACKTRACKING_PROBLEMS: PracticeProblem[] = [
  {
    id: 136,
    slug: "assign-cookies-greedy",
    difficulty: "easy",
    category: "greedyBacktracking",
    functionName: "max_satisfied_children",
    title: {
      uz: "Pechenyelarni bolalarga taqsimlash (Greedy)",
      ru: "Раздача печенья детям (жадный алгоритм)",
      en: "Assign Cookies Greedily",
    },
    statement: {
      uz: "Har bir bolaning minimal ehtiyoji `greed[i]` va mavjud pechenyeler o'lchami `cookies[j]` berilgan. Har bir bola ko'pi bilan bitta pechenye oladi (`cookies[j] >= greed[i]`). Mamnun bo'ladigan maksimal bolalar sonini qaytaring.",
      ru: "Даны запросы детей `greed[i]` и размеры печений `cookies[j]`. Каждому ребёнку можно дать не более одного печенья (`cookies[j] >= greed[i]`). Верните максимальное число довольных детей.",
      en: "Given children's minimum greed factors `greed` and cookie sizes `cookies`, each child gets at most one cookie satisfying `cookie >= greed`. Return the maximum number of satisfied children.",
    },
    constraints: {
      uz: "0 <= len(greed), len(cookies) <= 10^4, 1 <= val <= 10^9",
      ru: "0 <= len(greed), len(cookies) <= 10^4, 1 <= val <= 10^9",
      en: "0 <= len(greed), len(cookies) <= 10^4, 1 <= val <= 10^9",
    },
    starterCode: `def max_satisfied_children(greed, cookies):
    # Sort both lists and match smallest sufficient cookie
    pass
`,
    editorialMeta: {
      patternTag: "greedy-two-pointer-match",
      inspiredConcepts: ["leetcode:assign-cookies", "algomaster:greedy"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3], [1, 1]]", expectedJson: "1", displayInput: "greed=[1,2,3], cookies=[1,1]", displayExpected: "1" },
      { id: "s2", argsJson: "[[1, 2], [1, 2, 3]]", expectedJson: "2", displayInput: "greed=[1,2], cookies=[1,2,3]", displayExpected: "2" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], [1, 2]]", expectedJson: "0", displayInput: "no children", displayExpected: "0" },
      { id: "h2", argsJson: "[[1, 2, 3], []]", expectedJson: "0", displayInput: "no cookies", displayExpected: "0" },
      { id: "h3", argsJson: "[[10, 9, 8, 7], [5, 6, 7, 8]]", expectedJson: "2", displayInput: "unsorted match 7 and 8", displayExpected: "2" },
      { id: "h4", argsJson: "[[5, 5, 5], [4, 4, 4, 4]]", expectedJson: "0", displayInput: "all cookies too small", displayExpected: "0" },
      { id: "h5", argsJson: "[[2, 4, 6], [10, 10, 10]]", expectedJson: "3", displayInput: "large cookies satisfy all", displayExpected: "3" },
      { id: "h6", argsJson: "[[1, 1, 1], [1, 2, 3]]", expectedJson: "3", displayInput: "exact minimum match", displayExpected: "3" },
      { id: "h7", argsJson: "[[3, 7, 2, 9], [1, 3, 6, 8]]", expectedJson: "3", displayInput: "2<=3, 3<=6, 7<=8", displayExpected: "3" },
    ],
  },
  {
    id: 137,
    slug: "lemonade-change-check",
    difficulty: "easy",
    category: "greedyBacktracking",
    functionName: "can_give_change",
    title: {
      uz: "Limonad do'konida qaytim berish",
      ru: "Сдача в киоске лимонада",
      en: "Lemonade Stand Exact Change",
    },
    statement: {
      uz: "Har bir stakan `5` turadi. Xaridorlar navbat bilan `5`, `10` yoki `20` kupurasida to'lashadi (`bills`). Boshlang'ich qaytim `0`. Barchaga aniq qaytim berish mumkin bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Каждый стакан стоит `5`. Покупатели платят купюрами `5`, `10` или `20` по порядку (`bills`). Изначально касса пуста. Верните `True`, если каждому можно выдать точную сдачу.",
      en: "Each cup costs `5`, and customers pay sequentially with `5`, `10`, or `20` bills (`bills`). Starting with zero cash, return `True` if exact change can be given to every customer.",
    },
    constraints: {
      uz: "0 <= len(bills) <= 10^4, bills[i] in {5, 10, 20}",
      ru: "0 <= len(bills) <= 10^4, bills[i] in {5, 10, 20}",
      en: "0 <= len(bills) <= 10^4, bills[i] in {5, 10, 20}",
    },
    starterCode: `def can_give_change(bills):
    # Track counts of 5 and 10 bills; prefer giving 10+5 for a 20
    pass
`,
    editorialMeta: {
      patternTag: "greedy-change-priority",
      inspiredConcepts: ["leetcode:lemonade-change", "algomaster:greedy"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[5, 5, 5, 10, 20]]", expectedJson: "true", displayInput: "bills=[5,5,5,10,20]", displayExpected: "True" },
      { id: "s2", argsJson: "[[5, 5, 10, 10, 20]]", expectedJson: "false", displayInput: "bills=[5,5,10,10,20]", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "true", displayInput: "no customers", displayExpected: "True" },
      { id: "h2", argsJson: "[[10]]", expectedJson: "false", displayInput: "first pays 10", displayExpected: "False" },
      { id: "h3", argsJson: "[[20]]", expectedJson: "false", displayInput: "first pays 20", displayExpected: "False" },
      { id: "h4", argsJson: "[[5, 5, 5, 20]]", expectedJson: "true", displayInput: "three 5s make change for 20", displayExpected: "True" },
      { id: "h5", argsJson: "[[5, 5, 5, 5, 10, 20, 10, 10]]", expectedJson: "true", displayInput: "prefers 10+5 keeping 5s for two 10s", displayExpected: "True" },
      { id: "h6", argsJson: "[[5, 5, 5, 5, 20, 20, 5, 5, 20]]", expectedJson: "false", displayInput: "runs out of 5s", displayExpected: "False" },
      { id: "h7", argsJson: "[[5, 10, 5, 10, 5, 20]]", expectedJson: "true", displayInput: "alternating bills", displayExpected: "True" },
    ],
  },
  {
    id: 138,
    slug: "max-nonoverlap-intervals",
    difficulty: "easy",
    category: "greedyBacktracking",
    functionName: "max_meeting_rooms_solo",
    title: {
      uz: "Kesisimaytigan maksimal uchrashuvlar soni",
      ru: "Максимум непересекающихся интервалов",
      en: "Maximum Non-Overlapping Intervals",
    },
    statement: {
      uz: "`[start, end]` ko'rinishidagi uchrashuvlar ro'yxati `intervals` berilgan. Bitta uchrashuv tugagan paytda keyingisi boshlanishi mumkin (`next_start >= prev_end`). Bir-biri bilan kesishmaydigan eng ko'p uchrashuvlar sonini qaytaring.",
      ru: "Дан список интервалов `[start, end]`. Интервалы могут касаться границами (`next_start >= prev_end`). Найдите максимальное число попарно непересекающихся интервалов.",
      en: "Given intervals `[start, end]` where touching endpoints are allowed (`next_start >= prev_end`), return the maximum number of non-overlapping intervals you can attend.",
    },
    constraints: {
      uz: "0 <= len(intervals) <= 10^4, start < end",
      ru: "0 <= len(intervals) <= 10^4, start < end",
      en: "0 <= len(intervals) <= 10^4, start < end",
    },
    starterCode: `def max_meeting_rooms_solo(intervals):
    # Classic activity selection: sort by end time ascending
    pass
`,
    editorialMeta: {
      patternTag: "greedy-activity-selection",
      inspiredConcepts: ["cses:movie-festival", "algomaster:intervals"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 3], [2, 4], [3, 5], [0, 6]]]", expectedJson: "2", displayInput: "[[1,3],[2,4],[3,5],[0,6]]", displayExpected: "2" },
      { id: "s2", argsJson: "[[[1, 2], [2, 3], [3, 4]]]", expectedJson: "3", displayInput: "touching intervals", displayExpected: "3" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[[5, 10]]]", expectedJson: "1", displayInput: "single interval", displayExpected: "1" },
      { id: "h3", argsJson: "[[[1, 10], [2, 3], [4, 5], [6, 7]]]", expectedJson: "3", displayInput: "long interval covers 3 short", displayExpected: "3" },
      { id: "h4", argsJson: "[[[1, 5], [1, 5], [1, 5]]]", expectedJson: "1", displayInput: "identical intervals", displayExpected: "1" },
      { id: "h5", argsJson: "[[[-10, -5], [-6, -1], [-5, 0], [0, 4]]]", expectedJson: "3", displayInput: "negative timestamps", displayExpected: "3" },
      { id: "h6", argsJson: "[[[6, 8], [1, 2], [3, 5], [4, 7], [2, 3]]]", expectedJson: "4", displayInput: "unsorted optimal chain", displayExpected: "4" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 50 }, (_, i) => [i, i + 2])]), expectedJson: "25", displayInput: "50 overlapping len-2 intervals", displayExpected: "25" },
    ],
  },
  {
    id: 139,
    slug: "jump-game-min-steps",
    difficulty: "medium",
    category: "greedyBacktracking",
    functionName: "min_jumps_to_end",
    title: {
      uz: "Oxirigacha yetishning minimal sakrashlari",
      ru: "Минимум прыжков до конца массива",
      en: "Minimum Jumps to Reach End",
    },
    statement: {
      uz: "Nomanfiy `nums` ro'yxati berilgan; `nums[i]` — `i`-indeksdan ko'pi bilan qancha oldinga sakrash mumkinligi. Oxirgi indeksga yetib borish uchun minimal sakrashlar sonini `O(n)` ochko'z usulda toping (imkoni bo'lmasa `-1`).",
      ru: "Дан список неотрицательных чисел `nums`, где `nums[i]` — максимальная длина прыжка с позиции `i`. Найдите минимальное число прыжков до последнего индекса за `O(n)` (или `-1`, если недостижимо).",
      en: "Given non-negative jump lengths `nums`, return the minimum number of jumps from index `0` to the last index in `O(n)` time (`-1` if unreachable).",
    },
    constraints: {
      uz: "1 <= len(nums) <= 10^4, 0 <= nums[i] <= 10^4",
      ru: "1 <= len(nums) <= 10^4, 0 <= nums[i] <= 10^4",
      en: "1 <= len(nums) <= 10^4, 0 <= nums[i] <= 10^4",
    },
    starterCode: `def min_jumps_to_end(nums):
    # Track current BFS layer end and farthest reachable index
    pass
`,
    editorialMeta: {
      patternTag: "greedy-bfs-jump-layers",
      inspiredConcepts: ["leetcode:jump-game-ii", "algomaster:greedy"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 3, 1, 1, 4]]", expectedJson: "2", displayInput: "nums=[2,3,1,1,4]", displayExpected: "2" },
      { id: "s2", argsJson: "[[3, 2, 1, 0, 4]]", expectedJson: "-1", displayInput: "stuck at zero", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[0]]", expectedJson: "0", displayInput: "single element already at end", displayExpected: "0" },
      { id: "h2", argsJson: "[[5, 0, 0, 0]]", expectedJson: "1", displayInput: "one giant jump clears zeros", displayExpected: "1" },
      { id: "h3", argsJson: "[[1, 1, 1, 1, 1]]", expectedJson: "4", displayInput: "step by step", displayExpected: "4" },
      { id: "h4", argsJson: "[[0, 1, 2]]", expectedJson: "-1", displayInput: "blocked at index 0", displayExpected: "-1" },
      { id: "h5", argsJson: "[[2, 3, 0, 1, 4]]", expectedJson: "2", displayInput: "skip over 0 via index 1", displayExpected: "2" },
      { id: "h6", argsJson: "[[4, 1, 1, 3, 1, 1, 1]]", expectedJson: "2", displayInput: "two optimal leaps", displayExpected: "2" },
      { id: "h7", argsJson: "[[1, 2, 3]]", expectedJson: "2", displayInput: "0->1->2", displayExpected: "2" },
    ],
  },
  {
    id: 140,
    slug: "gas-station-circuit",
    difficulty: "medium",
    category: "greedyBacktracking",
    functionName: "can_complete_circuit",
    title: {
      uz: "Aylanma yo'lda yoqilg'i stansiyasi",
      ru: "Круговой маршрут с заправками",
      en: "Gas Station Starting Index",
    },
    statement: {
      uz: "Doira bo'ylab joylashgan `n` ta stansiyada olinadigan yoqilg'i `gas[i]` va keyingi stansiyagacha sarf `cost[i]` berilgan. To'liq bir marta aylanib chiqish mumkin bo'ladigan boshlang'ich indeksni `O(n)` da qaytaring (imkoni bo'lmasa `-1`).",
      ru: "На круговой трассе заданы запасы топлива `gas[i]` и затраты до следующей станции `cost[i]`. Найдите стартовый индекс, с которого можно объехать весь круг за `O(n)` (или `-1`).",
      en: "Around a circular route of `n` stations with `gas[i]` fuel available and `cost[i]` to reach the next station, return the starting index allowing a full circuit in `O(n)` time (`-1` if impossible).",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= gas[i], cost[i] <= 10^5",
      ru: "1 <= n <= 10^4, 0 <= gas[i], cost[i] <= 10^5",
      en: "1 <= n <= 10^4, 0 <= gas[i], cost[i] <= 10^5",
    },
    starterCode: `def can_complete_circuit(gas, cost):
    # Reset start to i + 1 whenever running tank drops below 0
    pass
`,
    editorialMeta: {
      patternTag: "greedy-prefix-reset-circuit",
      inspiredConcepts: ["leetcode:gas-station", "algomaster:greedy"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1,2,3,4,5], [3,4,5,1,2]]", expectedJson: "3", displayInput: "gas=[1..5], cost=[3,4,5,1,2]", displayExpected: "3" },
      { id: "s2", argsJson: "[[2,3,4], [3,4,3]]", expectedJson: "-1", displayInput: "total gas < total cost", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[5], [4]]", expectedJson: "0", displayInput: "single station feasible", displayExpected: "0" },
      { id: "h2", argsJson: "[[3], [5]]", expectedJson: "-1", displayInput: "single station infeasible", displayExpected: "-1" },
      { id: "h3", argsJson: "[[5,1,2,3,4], [4,4,1,5,1]]", expectedJson: "4", displayInput: "starts at last station", displayExpected: "4" },
      { id: "h4", argsJson: "[[4,4,4], [4,4,4]]", expectedJson: "0", displayInput: "exact zero surplus", displayExpected: "0" },
      { id: "h5", argsJson: "[[0,0,10], [3,3,4]]", expectedJson: "2", displayInput: "all deficit before index 2", displayExpected: "2" },
      { id: "h6", argsJson: "[[2,0,1,2,3,4,0], [0,1,0,0,0,0,11]]", expectedJson: "0", displayInput: "starts at 0 exact fit", displayExpected: "0" },
      { id: "h7", argsJson: "[[1,2,3,4], [2,2,2,5]]", expectedJson: "-1", displayInput: "deficit by 1", displayExpected: "-1" },
    ],
  },
  {
    id: 141,
    slug: "generate-unique-subsets",
    difficulty: "medium",
    category: "greedyBacktracking",
    functionName: "all_subsets",
    title: {
      uz: "Barcha qism to'plamlarni topish (Backtracking)",
      ru: "Все подмножества (Backtracking)",
      en: "Generate All Subsets",
    },
    statement: {
      uz: "Takrorlanmas butun sonlardan iborat `nums` ro'yxati berilgan. Backtracking yordamida barcha mumkin bo'lgan qism to'plamlarni (har birini ichida saralangan va umumiy ro'yxatni leksikografik tartibda) qaytaring.",
      ru: "Дан список уникальных целых чисел `nums`. С помощью backtracking верните все возможные подмножества (отсортированные внутри и в лексикографическом порядке снаружи).",
      en: "Given distinct integers `nums`, return all possible subsets using backtracking, with each subset sorted ascending and the list of subsets sorted lexicographically.",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10",
      ru: "0 <= len(nums) <= 10",
      en: "0 <= len(nums) <= 10",
    },
    starterCode: `def all_subsets(nums):
    # Sort nums first, then backtrack choose / skip
    pass
`,
    editorialMeta: {
      patternTag: "backtracking-power-set",
      inspiredConcepts: ["leetcode:subsets", "algomaster:backtracking"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2]]", expectedJson: "[[], [1], [1, 2], [2]]", displayInput: "nums=[1,2]", displayExpected: "[[],[1],[1,2],[2]]" },
      { id: "s2", argsJson: "[[3, 1]]", expectedJson: "[[], [1], [1, 3], [3]]", displayInput: "unsorted input [3,1]", displayExpected: "[[],[1],[1,3],[3]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[[]]", displayInput: "empty input", displayExpected: "[[]]" },
      { id: "h2", argsJson: "[[7]]", expectedJson: "[[], [7]]", displayInput: "single element", displayExpected: "[[],[7]]" },
      { id: "h3", argsJson: "[[1, 2, 3]]", expectedJson: "[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]", displayInput: "3 elements = 8 subsets", displayExpected: "8 sorted subsets" },
      { id: "h4", argsJson: "[[-2, 0]]", expectedJson: "[[], [-2], [-2, 0], [0]]", displayInput: "negative and zero", displayExpected: "[[],[-2],[-2,0],[0]]" },
      { id: "h5", argsJson: "[[5, -1, 2]]", expectedJson: "[[], [-1], [-1, 2], [-1, 2, 5], [-1, 5], [2], [2, 5], [5]]", displayInput: "unsorted with negative", displayExpected: "8 sorted subsets" },
      { id: "h6", argsJson: "[[10, 20]]", expectedJson: "[[], [10], [10, 20], [20]]", displayInput: "two-digit values", displayExpected: "[[],[10],[10,20],[20]]" },
      { id: "h7", argsJson: "[[0, 1, 2, 3]]", expectedJson: JSON.stringify([[], [0], [0,1], [0,1,2], [0,1,2,3], [0,1,3], [0,2], [0,2,3], [0,3], [1], [1,2], [1,2,3], [1,3], [2], [2,3], [3]]), displayInput: "4 elements = 16 subsets", displayExpected: "16 sorted subsets" },
    ],
  },
  {
    id: 142,
    slug: "combination-sum-targets",
    difficulty: "hard",
    category: "greedyBacktracking",
    functionName: "find_combinations",
    title: {
      uz: "Nishonga teng kombinatsiyalar (Backtracking)",
      ru: "Комбинации с заданной суммой (Backtracking)",
      en: "Combination Sum with Pruning",
    },
    statement: {
      uz: "Takrorlanmas musbat sonlar `candidates` va `target` berilgan. Har bir sonni istalgancha marta ishlatish mumkin. Yig'indisi `target` ga teng barcha noyob kombinatsiyalarni (har biri saralangan va umumiy ro'yxat saralangan) qaytaring.",
      ru: "Даны уникальные положительные числа `candidates` и цель `target`. Каждое число можно брать любое количество раз. Верните все уникальные комбинации с суммой `target` в отсортированном порядке.",
      en: "Given distinct positive `candidates` and `target`, each candidate may be reused any number of times. Return all unique combinations summing to `target` with each combination and the outer list sorted ascending.",
    },
    constraints: {
      uz: "1 <= len(candidates) <= 20, 1 <= candidates[i] <= 50, 0 <= target <= 40",
      ru: "1 <= len(candidates) <= 20, 1 <= candidates[i] <= 50, 0 <= target <= 40",
      en: "1 <= len(candidates) <= 20, 1 <= candidates[i] <= 50, 0 <= target <= 40",
    },
    starterCode: `def find_combinations(candidates, target):
    # Sort candidates and prune when cand > remaining
    pass
`,
    editorialMeta: {
      patternTag: "backtracking-combination-sum",
      inspiredConcepts: ["leetcode:combination-sum", "algomaster:backtracking"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 3, 6, 7], 7]", expectedJson: "[[2, 2, 3], [7]]", displayInput: "cands=[2,3,6,7], target=7", displayExpected: "[[2,2,3],[7]]" },
      { id: "s2", argsJson: "[[2, 3, 5], 8]", expectedJson: "[[2, 2, 2, 2], [2, 3, 3], [3, 5]]", displayInput: "cands=[2,3,5], target=8", displayExpected: "[[2,2,2,2],[2,3,3],[3,5]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[2], 1]", expectedJson: "[]", displayInput: "impossible target", displayExpected: "[]" },
      { id: "h2", argsJson: "[[2, 3], 0]", expectedJson: "[[]]", displayInput: "target 0 gives empty combo", displayExpected: "[[]]" },
      { id: "h3", argsJson: "[[5, 2], 4]", expectedJson: "[[2, 2]]", displayInput: "unsorted candidates", displayExpected: "[[2, 2]]" },
      { id: "h4", argsJson: "[[3, 4], 5]", expectedJson: "[]", displayInput: "no sum hits 5", displayExpected: "[]" },
      { id: "h5", argsJson: "[[1, 2], 4]", expectedJson: "[[1, 1, 1, 1], [1, 1, 2], [2, 2]]", displayInput: "small coins sum to 4", displayExpected: "3 combos" },
      { id: "h6", argsJson: "[[4, 2, 8], 8]", expectedJson: "[[2, 2, 2, 2], [2, 2, 4], [4, 4], [8]]", displayInput: "4 combos summing to 8", displayExpected: "4 combos" },
      { id: "h7", argsJson: "[[7, 3], 9]", expectedJson: "[[3, 3, 3]]", displayInput: "single repeated candidate", displayExpected: "[[3, 3, 3]]" },
    ],
  },
  {
    id: 143,
    slug: "n-queens-count",
    difficulty: "hard",
    category: "greedyBacktracking",
    functionName: "count_n_queens",
    title: {
      uz: "N ta malika joylashtirish usullari",
      ru: "Число расстановок N ферзей",
      en: "N-Queens Distinct Solutions Count",
    },
    statement: {
      uz: "`n x n` shaxmat taxtasiga bir-biriga hujum qilmaydigan `n` ta malikani (bitta ustun, satr yoki diagonalda bo'lmaydigan) joylashtirishning nechta har xil usuli borligini backtracking yordamida toping.",
      ru: "Найдите количество способов расставить `n` ферзей на доске `n x n` так, чтобы никакие два не били друг друга (по строкам, столбцам и диагоналям).",
      en: "Return the number of distinct ways to place `n` queens on an `n x n` chessboard so no two queens share a row, column, or diagonal.",
    },
    constraints: {
      uz: "1 <= n <= 10",
      ru: "1 <= n <= 10",
      en: "1 <= n <= 10",
    },
    starterCode: `def count_n_queens(n):
    # Track occupied cols, (r - c) main diagonals, and (r + c) anti-diagonals
    pass
`,
    editorialMeta: {
      patternTag: "backtracking-n-queens",
      inspiredConcepts: ["leetcode:n-queens-ii", "cses:chessboard-and-queens"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4]", expectedJson: "2", displayInput: "n = 4", displayExpected: "2" },
      { id: "s2", argsJson: "[1]", expectedJson: "1", displayInput: "n = 1", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[2]", expectedJson: "0", displayInput: "n = 2 impossible", displayExpected: "0" },
      { id: "h2", argsJson: "[3]", expectedJson: "0", displayInput: "n = 3 impossible", displayExpected: "0" },
      { id: "h3", argsJson: "[5]", expectedJson: "10", displayInput: "n = 5", displayExpected: "10" },
      { id: "h4", argsJson: "[6]", expectedJson: "4", displayInput: "n = 6", displayExpected: "4" },
      { id: "h5", argsJson: "[7]", expectedJson: "40", displayInput: "n = 7", displayExpected: "40" },
      { id: "h6", argsJson: "[8]", expectedJson: "92", displayInput: "classic 8-queens", displayExpected: "92" },
      { id: "h7", argsJson: "[9]", expectedJson: "352", displayInput: "n = 9", displayExpected: "352" },
    ],
  },
];
