import type { PracticeProblem } from "../types";

export const HEAPS_PROBLEMS: PracticeProblem[] = [
  {
    id: 112,
    slug: "last-stone-survivor",
    difficulty: "easy",
    category: "heaps",
    functionName: "last_stone_weight",
    title: {
      uz: "Oxirgi qolgan tosh og'irligi",
      ru: "Вес последнего оставшегося камня",
      en: "Last Stone Survivor Weight",
    },
    statement: {
      uz: "Musbat tosh og'irliklari ro'yxati `stones` berilgan. Har qadamda eng og'ir ikkita tosh (`y >= x`) olinib urishtiriladi: teng bo'lsa ikkalasi yo'qoladi, aks holda `y - x` og'irlikdagi tosh qaytadan qo'shiladi. Maksimum uyum (`heapq` da manfiy qiymatlar) bilan oxirgi qolgan tosh og'irligini (hech narsa qolmasa `0`) qaytaring.",
      ru: "Дан список положительных весов камней `stones`. На каждом шаге берутся два самых тяжёлых камня (`y >= x`): равные уничтожаются, иначе камень весом `y - x` возвращается обратно. С помощью макс-кучи верните вес последнего камня (`0`, если не осталось).",
      en: "Given positive stone weights `stones`, repeatedly smash the two heaviest stones (`y >= x`): equal stones vanish, otherwise a stone of weight `y - x` returns. Using a max-heap, return the last remaining weight (`0` if none remain).",
    },
    constraints: {
      uz: "0 <= len(stones) <= 10^4, 1 <= stones[i] <= 10^5",
      ru: "0 <= len(stones) <= 10^4, 1 <= stones[i] <= 10^5",
      en: "0 <= len(stones) <= 10^4, 1 <= stones[i] <= 10^5",
    },
    starterCode: `import heapq

def last_stone_weight(stones):
    # Negate values to simulate a max-heap with heapq
    pass
`,
    editorialMeta: {
      patternTag: "max-heap-simulation",
      inspiredConcepts: ["leetcode:last-stone-weight", "algomaster:heaps"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[2, 7, 4, 1, 8, 1]]", expectedJson: "1", displayInput: "stones = [2,7,4,1,8,1]", displayExpected: "1" },
      { id: "s2", argsJson: "[[5, 5]]", expectedJson: "0", displayInput: "stones = [5,5]", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty list", displayExpected: "0" },
      { id: "h2", argsJson: "[[9]]", expectedJson: "9", displayInput: "single stone", displayExpected: "9" },
      { id: "h3", argsJson: "[[10, 4, 2, 10]]", expectedJson: "2", displayInput: "two heaviest cancel first", displayExpected: "2" },
      { id: "h4", argsJson: "[[3, 3, 3, 3]]", expectedJson: "0", displayInput: "even equal stones cancel", displayExpected: "0" },
      { id: "h5", argsJson: "[[3, 3, 3]]", expectedJson: "3", displayInput: "odd equal stones leave one", displayExpected: "3" },
      { id: "h6", argsJson: "[[1, 1, 1, 100]]", expectedJson: "97", displayInput: "one giant stone", displayExpected: "97" },
      { id: "h7", argsJson: "[[31, 26, 33, 21, 40]]", expectedJson: "9", displayInput: "five unsorted stones", displayExpected: "9" },
    ],
  },
  {
    id: 113,
    slug: "kth-largest-in-stream",
    difficulty: "easy",
    category: "heaps",
    functionName: "kth_largest_stream",
    title: {
      uz: "Oqimdagi K-chi eng katta son",
      ru: "K-й наибольший элемент в потоке",
      en: "Kth Largest in a Stream",
    },
    statement: {
      uz: "Butun son `k`, boshlang'ich `initial` ro'yxati va ketma-ket keladigan `adds` qiymatlari berilgan. O'lchami `k` dan oshmaydigan min-uyum (`heapq`) yordamida har bir `adds[i]` qo'shilgandan keyingi `k`-chi eng katta qiymatni ro'yxatda qaytaring.",
      ru: "Даны число `k`, начальный список `initial` и поток новых чисел `adds`. Используя мин-кучу размера не более `k`, верните `k`-й наибольший элемент после каждого добавления из `adds`.",
      en: "Given `k`, initial values `initial`, and sequential additions `adds`, maintain a min-heap of size at most `k` and return the `k`-th largest value after each addition in `adds`.",
    },
    constraints: {
      uz: "1 <= k <= 10^3, 0 <= len(initial), len(adds) <= 5000",
      ru: "1 <= k <= 10^3, 0 <= len(initial), len(adds) <= 5000",
      en: "1 <= k <= 10^3, 0 <= len(initial), len(adds) <= 5000",
    },
    starterCode: `import heapq

def kth_largest_stream(k, initial, adds):
    # Keep a min-heap trimmed to size k
    pass
`,
    editorialMeta: {
      patternTag: "bounded-min-heap-stream",
      inspiredConcepts: ["leetcode:kth-largest-element-in-a-stream", "algomaster:top-k-heap"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[3, [4, 5, 8, 2], [3, 5, 10, 9, 4]]", expectedJson: "[4, 5, 5, 8, 8]", displayInput: "k=3, init=[4,5,8,2], adds=[3,5,10,9,4]", displayExpected: "[4,5,5,8,8]" },
      { id: "s2", argsJson: "[1, [], [-3, -1, -2, 0]]", expectedJson: "[-3, -1, -1, 0]", displayInput: "k=1, init=[], adds=[-3,-1,-2,0]", displayExpected: "[-3,-1,-1,0]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[2, [5], []]", expectedJson: "[]", displayInput: "no additions", displayExpected: "[]" },
      { id: "h2", argsJson: "[2, [5], [1, 10, 7]]", expectedJson: "[1, 5, 7]", displayInput: "init smaller than k", displayExpected: "[1,5,7]" },
      { id: "h3", argsJson: "[3, [7, 7, 7, 7], [7, 6, 8]]", expectedJson: "[7, 7, 7]", displayInput: "all duplicates", displayExpected: "[7,7,7]" },
      { id: "h4", argsJson: "[2, [-10, -20, -5], [-1, -8, -100]]", expectedJson: "[-5, -5, -5]", displayInput: "all negative values", displayExpected: "[-5,-5,-5]" },
      { id: "h5", argsJson: "[4, [1, 2, 3, 4], [5, 6, 7, 8]]", expectedJson: "[2, 3, 4, 5]", displayInput: "strictly increasing stream", displayExpected: "[2,3,4,5]" },
      { id: "h6", argsJson: "[2, [10, 20], [5, 15, 25, 12]]", expectedJson: "[10, 15, 20, 20]", displayInput: "mixed inserts above and below top", displayExpected: "[10,15,20,20]" },
      { id: "h7", argsJson: JSON.stringify([3, [1, 2, 3], Array.from({ length: 100 }, (_, i) => i + 4)]), expectedJson: JSON.stringify(Array.from({ length: 100 }, (_, i) => i + 2)), displayInput: "100 sequential stream inserts", displayExpected: "[2..101]" },
    ],
  },
  {
    id: 114,
    slug: "kth-largest-element",
    difficulty: "medium",
    category: "heaps",
    functionName: "find_kth_largest",
    title: {
      uz: "Massivdagi K-chi eng katta element",
      ru: "K-й наибольший элемент массива",
      en: "Kth Largest Element in Array",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va `k` (1-indeksli, takroriylar ham sanaladi) berilgan. Massivni to'liq saralamasdan, hajmi `k` bo'lgan min-uyum yordamida `k`-chi eng katta elementni `O(n log k)` vaqtda toping.",
      ru: "Дан список целых чисел `nums` и число `k` (с учётом дубликатов). Без полной сортировки, с помощью мин-кучи размера `k`, найдите `k`-й наибольший элемент за `O(n log k)`.",
      en: "Given integer list `nums` and 1-indexed `k` (counting duplicates), return the `k`-th largest value in `O(n log k)` time using a min-heap of size `k`.",
    },
    constraints: {
      uz: "1 <= k <= len(nums) <= 10^4, -10^9 <= nums[i] <= 10^9",
      ru: "1 <= k <= len(nums) <= 10^4, -10^9 <= nums[i] <= 10^9",
      en: "1 <= k <= len(nums) <= 10^4, -10^9 <= nums[i] <= 10^9",
    },
    starterCode: `import heapq

def find_kth_largest(nums, k):
    # Maintain a min-heap of the k largest values seen so far
    pass
`,
    editorialMeta: {
      patternTag: "bounded-min-heap-select",
      inspiredConcepts: ["leetcode:kth-largest-element-in-an-array", "algomaster:top-k-heap"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[3, 2, 1, 5, 6, 4], 2]", expectedJson: "5", displayInput: "nums = [3,2,1,5,6,4], k = 2", displayExpected: "5" },
      { id: "s2", argsJson: "[[3, 2, 3, 1, 2, 4, 5, 5, 6], 4]", expectedJson: "4", displayInput: "nums with duplicates, k = 4", displayExpected: "4" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[7], 1]", expectedJson: "7", displayInput: "single element", displayExpected: "7" },
      { id: "h2", argsJson: "[[5, 1, 9, 3], 1]", expectedJson: "9", displayInput: "k = 1 global maximum", displayExpected: "9" },
      { id: "h3", argsJson: "[[5, 1, 9, 3], 4]", expectedJson: "1", displayInput: "k = n global minimum", displayExpected: "1" },
      { id: "h4", argsJson: "[[-10, -2, -5, -1, -8], 2]", expectedJson: "-2", displayInput: "all negatives", displayExpected: "-2" },
      { id: "h5", argsJson: "[[4, 4, 4, 4], 3]", expectedJson: "4", displayInput: "all identical values", displayExpected: "4" },
      { id: "h6", argsJson: "[[10, 20, 30, 40, 50], 3]", expectedJson: "30", displayInput: "already sorted ascending", displayExpected: "30" },
      { id: "h7", argsJson: JSON.stringify([Array.from({ length: 1000 }, (_, i) => (i * 37) % 1000), 10]), expectedJson: "990", displayInput: "1000 permuted values, k = 10", displayExpected: "990" },
    ],
  },
  {
    id: 115,
    slug: "top-k-frequent-items",
    difficulty: "medium",
    category: "heaps",
    functionName: "top_k_frequent",
    title: {
      uz: "Eng ko'p uchraydigan K ta element",
      ru: "K наиболее частых элементов",
      en: "Top K Frequent Elements",
    },
    statement: {
      uz: "Butun sonlar ro'yxati `nums` va `k` soni berilgan. Chastotasi eng yuqori bo'lgan `k` ta noyob elementni `O(n log k)` vaqtda toping va natijani bir xil chiqishi uchun o'sish tartibida saralab qaytaring.",
      ru: "Дан список целых чисел `nums` и число `k`. Найдите `k` наиболее часто встречающихся уникальных элементов за `O(n log k)` и верните их отсортированными по возрастанию.",
      en: "Given integer list `nums` and `k`, find the `k` most frequent distinct values in `O(n log k)` time and return them sorted ascending for deterministic output.",
    },
    constraints: {
      uz: "1 <= k <= distinct_count <= len(nums) <= 10^4",
      ru: "1 <= k <= distinct_count <= len(nums) <= 10^4",
      en: "1 <= k <= distinct_count <= len(nums) <= 10^4",
    },
    starterCode: `from collections import Counter
import heapq

def top_k_frequent(nums, k):
    # Count frequencies, keep top k in a min-heap, return sorted values
    pass
`,
    editorialMeta: {
      patternTag: "frequency-min-heap-topk",
      inspiredConcepts: ["leetcode:top-k-frequent-elements", "algomaster:top-k-heap"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 1, 1, 2, 2, 3], 2]", expectedJson: "[1, 2]", displayInput: "nums = [1,1,1,2,2,3], k = 2", displayExpected: "[1, 2]" },
      { id: "s2", argsJson: "[[4], 1]", expectedJson: "[4]", displayInput: "nums = [4], k = 1", displayExpected: "[4]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[-1, -1, -2, -2, -2, 3], 1]", expectedJson: "[-2]", displayInput: "negative winner", displayExpected: "[-2]" },
      { id: "h2", argsJson: "[[5, 5, 1, 1, 3, 3, 3], 3]", expectedJson: "[1, 3, 5]", displayInput: "k equals all distinct values", displayExpected: "[1, 3, 5]" },
      { id: "h3", argsJson: "[[10, 20, 10, 30, 20, 10], 2]", expectedJson: "[10, 20]", displayInput: "unsorted order output sorted", displayExpected: "[10, 20]" },
      { id: "h4", argsJson: "[[0, 0, 0, 1, 2, 2], 2]", expectedJson: "[0, 2]", displayInput: "includes zero", displayExpected: "[0, 2]" },
      { id: "h5", argsJson: "[[9, 8, 7, 9, 8, 9, 10, 10, 10, 10], 2]", expectedJson: "[9, 10]", displayInput: "highest freq at tail", displayExpected: "[9, 10]" },
      { id: "h6", argsJson: "[[-5, -5, 5, 5, 5, 1], 1]", expectedJson: "[5]", displayInput: "negative vs positive", displayExpected: "[5]" },
      { id: "h7", argsJson: JSON.stringify([[...Array(30).fill(1), ...Array(20).fill(2), ...Array(10).fill(3), ...Array(5).fill(4)], 2]), expectedJson: "[1, 2]", displayInput: "clear top-2 frequencies", displayExpected: "[1, 2]" },
    ],
  },
  {
    id: 116,
    slug: "k-closest-origin-points",
    difficulty: "medium",
    category: "heaps",
    functionName: "k_closest_points",
    title: {
      uz: "Koordinata boshiga eng yaqin K ta nuqta",
      ru: "K ближайших точек к началу координат",
      en: "K Closest Points to Origin",
    },
    statement: {
      uz: "`points` ro'yxatida `[x, y]` nuqtalari va `k` berilgan. Kvadrat ildiz olmasdan (`x*x + y*y`) va o'lchami `k` bo'lgan maksimum uyum yordamida `(0, 0)` ga eng yaqin `k` ta nuqtani toping. Natijani `(masofa_kv, x, y)` bo'yicha saralab qaytaring.",
      ru: "Дан список точек `[x, y]` и число `k`. Без извлечения корня (по `x*x + y*y`) и с помощью макс-кучи размера `k` найдите `k` ближайших к `(0, 0)` точек. Верните их отсортированными по `(x*x + y*y, x, y)`.",
      en: "Given coordinates `points` and `k`, find the `k` closest points to `(0, 0)` using squared distance (`x*x + y*y`) and a max-heap of size `k`. Return the result sorted by `(x*x + y*y, x, y)`.",
    },
    constraints: {
      uz: "0 <= k <= len(points) <= 10^4, -10^4 <= x, y <= 10^4",
      ru: "0 <= k <= len(points) <= 10^4, -10^4 <= x, y <= 10^4",
      en: "0 <= k <= len(points) <= 10^4, -10^4 <= x, y <= 10^4",
    },
    starterCode: `import heapq

def k_closest_points(points, k):
    # Maintain a max-heap of size k keyed by -(x*x + y*y)
    pass
`,
    editorialMeta: {
      patternTag: "max-heap-k-closest",
      inspiredConcepts: ["leetcode:k-closest-points-to-origin", "algomaster:top-k-heap"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 3], [-2, 2]], 1]", expectedJson: "[[-2, 2]]", displayInput: "points=[[1,3],[-2,2]], k=1", displayExpected: "[[-2, 2]]" },
      { id: "s2", argsJson: "[[[3, 3], [5, -1], [-2, 4]], 2]", expectedJson: "[[3, 3], [-2, 4]]", displayInput: "points=[[3,3],[5,-1],[-2,4]], k=2", displayExpected: "[[3,3],[-2,4]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[[1, 2], [3, 4]], 0]", expectedJson: "[]", displayInput: "k = 0", displayExpected: "[]" },
      { id: "h2", argsJson: "[[[0, 0], [1, 1]], 1]", expectedJson: "[[0, 0]]", displayInput: "origin point itself", displayExpected: "[[0, 0]]" },
      { id: "h3", argsJson: "[[[1, 0], [-1, 0], [0, 1], [0, -1]], 4]", expectedJson: "[[-1, 0], [0, -1], [0, 1], [1, 0]]", displayInput: "equal distance tie sorted", displayExpected: "[[-1,0],[0,-1],[0,1],[1,0]]" },
      { id: "h4", argsJson: "[[[-5, -5], [2, 2], [1, 1], [10, 0]], 2]", expectedJson: "[[1, 1], [2, 2]]", displayInput: "negative quadrants", displayExpected: "[[1,1],[2,2]]" },
      { id: "h5", argsJson: "[[[3, 4], [0, 5], [-3, -4]], 1]", expectedJson: "[[-3, -4]]", displayInput: "tie dist=25 picks smallest (x,y)", displayExpected: "[[-3, -4]]" },
      { id: "h6", argsJson: "[[[2, 3]], 1]", expectedJson: "[[2, 3]]", displayInput: "single point", displayExpected: "[[2, 3]]" },
      { id: "h7", argsJson: "[[[10, 10], [3, 1], [2, 2], [1, 4], [0, 3]], 3]", expectedJson: "[[2, 2], [0, 3], [3, 1]]", displayInput: "five points k = 3", displayExpected: "[[2,2],[0,3],[3,1]]" },
    ],
  },
  {
    id: 117,
    slug: "task-cooldown-scheduler",
    difficulty: "medium",
    category: "heaps",
    functionName: "min_scheduler_time",
    title: {
      uz: "Tanaffusli vazifalar jadvali",
      ru: "Планировщик задач с охлаждением",
      en: "Task Scheduler with Cooldown",
    },
    statement: {
      uz: "Vazifa turlari `tasks` (katta harflar) va bir xil vazifa qayta bajarilishidan oldingi minimal tanaffus `cooldown >= 0` berilgan. Har bir vaqt birligida 1 ta vazifa bajariladi yoki kutish (`idle`) bo'ladi. Barcha vazifalarni tugatish uchun minimal umumiy vaqt birliklarini qaytaring.",
      ru: "Дан список задач `tasks` и пауза `cooldown >= 0` между одинаковыми задачами. За один такт выполняется одна задача или простой. Верните минимальное число тактов для выполнения всех задач.",
      en: "Given task labels `tasks` and non-negative `cooldown` between identical tasks, return the minimum number of time units needed to finish every task (running one task or idling per unit).",
    },
    constraints: {
      uz: "0 <= len(tasks) <= 10^4, 0 <= cooldown <= 100",
      ru: "0 <= len(tasks) <= 10^4, 0 <= cooldown <= 100",
      en: "0 <= len(tasks) <= 10^4, 0 <= cooldown <= 100",
    },
    starterCode: `from collections import Counter, deque
import heapq

def min_scheduler_time(tasks, cooldown):
    # Max-heap of remaining counts + cooldown FIFO queue
    pass
`,
    editorialMeta: {
      patternTag: "max-heap-cooldown-queue",
      inspiredConcepts: ["leetcode:task-scheduler", "algomaster:heap-scheduling"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: '[["A", "A", "A", "B", "B", "B"], 2]', expectedJson: "8", displayInput: 'tasks=[A,A,A,B,B,B], cooldown=2', displayExpected: "8" },
      { id: "s2", argsJson: '[["A", "A", "A", "B", "B", "B"], 0]', expectedJson: "6", displayInput: 'tasks=[A,A,A,B,B,B], cooldown=0', displayExpected: "6" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[], 3]", expectedJson: "0", displayInput: "empty tasks", displayExpected: "0" },
      { id: "h2", argsJson: '[["A"], 5]', expectedJson: "1", displayInput: "single task needs 1 tick", displayExpected: "1" },
      { id: "h3", argsJson: '[["A", "A", "A", "A"], 2]', expectedJson: "10", displayInput: "single type forced idles", displayExpected: "10" },
      { id: "h4", argsJson: '[["A", "A", "A", "B", "C", "D", "E", "F", "G"], 2]', expectedJson: "9", displayInput: "plenty of fillers, no idle", displayExpected: "9" },
      { id: "h5", argsJson: '[["A", "A", "A", "B", "B", "B", "C", "C", "C"], 2]', expectedJson: "9", displayInput: "3-way max freq tie fills gaps", displayExpected: "9" },
      { id: "h6", argsJson: '[["A", "A", "B", "C", "D"], 3]', expectedJson: "5", displayInput: "max freq 2 with 3 fillers", displayExpected: "5" },
      { id: "h7", argsJson: '[["A", "A", "A", "B", "B", "C"], 3]', expectedJson: "9", displayInput: "A..BCA..BA", displayExpected: "9" },
    ],
  },
  {
    id: 118,
    slug: "running-stream-medians",
    difficulty: "hard",
    category: "heaps",
    functionName: "stream_medians",
    title: {
      uz: "Sonlar oqimining joriy medianasi",
      ru: "Бегущая медиана потока чисел",
      en: "Running Median of Number Stream",
    },
    statement: {
      uz: "Butun sonlar oqimi `nums` berilgan. Ikkita uyum (kichik yarmi uchun max-heap `low`, katta yarmi uchun min-heap `high`) yordamida har bir element qo'shilgandan keyingi medianani `float` sifatida ro'yxatda qaytaring (`O(n log n)`).",
      ru: "Дан поток целых чисел `nums`. Поддерживая две кучи (макс-кучу для меньшей половины и мин-кучу для большей), верните медиану после каждого нового элемента в виде `float` за `O(n log n)`.",
      en: "Given an integer stream `nums`, maintain two heaps (max-heap for lower half, min-heap for upper half) and return the running median as a `float` after each element arrives (`O(n log n)`).",
    },
    constraints: {
      uz: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
      ru: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
      en: "0 <= len(nums) <= 10^4, -10^6 <= nums[i] <= 10^6",
    },
    starterCode: `import heapq

def stream_medians(nums):
    # low: max-heap (negated), high: min-heap; keep len(low) in {len(high), len(high)+1}
    pass
`,
    editorialMeta: {
      patternTag: "two-heap-running-median",
      inspiredConcepts: ["leetcode:find-median-from-data-stream", "algomaster:two-heaps"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[1, 2, 3]]", expectedJson: "[1.0, 1.5, 2.0]", displayInput: "nums = [1, 2, 3]", displayExpected: "[1.0, 1.5, 2.0]" },
      { id: "s2", argsJson: "[[5, 15, 1, 3]]", expectedJson: "[5.0, 10.0, 5.0, 4.0]", displayInput: "nums = [5, 15, 1, 3]", displayExpected: "[5.0, 10.0, 5.0, 4.0]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "[]", displayInput: "empty stream", displayExpected: "[]" },
      { id: "h2", argsJson: "[[42]]", expectedJson: "[42.0]", displayInput: "single number", displayExpected: "[42.0]" },
      { id: "h3", argsJson: "[[-5, -1, -3, -10]]", expectedJson: "[-5.0, -3.0, -3.0, -4.0]", displayInput: "all negative stream", displayExpected: "[-5.0,-3.0,-3.0,-4.0]" },
      { id: "h4", argsJson: "[[2, 2, 2, 2]]", expectedJson: "[2.0, 2.0, 2.0, 2.0]", displayInput: "all identical values", displayExpected: "[2.0,2.0,2.0,2.0]" },
      { id: "h5", argsJson: "[[10, 8, 6, 4, 2]]", expectedJson: "[10.0, 9.0, 8.0, 7.0, 6.0]", displayInput: "strictly decreasing", displayExpected: "[10.0,9.0,8.0,7.0,6.0]" },
      { id: "h6", argsJson: "[[-1, 1, -2, 2]]", expectedJson: "[-1.0, 0.0, -1.0, 0.0]", displayInput: "alternating around zero", displayExpected: "[-1.0,0.0,-1.0,0.0]" },
      { id: "h7", argsJson: "[[12, 4, 5, 3, 8, 7]]", expectedJson: "[12.0, 8.0, 5.0, 4.5, 5.0, 6.0]", displayInput: "unsorted 6-item stream", displayExpected: "[12.0,8.0,5.0,4.5,5.0,6.0]" },
    ],
  },
  {
    id: 119,
    slug: "ipo-max-capital",
    difficulty: "hard",
    category: "heaps",
    functionName: "maximize_capital",
    title: {
      uz: "K ta loyiha bilan maksimal kapital",
      ru: "Максимальный капитал за K проектов",
      en: "Maximize Capital Across K Projects",
    },
    statement: {
      uz: "Sizda boshlang'ich `start_cap` kapital va ko'pi bilan `k` ta loyiha tanlash imkoni bor. Har bir `i`-loyihani boshlash uchun kamida `capital[i]` talab qilinadi va yakunda `profits[i]` sof foyda qo'shiladi. Loyihalar bo'yicha saralash + maksimum uyum yordamida yakuniy maksimal kapitalni qaytaring.",
      ru: "Дан стартовый капитал `start_cap` и лимит в `k` проектов. Проект `i` требует не менее `capital[i]` и приносит чистую прибыль `profits[i]`. С помощью сортировки и макс-кучи найдите максимальный итоговый капитал.",
      en: "Given starting capital `start_cap`, project limit `k`, required `capital[i]`, and net `profits[i]`, pick at most `k` distinct affordable projects to maximize final capital using sorting plus a max-heap.",
    },
    constraints: {
      uz: "0 <= k <= 10^4, 0 <= len(profits) == len(capital) <= 10^4, 0 <= start_cap, profits[i], capital[i] <= 10^9",
      ru: "0 <= k <= 10^4, 0 <= len(profits) == len(capital) <= 10^4, 0 <= start_cap, profits[i], capital[i] <= 10^9",
      en: "0 <= k <= 10^4, 0 <= len(profits) == len(capital) <= 10^4, 0 <= start_cap, profits[i], capital[i] <= 10^9",
    },
    starterCode: `import heapq

def maximize_capital(k, start_cap, profits, capital):
    # Sort projects by required capital, unlock affordable ones into a max-heap of profits
    pass
`,
    editorialMeta: {
      patternTag: "greedy-sort-max-heap-capital",
      inspiredConcepts: ["leetcode:ipo", "algomaster:two-heaps"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[2, 0, [1, 2, 3], [0, 1, 1]]", expectedJson: "4", displayInput: "k=2, cap=0, profits=[1,2,3], req=[0,1,1]", displayExpected: "4" },
      { id: "s2", argsJson: "[3, 0, [1, 2, 3], [0, 1, 2]]", expectedJson: "6", displayInput: "k=3, cap=0, profits=[1,2,3], req=[0,1,2]", displayExpected: "6" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[0, 10, [5, 8], [0, 1]]", expectedJson: "10", displayInput: "k = 0 takes nothing", displayExpected: "10" },
      { id: "h2", argsJson: "[2, 0, [10, 20], [5, 10]]", expectedJson: "0", displayInput: "no project affordable", displayExpected: "0" },
      { id: "h3", argsJson: "[5, 0, [2, 3], [0, 0]]", expectedJson: "5", displayInput: "k exceeds project count", displayExpected: "5" },
      { id: "h4", argsJson: "[2, 1, [4, 1, 10], [5, 0, 2]]", expectedJson: "12", displayInput: "unlocking unlocks 10 profit", displayExpected: "12" },
      { id: "h5", argsJson: "[3, 2, [0, 0, 0], [0, 1, 2]]", expectedJson: "2", displayInput: "zero profit projects", displayExpected: "2" },
      { id: "h6", argsJson: "[1, 5, [3, 12, 7, 20], [2, 5, 4, 6]]", expectedJson: "17", displayInput: "picks max affordable (12, not 20)", displayExpected: "17" },
      { id: "h7", argsJson: "[3, 1, [10, 20, 5, 3], [9, 21, 1, 6]]", expectedJson: "19", displayInput: "chain: +5 -> +3 -> +10", displayExpected: "19" },
    ],
  },
];
