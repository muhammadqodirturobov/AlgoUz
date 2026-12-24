import type { PracticeProblem } from "../types";

export const GRAPHS_PROBLEMS: PracticeProblem[] = [
  {
    id: 120,
    slug: "find-town-judge",
    difficulty: "easy",
    category: "graphs",
    functionName: "find_town_trust_node",
    title: {
      uz: "Shahar hakamini topish (kirish/chiqish darajasi)",
      ru: "Поиск судьи города (степени вершин)",
      en: "Find the Town Judge",
    },
    statement: {
      uz: "`1` dan `n` gacha raqamlangan `n` ta odam va `[a, b]` («`a` `b` ga ishonadi») yo'naltirilgan qirralar ro'yxati `trust` berilgan. Hakam hech kimga ishonmaydi (`outdegree = 0`), qolgan barcha `n - 1` kishi unga ishonadi (`indegree = n - 1`). Hakam raqamini qaytaring, topilmasa `-1` qaytaring.",
      ru: "Даны `n` жителей (`1..n`) и направленные рёбра `trust` вида `[a, b]` («`a` доверяет `b`»). Судья никому не доверяет (`outdegree = 0`), но все остальные `n - 1` человек доверяют ему (`indegree = n - 1`). Верните номер судьи или `-1`.",
      en: "Given `n` people labeled `1..n` and directed edges `trust` (`[a, b]` means `a` trusts `b`), return the unique person with `outdegree == 0` and `indegree == n - 1`, or `-1` if none exists.",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= len(trust) <= 10^4",
      ru: "1 <= n <= 10^4, 0 <= len(trust) <= 10^4",
      en: "1 <= n <= 10^4, 0 <= len(trust) <= 10^4",
    },
    starterCode: `def find_town_trust_node(n, trust):
    # Track net trust score: indegree - outdegree
    pass
`,
    editorialMeta: {
      patternTag: "graph-indegree-outdegree",
      inspiredConcepts: ["leetcode:find-the-town-judge", "algomaster:graph-basics"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[3, [[1, 3], [2, 3]]]", expectedJson: "3", displayInput: "n=3, trust=[[1,3],[2,3]]", displayExpected: "3" },
      { id: "s2", argsJson: "[3, [[1, 3], [2, 3], [3, 1]]]", expectedJson: "-1", displayInput: "n=3, trust=[[1,3],[2,3],[3,1]]", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[1, []]", expectedJson: "1", displayInput: "single person no trust", displayExpected: "1" },
      { id: "h2", argsJson: "[2, []]", expectedJson: "-1", displayInput: "two people no trust", displayExpected: "-1" },
      { id: "h3", argsJson: "[2, [[1, 2]]]", expectedJson: "2", displayInput: "two people judge=2", displayExpected: "2" },
      { id: "h4", argsJson: "[4, [[1, 3], [1, 4], [2, 3], [2, 4], [4, 3]]]", expectedJson: "3", displayInput: "judge 3 trusted by all", displayExpected: "3" },
      { id: "h5", argsJson: "[3, [[1, 2], [2, 3]]]", expectedJson: "-1", displayInput: "chain has no judge", displayExpected: "-1" },
      { id: "h6", argsJson: "[3, [[1, 2], [2, 1], [3, 2]]]", expectedJson: "-1", displayInput: "person 2 trusts 1", displayExpected: "-1" },
      { id: "h7", argsJson: "[4, [[1, 4], [2, 4], [3, 4]]]", expectedJson: "4", displayInput: "star graph centered at 4", displayExpected: "4" },
    ],
  },
  {
    id: 121,
    slug: "valid-graph-path",
    difficulty: "easy",
    category: "graphs",
    functionName: "has_graph_path",
    title: {
      uz: "Grafda ikki tugun orasida yo'l bormi?",
      ru: "Существует ли путь между вершинами?",
      en: "Valid Path in Undirected Graph",
    },
    statement: {
      uz: "`0` dan `n - 1` gacha raqamlangan tugunli yo'naltirilmagan graf (`edges`) hamda `src` va `dst` tugunlari berilgan. BFS yoki DFS yordamida `src` dan `dst` ga yo'l mavjud bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Дан неориентированный граф на вершинах `0..n-1` со списком рёбер `edges`, а также вершины `src` и `dst`. Верните `True`, если существует путь из `src` в `dst`.",
      en: "Given an undirected graph on vertices `0..n-1` with edge list `edges`, return `True` if there is a path from `src` to `dst`, else `False`.",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      ru: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      en: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
    },
    starterCode: `from collections import deque

def has_graph_path(n, edges, src, dst):
    # Build adjacency list and run BFS from src
    pass
`,
    editorialMeta: {
      patternTag: "graph-bfs-reachability",
      inspiredConcepts: ["leetcode:find-if-path-exists-in-graph", "algomaster:graph-bfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[3, [[0, 1], [1, 2], [2, 0]], 0, 2]", expectedJson: "true", displayInput: "triangle 0->2", displayExpected: "True" },
      { id: "s2", argsJson: "[6, [[0, 1], [0, 2], [3, 5], [5, 4], [4, 3]], 0, 5]", expectedJson: "false", displayInput: "disconnected 0 vs 5", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[1, [], 0, 0]", expectedJson: "true", displayInput: "single vertex src==dst", displayExpected: "True" },
      { id: "h2", argsJson: "[4, [], 0, 3]", expectedJson: "false", displayInput: "isolated nodes no edges", displayExpected: "False" },
      { id: "h3", argsJson: "[5, [[0, 1], [1, 2], [2, 3], [3, 4]], 4, 0]", expectedJson: "true", displayInput: "reverse direction undirected", displayExpected: "True" },
      { id: "h4", argsJson: "[4, [[0, 1], [1, 0], [1, 2]], 0, 2]", expectedJson: "true", displayInput: "duplicate parallel edges", displayExpected: "True" },
      { id: "h5", argsJson: "[4, [[0, 0], [1, 2]], 0, 2]", expectedJson: "false", displayInput: "self-loop disconnected", displayExpected: "False" },
      { id: "h6", argsJson: "[5, [[0, 1], [1, 2], [2, 0], [3, 4]], 1, 3]", expectedJson: "false", displayInput: "cycle plus separate pair", displayExpected: "False" },
      { id: "h7", argsJson: "[6, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2]], 0, 5]", expectedJson: "true", displayInput: "cycle doesn't infinite loop", displayExpected: "True" },
    ],
  },
  {
    id: 122,
    slug: "flood-fill-canvas",
    difficulty: "easy",
    category: "graphs",
    functionName: "flood_fill_grid",
    title: {
      uz: "Katakli maydonni bo'yash (Flood Fill)",
      ru: "Заливка области на сетке (Flood Fill)",
      en: "Flood Fill Grid Region",
    },
    statement: {
      uz: "`grid` matritsasi, boshlang'ich katak `(sr, sc)` va yangi rang `color` berilgan. `(sr, sc)` bilan bir xil rangga ega va 4 yo'nalishda tutashgan barcha kataklarni `color` ga o'zgartirib, yangi matritsani qaytaring.",
      ru: "Дана матрица `grid`, стартовая клетка `(sr, sc)` и новый цвет `color`. Перекрасьте в `color` всю 4-связную область того же исходного цвета, что и `(sr, sc)`, и верните обновлённую матрицу.",
      en: "Given 2D `grid`, starting cell `(sr, sc)`, and target `color`, recolor the entire 4-directionally connected region sharing the original color of `(sr, sc)` and return the updated grid.",
    },
    constraints: {
      uz: "1 <= rows, cols <= 100, 0 <= grid[r][c], color <= 10^4",
      ru: "1 <= rows, cols <= 100, 0 <= grid[r][c], color <= 10^4",
      en: "1 <= rows, cols <= 100, 0 <= grid[r][c], color <= 10^4",
    },
    starterCode: `from collections import deque

def flood_fill_grid(grid, sr, sc, color):
    # Guard when original color already equals target color
    pass
`,
    editorialMeta: {
      patternTag: "grid-bfs-flood-fill",
      inspiredConcepts: ["leetcode:flood-fill", "algomaster:grid-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2]", expectedJson: "[[2, 2, 2], [2, 2, 0], [2, 0, 1]]", displayInput: "3x3 fill from (1,1) -> 2", displayExpected: "[[2,2,2],[2,2,0],[2,0,1]]" },
      { id: "s2", argsJson: "[[[0, 0, 0], [0, 0, 0]], 0, 0, 0]", expectedJson: "[[0, 0, 0], [0, 0, 0]]", displayInput: "same color no-op", displayExpected: "[[0,0,0],[0,0,0]]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[[5]], 0, 0, 9]", expectedJson: "[[9]]", displayInput: "1x1 recolor", displayExpected: "[[9]]" },
      { id: "h2", argsJson: "[[[1, 0, 1], [0, 1, 0]], 0, 0, 3]", expectedJson: "[[3, 0, 1], [0, 1, 0]]", displayInput: "diagonal not connected", displayExpected: "[[3,0,1],[0,1,0]]" },
      { id: "h3", argsJson: "[[[2, 2, 1], [2, 1, 1], [1, 1, 2]], 2, 2, 8]", expectedJson: "[[2, 2, 1], [2, 1, 1], [1, 1, 8]]", displayInput: "corner isolated cell", displayExpected: "[[2,2,1],[2,1,1],[1,1,8]]" },
      { id: "h4", argsJson: "[[[1, 1, 1, 1]], 0, 2, 4]", expectedJson: "[[4, 4, 4, 4]]", displayInput: "single row", displayExpected: "[[4,4,4,4]]" },
      { id: "h5", argsJson: "[[[1], [1], [2], [1]], 0, 0, 7]", expectedJson: "[[7], [7], [2], [1]]", displayInput: "single column split by barrier", displayExpected: "[[7],[7],[2],[1]]" },
      { id: "h6", argsJson: "[[[3, 3, 3], [3, 0, 3], [3, 3, 3]], 0, 0, 1]", expectedJson: "[[1, 1, 1], [1, 0, 1], [1, 1, 1]]", displayInput: "ring around hole", displayExpected: "[[1,1,1],[1,0,1],[1,1,1]]" },
      { id: "h7", argsJson: "[[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 1, 1, 5]", expectedJson: "[[0, 5, 0], [5, 5, 5], [0, 5, 0]]", displayInput: "plus shape", displayExpected: "[[0,5,0],[5,5,5],[0,5,0]]" },
    ],
  },
  {
    id: 123,
    slug: "island-count-grid",
    difficulty: "easy",
    category: "graphs",
    functionName: "count_islands",
    title: {
      uz: "Orollar sonini sanash",
      ru: "Подсчёт количества островов",
      en: "Count Islands in Grid",
    },
    statement: {
      uz: "`1` (quruqlik) va `0` (suv) dan iborat `grid` matritsasi berilgan. 4 yo'nalishda (gorizontal va vertikal) tutashgan quruqlik guruhlarini orol deb hisoblab, jami orollar sonini qaytaring.",
      ru: "Дана матрица `grid` из `1` (суша) и `0` (вода). Остров — это 4-связная группа единиц. Верните общее число островов.",
      en: "Given a binary `grid` (`1` = land, `0` = water), count the number of 4-directionally connected land islands.",
    },
    constraints: {
      uz: "0 <= rows, cols <= 100",
      ru: "0 <= rows, cols <= 100",
      en: "0 <= rows, cols <= 100",
    },
    starterCode: `from collections import deque

def count_islands(grid):
    # Traverse unvisited land cells with BFS or DFS
    pass
`,
    editorialMeta: {
      patternTag: "grid-connected-components",
      inspiredConcepts: ["leetcode:number-of-islands", "cses:counting-rooms"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[1,1,0,0,0],[1,1,0,0,0],[0,0,1,0,0],[0,0,0,1,1]]]", expectedJson: "3", displayInput: "4x5 grid with 3 islands", displayExpected: "3" },
      { id: "s2", argsJson: "[[[1,1,1],[0,1,0],[1,1,1]]]", expectedJson: "1", displayInput: "H-shaped single island", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty grid", displayExpected: "0" },
      { id: "h2", argsJson: "[[[0,0],[0,0]]]", expectedJson: "0", displayInput: "all water", displayExpected: "0" },
      { id: "h3", argsJson: "[[[1,1],[1,1]]]", expectedJson: "1", displayInput: "all land", displayExpected: "1" },
      { id: "h4", argsJson: "[[[1,0,1],[0,1,0],[1,0,1]]]", expectedJson: "5", displayInput: "checkerboard diagonals separate", displayExpected: "5" },
      { id: "h5", argsJson: "[[[1]]]", expectedJson: "1", displayInput: "single land cell", displayExpected: "1" },
      { id: "h6", argsJson: "[[[1,0,1,0,1]]]", expectedJson: "3", displayInput: "single row alternating", displayExpected: "3" },
      { id: "h7", argsJson: "[[[1],[0],[1],[1],[0],[1]]]", expectedJson: "3", displayInput: "single column", displayExpected: "3" },
    ],
  },
  {
    id: 124,
    slug: "connected-components-count",
    difficulty: "easy",
    category: "graphs",
    functionName: "count_components",
    title: {
      uz: "Bog'langan komponentlar soni",
      ru: "Количество компонент связности",
      en: "Count Connected Components",
    },
    statement: {
      uz: "`0` dan `n - 1` gacha raqamlangan tugunlar va yo'naltirilmagan `edges` qirralari berilgan. Grafdagi bog'langan komponentlar sonini `O(V + E)` (BFS/DFS) yoki Union-Find yordamida toping.",
      ru: "Даны `n` вершин (`0..n-1`) и список неориентированных рёбер `edges`. Найдите количество компонент связности с помощью BFS/DFS или Union-Find.",
      en: "Given `n` vertices (`0..n-1`) and undirected `edges`, return the number of connected components using BFS/DFS or Union-Find.",
    },
    constraints: {
      uz: "0 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      ru: "0 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      en: "0 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
    },
    starterCode: `def count_components(n, edges):
    # Count disjoint components with Union-Find or BFS
    pass
`,
    editorialMeta: {
      patternTag: "graph-connected-components",
      inspiredConcepts: ["leetcode:number-of-connected-components", "algomaster:union-find"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[5, [[0, 1], [1, 2], [3, 4]]]", expectedJson: "2", displayInput: "n=5, edges=[[0,1],[1,2],[3,4]]", displayExpected: "2" },
      { id: "s2", argsJson: "[5, [[0, 1], [1, 2], [2, 3], [3, 4]]]", expectedJson: "1", displayInput: "single connected chain", displayExpected: "1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[0, []]", expectedJson: "0", displayInput: "empty graph", displayExpected: "0" },
      { id: "h2", argsJson: "[4, []]", expectedJson: "4", displayInput: "4 isolated vertices", displayExpected: "4" },
      { id: "h3", argsJson: "[3, [[0, 1], [1, 2], [2, 0]]]", expectedJson: "1", displayInput: "triangle cycle", displayExpected: "1" },
      { id: "h4", argsJson: "[4, [[0, 1], [1, 0], [0, 1]]]", expectedJson: "3", displayInput: "duplicate parallel edges", displayExpected: "3" },
      { id: "h5", argsJson: "[6, [[0, 2], [2, 4], [1, 3]]]", expectedJson: "3", displayInput: "even/odd chains + isolated 5", displayExpected: "3" },
      { id: "h6", argsJson: "[1, [[0, 0]]]", expectedJson: "1", displayInput: "single node self-loop", displayExpected: "1" },
      { id: "h7", argsJson: JSON.stringify([50, Array.from({ length: 25 }, (_, i) => [i * 2, i * 2 + 1])]), expectedJson: "25", displayInput: "50 nodes in 25 pairs", displayExpected: "25" },
    ],
  },
  {
    id: 125,
    slug: "max-island-area",
    difficulty: "medium",
    category: "graphs",
    functionName: "max_island_area",
    title: {
      uz: "Eng katta orol yuzasi",
      ru: "Максимальная площадь острова",
      en: "Maximum Island Area",
    },
    statement: {
      uz: "`1` (quruqlik) va `0` (suv) dan iborat `grid` matritsasi berilgan. 4 yo'nalishda tutashgan eng katta oroldagi kataklar sonini (quruqlik bo'lmasa `0`) qaytaring.",
      ru: "Дана матрица `grid` из `1` и `0`. Верните максимальную площадь (число клеток) одного 4-связного острова (`0`, если суши нет).",
      en: "Given binary `grid` (`1` = land, `0` = water), return the area (cell count) of the largest 4-directionally connected island (`0` if none).",
    },
    constraints: {
      uz: "0 <= rows, cols <= 100",
      ru: "0 <= rows, cols <= 100",
      en: "0 <= rows, cols <= 100",
    },
    starterCode: `from collections import deque

def max_island_area(grid):
    # Track component size during BFS/DFS
    pass
`,
    editorialMeta: {
      patternTag: "grid-max-component-area",
      inspiredConcepts: ["leetcode:max-area-of-island", "algomaster:grid-dfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[0,0,1,0,0],[0,0,1,1,0],[0,1,0,0,0],[0,1,1,1,0]]]", expectedJson: "4", displayInput: "islands of area 3 and 4", displayExpected: "4" },
      { id: "s2", argsJson: "[[[0,0,0],[0,0,0]]]", expectedJson: "0", displayInput: "all water", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[]]", expectedJson: "0", displayInput: "empty grid", displayExpected: "0" },
      { id: "h2", argsJson: "[[[1]]]", expectedJson: "1", displayInput: "single cell", displayExpected: "1" },
      { id: "h3", argsJson: "[[[1,1,1],[1,1,1]]]", expectedJson: "6", displayInput: "all land 2x3", displayExpected: "6" },
      { id: "h4", argsJson: "[[[1,0,1],[0,1,0],[1,0,1]]]", expectedJson: "1", displayInput: "diagonals stay area 1", displayExpected: "1" },
      { id: "h5", argsJson: "[[[1,1,0,1],[0,1,0,1],[0,1,1,1]]]", expectedJson: "8", displayInput: "U-shaped merged island", displayExpected: "8" },
      { id: "h6", argsJson: "[[[1,1,0],[0,0,0],[1,1,1]]]", expectedJson: "3", displayInput: "rectangular 3x3 islands 2 vs 3", displayExpected: "3" },
      { id: "h7", argsJson: "[[[0,1,0,0],[1,1,1,0],[0,1,0,0],[0,0,1,1]]]", expectedJson: "5", displayInput: "plus island area 5 vs 2", displayExpected: "5" },
    ],
  },
  {
    id: 126,
    slug: "rotting-oranges-time",
    difficulty: "medium",
    category: "graphs",
    functionName: "minutes_to_rot",
    title: {
      uz: "Chirigan apelsinlar tarqalish vaqti",
      ru: "Время распространения гнилых апельсинов",
      en: "Rotting Oranges Multi-Source BFS",
    },
    statement: {
      uz: "`grid` matritsasida `0` — bo'sh, `1` — yangi apelsin, `2` — chirigan apelsin. Har daqiqada chirigan apelsinlar 4 yo'nalishdagi qo'shni yangi apelsinlarni chiritadi. Ko'p manbali BFS bilan barchasi chirishi uchun minimal daqiqalarni (yoki yetib bo'lmasa `-1`) qaytaring.",
      ru: "В матрице `grid`: `0` — пусто, `1` — свежий, `2` — гнилой апельсин. Каждую минуту гнилые заражают 4-соседние свежие. Найдите минимальное число минут с помощью многоисточникового BFS (или `-1`, если останутся свежие).",
      en: "In `grid`, `0` = empty, `1` = fresh orange, `2` = rotten orange. Each minute rotten oranges rot 4-adjacent fresh ones. Return the minimum minutes until none remain fresh using multi-source BFS, or `-1` if impossible.",
    },
    constraints: {
      uz: "1 <= rows, cols <= 100",
      ru: "1 <= rows, cols <= 100",
      en: "1 <= rows, cols <= 100",
    },
    starterCode: `from collections import deque

def minutes_to_rot(grid):
    # Enqueue all initial rotten cells (value 2) together
    pass
`,
    editorialMeta: {
      patternTag: "multi-source-bfs-grid",
      inspiredConcepts: ["leetcode:rotting-oranges", "algomaster:multi-source-bfs"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[[[2,1,1],[1,1,0],[0,1,1]]]", expectedJson: "4", displayInput: "single rotten corner", displayExpected: "4" },
      { id: "s2", argsJson: "[[[2,1,1],[0,1,1],[1,0,1]]]", expectedJson: "-1", displayInput: "isolated fresh corner", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[[[0,2]]]", expectedJson: "0", displayInput: "no fresh oranges", displayExpected: "0" },
      { id: "h2", argsJson: "[[[0,0,0]]]", expectedJson: "0", displayInput: "all empty", displayExpected: "0" },
      { id: "h3", argsJson: "[[[1]]]", expectedJson: "-1", displayInput: "single fresh unreachable", displayExpected: "-1" },
      { id: "h4", argsJson: "[[[2,1,1,1,2]]]", expectedJson: "2", displayInput: "two sources meet in middle", displayExpected: "2" },
      { id: "h5", argsJson: "[[[2,1,0,1,2]]]", expectedJson: "1", displayInput: "both ends rot in 1 minute", displayExpected: "1" },
      { id: "h6", argsJson: "[[[2,2],[2,2]]]", expectedJson: "0", displayInput: "already all rotten", displayExpected: "0" },
      { id: "h7", argsJson: "[[[2,1,1,1,1,1]]]", expectedJson: "5", displayInput: "linear chain len 6", displayExpected: "5" },
    ],
  },
  {
    id: 127,
    slug: "course-schedule-check",
    difficulty: "medium",
    category: "graphs",
    functionName: "can_finish_courses",
    title: {
      uz: "Kurslarni yakunlash mumkinmi? (Sikl tekshiruvi)",
      ru: "Можно ли пройти все курсы? (Циклы)",
      en: "Course Schedule Cycle Check",
    },
    statement: {
      uz: "`0` dan `n - 1` gacha `n` ta kurs va `[course, prereq]` juftliklari (`course` dan oldin `prereq` ni o'tish shart) berilgan. Barcha kurslarni tugatish mumkin bo'lsa (grafda sikl bo'lmasa) `True`, aks holda `False` qaytaring.",
      ru: "Даны `n` курсов (`0..n-1`) и зависимости `[course, prereq]` (`prereq` нужен до `course`). Верните `True`, если все курсы можно завершить (нет циклов), иначе `False`.",
      en: "Given `n` courses (`0..n-1`) and prerequisite pairs `[course, prereq]` (`prereq` before `course`), return `True` if every course can be completed (no directed cycle), else `False`.",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= len(prereqs) <= 2*10^4",
      ru: "1 <= n <= 10^4, 0 <= len(prereqs) <= 2*10^4",
      en: "1 <= n <= 10^4, 0 <= len(prereqs) <= 2*10^4",
    },
    starterCode: `from collections import deque

def can_finish_courses(n, prereqs):
    # Kahn's topological sort: check if taken == n
    pass
`,
    editorialMeta: {
      patternTag: "topological-cycle-detection",
      inspiredConcepts: ["leetcode:course-schedule", "algomaster:topological-sort"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[2, [[1, 0]]]", expectedJson: "true", displayInput: "0 -> 1", displayExpected: "True" },
      { id: "s2", argsJson: "[2, [[1, 0], [0, 1]]]", expectedJson: "false", displayInput: "2-node cycle", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[1, []]", expectedJson: "true", displayInput: "single course", displayExpected: "True" },
      { id: "h2", argsJson: "[3, [[0, 0]]]", expectedJson: "false", displayInput: "self dependency cycle", displayExpected: "False" },
      { id: "h3", argsJson: "[4, [[1, 0], [2, 1], [3, 2]]]", expectedJson: "true", displayInput: "linear DAG", displayExpected: "True" },
      { id: "h4", argsJson: "[4, [[1, 0], [2, 1], [0, 2]]]", expectedJson: "false", displayInput: "3-cycle plus isolated node", displayExpected: "False" },
      { id: "h5", argsJson: "[5, [[1, 0], [2, 0], [3, 1], [3, 2], [4, 3]]]", expectedJson: "true", displayInput: "diamond DAG", displayExpected: "True" },
      { id: "h6", argsJson: "[5, [[1, 0], [2, 1], [4, 3], [3, 4]]]", expectedJson: "false", displayInput: "disconnected cycle", displayExpected: "False" },
      { id: "h7", argsJson: "[4, [[2, 0], [2, 0], [3, 2]]]", expectedJson: "true", displayInput: "duplicate dependency edge", displayExpected: "True" },
    ],
  },
  {
    id: 128,
    slug: "course-order-kahn",
    difficulty: "medium",
    category: "graphs",
    functionName: "find_course_order",
    title: {
      uz: "Kurslarni o'tish tartibi (leksikografik Kahn)",
      ru: "Порядок прохождения курсов (Кан)",
      en: "Lexicographical Topological Course Order",
    },
    statement: {
      uz: "`n` ta kurs (`0..n-1`) va `[course, prereq]` juftliklari berilgan. Min-uyumli Kahn algoritmi bilan leksikografik eng kichik topologik tartibni qaytaring (sikl bo'lsa `[]`).",
      ru: "Даны `n` курсов (`0..n-1`) и зависимости `[course, prereq]`. С помощью алгоритма Кана с мин-кучей верните лексикографически наименьший топологический порядок (или `[]` при цикле).",
      en: "Given `n` courses (`0..n-1`) and prerequisite pairs `[course, prereq]`, return the lexicographically smallest valid topological ordering using min-heap Kahn's algorithm (`[]` if cyclic).",
    },
    constraints: {
      uz: "0 <= n <= 10^4, 0 <= len(prereqs) <= 2*10^4",
      ru: "0 <= n <= 10^4, 0 <= len(prereqs) <= 2*10^4",
      en: "0 <= n <= 10^4, 0 <= len(prereqs) <= 2*10^4",
    },
    starterCode: `import heapq

def find_course_order(n, prereqs):
    # Use a min-heap of 0-indegree nodes for deterministic smallest order
    pass
`,
    editorialMeta: {
      patternTag: "kahn-min-heap-toposort",
      inspiredConcepts: ["leetcode:course-schedule-ii", "cses:course-schedule"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4, [[1, 0], [2, 0], [3, 1], [3, 2]]]", expectedJson: "[0, 1, 2, 3]", displayInput: "diamond DAG", displayExpected: "[0, 1, 2, 3]" },
      { id: "s2", argsJson: "[2, [[1, 0], [0, 1]]]", expectedJson: "[]", displayInput: "2-node cycle", displayExpected: "[]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[0, []]", expectedJson: "[]", displayInput: "empty graph", displayExpected: "[]" },
      { id: "h2", argsJson: "[3, []]", expectedJson: "[0, 1, 2]", displayInput: "independent courses", displayExpected: "[0, 1, 2]" },
      { id: "h3", argsJson: "[4, [[0, 3], [1, 2]]]", expectedJson: "[2, 1, 3, 0]", displayInput: "lex smallest chooses 1 before 3", displayExpected: "[2, 1, 3, 0]" },
      { id: "h4", argsJson: "[3, [[0, 2], [1, 0]]]", expectedJson: "[2, 0, 1]", displayInput: "reversed chain", displayExpected: "[2, 0, 1]" },
      { id: "h5", argsJson: "[3, [[0, 1], [1, 2], [2, 0]]]", expectedJson: "[]", displayInput: "3-cycle returns []", displayExpected: "[]" },
      { id: "h6", argsJson: "[5, [[4, 0], [2, 4], [3, 1]]]", expectedJson: "[0, 1, 3, 4, 2]", displayInput: "two components interleaved", displayExpected: "[0, 1, 3, 4, 2]" },
      { id: "h7", argsJson: "[1, [[0, 0]]]", expectedJson: "[]", displayInput: "self-loop", displayExpected: "[]" },
    ],
  },
  {
    id: 129,
    slug: "bipartite-graph-check",
    difficulty: "medium",
    category: "graphs",
    functionName: "is_bipartite",
    title: {
      uz: "Graf ikki bo'laklimi (Bipartite)?",
      ru: "Является ли граф двудольным?",
      en: "Is Graph Bipartite?",
    },
    statement: {
      uz: "`0` dan `n - 1` gacha tugunlar va yo'naltirilmagan `edges` berilgan. Har bir qirraning uchlari ikki xil rangda bo'ladigan qilib grafni 2 rangga bo'yash mumkin bo'lsa `True`, aks holda `False` qaytaring.",
      ru: "Дан неориентированный граф на вершинах `0..n-1` со списком рёбер `edges`. Верните `True`, если его можно раскрасить в 2 цвета без конфликтов на рёбрах.",
      en: "Given an undirected graph on vertices `0..n-1` with edge list `edges`, return `True` if it can be 2-colored so every edge connects vertices of opposite colors.",
    },
    constraints: {
      uz: "0 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      ru: "0 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      en: "0 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
    },
    starterCode: `from collections import deque

def is_bipartite(n, edges):
    # BFS 2-coloring across every unvisited component
    pass
`,
    editorialMeta: {
      patternTag: "graph-bfs-2-coloring",
      inspiredConcepts: ["leetcode:is-graph-bipartite", "cses:building-teams"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4, [[0, 1], [1, 2], [2, 3], [3, 0]]]", expectedJson: "true", displayInput: "4-cycle (even)", displayExpected: "True" },
      { id: "s2", argsJson: "[3, [[0, 1], [1, 2], [2, 0]]]", expectedJson: "false", displayInput: "triangle (odd cycle)", displayExpected: "False" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[0, []]", expectedJson: "true", displayInput: "empty graph", displayExpected: "True" },
      { id: "h2", argsJson: "[4, []]", expectedJson: "true", displayInput: "isolated vertices", displayExpected: "True" },
      { id: "h3", argsJson: "[5, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]]]", expectedJson: "false", displayInput: "5-cycle odd", displayExpected: "False" },
      { id: "h4", argsJson: "[6, [[0, 1], [2, 3], [3, 4], [4, 2]]]", expectedJson: "false", displayInput: "odd cycle in second component", displayExpected: "False" },
      { id: "h5", argsJson: "[2, [[0, 0]]]", expectedJson: "false", displayInput: "self-loop cannot be 2-colored", displayExpected: "False" },
      { id: "h6", argsJson: "[6, [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [2, 5]]]", expectedJson: "true", displayInput: "bipartite subsets {0,1,2} vs {3,4,5}", displayExpected: "True" },
      { id: "h7", argsJson: "[6, [[0, 1], [1, 2], [2, 0], [3, 4]]]", expectedJson: "false", displayInput: "disconnected triangle", displayExpected: "False" },
    ],
  },
  {
    id: 130,
    slug: "redundant-edge-dsu",
    difficulty: "medium",
    category: "graphs",
    functionName: "find_redundant_edge",
    title: {
      uz: "Sikl hosil qiluvchi ortiqcha qirra (DSU)",
      ru: "Лишнее ребро, создающее цикл (DSU)",
      en: "Redundant Connection Edge (Union-Find)",
    },
    statement: {
      uz: "`1` dan `n` gacha tugunlardan iborat daraxtga bitta qo'shimcha qirra qo'shilgan (`edges`, uzunligi `n`). Union-Find (DSU) yordamida sikl hosil qiladigan oxirgi (yagona birlashtira olmaydigan) qirrani qaytaring.",
      ru: "К дереву на вершинах `1..n` добавили одно лишнее ребро (`edges` длины `n`). С помощью DSU (Union-Find) найдите ребро, замыкающее цикл.",
      en: "A tree on nodes `1..n` has one extra edge added (`len(edges) == n`). Using Disjoint Set Union (Union-Find), return the edge that creates a cycle.",
    },
    constraints: {
      uz: "3 <= n <= 10^4, len(edges) == n",
      ru: "3 <= n <= 10^4, len(edges) == n",
      en: "3 <= n <= 10^4, len(edges) == n",
    },
    starterCode: `def find_redundant_edge(n, edges):
    # Path compression + union by rank
    pass
`,
    editorialMeta: {
      patternTag: "dsu-redundant-cycle-edge",
      inspiredConcepts: ["leetcode:redundant-connection", "algomaster:union-find"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[3, [[1, 2], [1, 3], [2, 3]]]", expectedJson: "[2, 3]", displayInput: "n=3, [[1,2],[1,3],[2,3]]", displayExpected: "[2, 3]" },
      { id: "s2", argsJson: "[5, [[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]]", expectedJson: "[1, 4]", displayInput: "n=5, cycle closes at [1,4]", displayExpected: "[1, 4]" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[4, [[1, 2], [2, 3], [3, 1], [3, 4]]]", expectedJson: "[3, 1]", displayInput: "cycle closes before final edge", displayExpected: "[3, 1]" },
      { id: "h2", argsJson: "[4, [[1, 4], [1, 2], [2, 3], [3, 4]]]", expectedJson: "[3, 4]", displayInput: "4-cycle last edge", displayExpected: "[3, 4]" },
      { id: "h3", argsJson: "[6, [[1, 2], [3, 4], [5, 6], [2, 3], [4, 5], [1, 6]]]", expectedJson: "[1, 6]", displayInput: "long chain closed into cycle", displayExpected: "[1, 6]" },
      { id: "h4", argsJson: "[5, [[1, 5], [2, 5], [3, 5], [4, 5], [2, 3]]]", expectedJson: "[2, 3]", displayInput: "star plus chord", displayExpected: "[2, 3]" },
      { id: "h5", argsJson: "[4, [[2, 4], [1, 3], [1, 2], [3, 4]]]", expectedJson: "[3, 4]", displayInput: "unordered input edges", displayExpected: "[3, 4]" },
      { id: "h6", argsJson: "[5, [[1, 2], [2, 4], [3, 4], [1, 3], [4, 5]]]", expectedJson: "[1, 3]", displayInput: "internal square chord", displayExpected: "[1, 3]" },
      { id: "h7", argsJson: "[6, [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [2, 5]]]", expectedJson: "[2, 5]", displayInput: "shortcut chord across path", displayExpected: "[2, 5]" },
    ],
  },
  {
    id: 131,
    slug: "network-delay-dijkstra",
    difficulty: "medium",
    category: "graphs",
    functionName: "network_delay_time",
    title: {
      uz: "Tarmoq signal kechikishi (Dijkstra)",
      ru: "Время задержки сигнала в сети (Дейкстра)",
      en: "Network Signal Delay (Dijkstra)",
    },
    statement: {
      uz: "`1..n` tugunli yo'naltirilgan va nomanfiy vaznli `times` (`[u, v, w]`) qirralari hamda manba `src` berilgan. Dijkstra algoritmi bilan barcha tugunlarga signal yetib borishi uchun minimal vaqtni (agar birortasiga yetmasa `-1`) qaytaring.",
      ru: "Дан ориентированный граф `1..n` с неотрицательными весами `times` (`[u, v, w]`) и источник `src`. С помощью алгоритма Дейкстры найдите минимальное время доставки сигнала ко всем вершинам (или `-1`, если не все достижимы).",
      en: "Given directed non-negative weighted edges `times` (`[u, v, w]`) over nodes `1..n` and source `src`, return the minimum time for a signal from `src` to reach every node using Dijkstra's algorithm (`-1` if any node is unreachable).",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= w <= 10^5",
      ru: "1 <= n <= 10^4, 0 <= w <= 10^5",
      en: "1 <= n <= 10^4, 0 <= w <= 10^5",
    },
    starterCode: `import heapq

def network_delay_time(n, times, src):
    # Dijkstra with min-heap skipping stale entries
    pass
`,
    editorialMeta: {
      patternTag: "dijkstra-shortest-path",
      inspiredConcepts: ["leetcode:network-delay-time", "cses:shortest-routes-i"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4, [[2, 1, 1], [2, 3, 1], [3, 4, 1]], 2]", expectedJson: "2", displayInput: "n=4, src=2", displayExpected: "2" },
      { id: "s2", argsJson: "[2, [[1, 2, 1]], 2]", expectedJson: "-1", displayInput: "node 1 unreachable", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[1, [], 1]", expectedJson: "0", displayInput: "single node delay 0", displayExpected: "0" },
      { id: "h2", argsJson: "[3, [[1, 2, 10], [1, 3, 2], [3, 2, 3]], 1]", expectedJson: "5", displayInput: "indirect route faster (2+3 < 10)", displayExpected: "5" },
      { id: "h3", argsJson: "[3, [[1, 2, 0], [2, 3, 0]], 1]", expectedJson: "0", displayInput: "zero weight edges", displayExpected: "0" },
      { id: "h4", argsJson: "[4, [[1, 2, 5], [1, 2, 2], [2, 3, 1], [3, 4, 4]], 1]", expectedJson: "7", displayInput: "parallel edge picks weight 2", displayExpected: "7" },
      { id: "h5", argsJson: "[4, [[1, 2, 1], [2, 1, 1], [3, 4, 1]], 1]", expectedJson: "-1", displayInput: "disconnected component", displayExpected: "-1" },
      { id: "h6", argsJson: "[5, [[1, 2, 3], [2, 3, 4], [1, 3, 10], [3, 4, 1], [4, 5, 2]], 1]", expectedJson: "10", displayInput: "multi-hop relaxation", displayExpected: "10" },
      { id: "h7", argsJson: "[3, [[1, 2, 4], [2, 3, 4], [3, 1, 1]], 1]", expectedJson: "8", displayInput: "directed cycle", displayExpected: "8" },
    ],
  },
  {
    id: 132,
    slug: "cheapest-flights-k-stops",
    difficulty: "hard",
    category: "graphs",
    functionName: "cheapest_flight_price",
    title: {
      uz: "Ko'pi bilan K ta to'xtashli eng arzon parvoz",
      ru: "Самый дешёвый рейс с не более K пересадками",
      en: "Cheapest Flight Within K Stops",
    },
    statement: {
      uz: "`0..n-1` shaharlari va yo'naltirilgan `flights` (`[u, v, price]`) berilgan. `src` dan `dst` ga ko'pi bilan `k` ta oraliq to'xtash (ya'ni `k + 1` ta parvoz) bilan borishning minimal narxini Bellman-Ford usuli bilan toping; imkoni bo'lmasa `-1` qaytaring.",
      ru: "Даны города `0..n-1` и рейсы `[u, v, price]`. Найдите минимальную стоимость пути из `src` в `dst` не более чем с `k` промежуточными пересадками (не более `k + 1` рёбер) модификацией Беллмана–Форда (или `-1`).",
      en: "Given directed `flights` (`[u, v, price]`) over cities `0..n-1`, return the minimum price from `src` to `dst` using at most `k` intermediate stops (at most `k + 1` edges) via Bellman-Ford, or `-1` if unreachable.",
    },
    constraints: {
      uz: "1 <= n <= 500, 0 <= k < n, 0 <= price <= 10^5",
      ru: "1 <= n <= 500, 0 <= k < n, 0 <= price <= 10^5",
      en: "1 <= n <= 500, 0 <= k < n, 0 <= price <= 10^5",
    },
    starterCode: `def cheapest_flight_price(n, flights, src, dst, k):
    # Relax edges exactly k + 1 rounds using a snapshot copy each round
    pass
`,
    editorialMeta: {
      patternTag: "bounded-bellman-ford",
      inspiredConcepts: ["leetcode:cheapest-flights-within-k-stops", "algomaster:bellman-ford"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1]", expectedJson: "700", displayInput: "k=1 forces 0->1->3 (700)", displayExpected: "700" },
      { id: "s2", argsJson: "[4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 2]", expectedJson: "400", displayInput: "k=2 allows 0->1->2->3 (400)", displayExpected: "400" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[3, [[0,1,100],[1,2,100],[0,2,500]], 0, 2, 0]", expectedJson: "500", displayInput: "k=0 direct only", displayExpected: "500" },
      { id: "h2", argsJson: "[3, [[0,1,100],[1,2,100]], 0, 2, 0]", expectedJson: "-1", displayInput: "not enough stops", displayExpected: "-1" },
      { id: "h3", argsJson: "[3, [], 0, 0, 1]", expectedJson: "0", displayInput: "src equals dst", displayExpected: "0" },
      { id: "h4", argsJson: "[4, [[0,1,1],[0,2,5],[1,2,1],[2,3,1]], 0, 3, 1]", expectedJson: "6", displayInput: "snapshot prevents 2-stop chain", displayExpected: "6" },
      { id: "h5", argsJson: "[5, [[0,1,10],[1,2,10],[2,3,10],[3,4,10]], 0, 4, 2]", expectedJson: "-1", displayInput: "needs 3 stops, only 2 allowed", displayExpected: "-1" },
      { id: "h6", argsJson: "[5, [[0,1,10],[1,2,10],[2,3,10],[3,4,10]], 0, 4, 3]", expectedJson: "40", displayInput: "exact k=3 stops works", displayExpected: "40" },
      { id: "h7", argsJson: "[3, [[0,1,100],[0,2,200]], 1, 2, 2]", expectedJson: "-1", displayInput: "unreachable destination", displayExpected: "-1" },
    ],
  },
  {
    id: 133,
    slug: "mst-minimum-cable-cost",
    difficulty: "hard",
    category: "graphs",
    functionName: "min_spanning_cost",
    title: {
      uz: "Minimal qamrovchi daraxt qiymati (Kruskal MST)",
      ru: "Минимальная стоимость остовного дерева (Крускал)",
      en: "Minimum Spanning Tree Cost (Kruskal)",
    },
    statement: {
      uz: "`0..n-1` tugunli yo'naltirilmagan vaznli graf `edges` (`[u, v, w]`) berilgan. Kruskal algoritmi va Union-Find (DSU) yordamida barcha tugunlarni bog'lovchi minimal umumiy qirra vaznini toping (graf bog'lanmagan bo'lsa `-1`).",
      ru: "Дан неориентированный взвешенный граф `0..n-1` с рёбрами `[u, v, w]`. Найдите вес минимального остовного дерева алгоритмом Крускала и DSU (или `-1`, если граф несвязен).",
      en: "Given an undirected weighted graph on nodes `0..n-1` with edges `[u, v, w]`, return the total weight of its Minimum Spanning Tree using Kruskal's algorithm and Union-Find (`-1` if disconnected).",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      ru: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      en: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
    },
    starterCode: `def min_spanning_cost(n, edges):
    # Sort edges by weight ascending and merge components with DSU
    pass
`,
    editorialMeta: {
      patternTag: "kruskal-mst-dsu",
      inspiredConcepts: ["cses:road-reparation", "algomaster:mst-kruskal"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4, [[0,1,1],[0,2,4],[1,2,2],[2,3,3],[1,3,5]]]", expectedJson: "6", displayInput: "n=4, MST = 1+2+3 = 6", displayExpected: "6" },
      { id: "s2", argsJson: "[4, [[0,1,5],[2,3,2]]]", expectedJson: "-1", displayInput: "disconnected graph", displayExpected: "-1" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[1, []]", expectedJson: "0", displayInput: "single vertex cost 0", displayExpected: "0" },
      { id: "h2", argsJson: "[2, []]", expectedJson: "-1", displayInput: "two isolated nodes", displayExpected: "-1" },
      { id: "h3", argsJson: "[3, [[0,1,5],[1,2,5],[0,2,5]]]", expectedJson: "10", displayInput: "equal weight triangle", displayExpected: "10" },
      { id: "h4", argsJson: "[4, [[0,1,1],[1,2,1],[2,0,1],[2,3,10]]]", expectedJson: "12", displayInput: "skips cycle edge, takes bridge", displayExpected: "12" },
      { id: "h5", argsJson: "[4, [[0,1,10],[0,1,3],[1,2,4],[2,3,2],[0,3,8]]]", expectedJson: "9", displayInput: "parallel edge picks 3", displayExpected: "9" },
      { id: "h6", argsJson: "[5, [[0,1,2],[1,2,3],[0,3,6],[1,3,8],[1,4,5],[2,4,7],[3,4,9]]]", expectedJson: "16", displayInput: "classic 5-node MST (2+3+5+6)", displayExpected: "16" },
      { id: "h7", argsJson: "[3, [[0,1,-4],[1,2,3],[0,2,2]]]", expectedJson: "-2", displayInput: "negative edge weights (-4+2)", displayExpected: "-2" },
    ],
  },
  {
    id: 134,
    slug: "word-ladder-length",
    difficulty: "hard",
    category: "graphs",
    functionName: "shortest_word_ladder",
    title: {
      uz: "Eng qisqa so'z zanjiri (BFS)",
      ru: "Кратчайшая цепочка слов (BFS)",
      en: "Shortest Word Transformation Ladder",
    },
    statement: {
      uz: "`begin`, `end` so'zlari va teng uzunlikdagi so'zlar lug'ati `words` berilgan. Har qadamda faqat bitta harfni o'zgartirib va faqat lug'atdagi so'zlar orqali `begin` dan `end` ga o'tuvchi eng qisqa zanjirdagi so'zlar sonini qaytaring (`end` ga yetib bo'lmasa `0`).",
      ru: "Даны слова `begin`, `end` и словарь `words` той же длины. За один шаг можно заменить ровно одну букву на слово из словаря. Верните число слов в кратчайшей цепочке от `begin` до `end` (`0`, если путь невозможен).",
      en: "Given `begin`, `end`, and dictionary `words` of equal length, each move changes one letter to produce another word in `words`. Return the number of words in the shortest transformation sequence from `begin` to `end`, or `0` if unreachable.",
    },
    constraints: {
      uz: "1 <= len(begin) == len(end) <= 10, 0 <= len(words) <= 5000",
      ru: "1 <= len(begin) == len(end) <= 10, 0 <= len(words) <= 5000",
      en: "1 <= len(begin) == len(end) <= 10, 0 <= len(words) <= 5000",
    },
    starterCode: `from collections import defaultdict, deque

def shortest_word_ladder(begin, end, words):
    # Group words by wildcard patterns (e.g. h*t) for fast BFS
    pass
`,
    editorialMeta: {
      patternTag: "implicit-graph-bfs-patterns",
      inspiredConcepts: ["leetcode:word-ladder", "algomaster:bfs-shortest-path"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: '["hit", "cog", ["hot","dot","dog","lot","log","cog"]]', expectedJson: "5", displayInput: "hit->hot->dot->dog->cog", displayExpected: "5" },
      { id: "s2", argsJson: '["hit", "cog", ["hot","dot","dog","lot","log"]]', expectedJson: "0", displayInput: "end missing from dictionary", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: '["a", "c", ["a", "b", "c"]]', expectedJson: "2", displayInput: "single letter jump", displayExpected: "2" },
      { id: "h2", argsJson: '["cat", "cat", ["cat"]]', expectedJson: "1", displayInput: "begin equals end", displayExpected: "1" },
      { id: "h3", argsJson: '["cold", "warm", ["cord","card","ward","warm"]]', expectedJson: "5", displayInput: "4-letter ladder", displayExpected: "5" },
      { id: "h4", argsJson: '["abc", "xyz", ["abd", "abf", "xyz"]]', expectedJson: "0", displayInput: "disconnected target", displayExpected: "0" },
      { id: "h5", argsJson: '["hit", "hot", ["hot"]]', expectedJson: "2", displayInput: "one-step transformation", displayExpected: "2" },
      { id: "h6", argsJson: '["lead", "gold", ["load","goad","gold","lend","lost"]]', expectedJson: "4", displayInput: "lead->load->goad->gold", displayExpected: "4" },
      { id: "h7", argsJson: '["game", "thee", ["fame","came","tale","tame","thee"]]', expectedJson: "0", displayInput: "missing bridge word", displayExpected: "0" },
    ],
  },
  {
    id: 135,
    slug: "critical-network-bridges",
    difficulty: "hard",
    category: "graphs",
    functionName: "count_critical_bridges",
    title: {
      uz: "Grafdagi muhim ko'priklar soni (Tarjan)",
      ru: "Количество мостов в графе (Тарьян)",
      en: "Count Critical Bridges (Tarjan)",
    },
    statement: {
      uz: "`0..n-1` tugunli yo'naltirilmagan graf `edges` berilgan. Olib tashlanganda o'z komponentini bo'laklarga ajratadigan qirralar «ko'prik» (bridge) deyiladi. Tarjan algoritmi (`tin`, `low`) yordamida ko'priklar sonini `O(V + E)` vaqtda toping.",
      ru: "Дан неориентированный граф `0..n-1` с рёбрами `edges`. Ребро называется мостом, если его удаление увеличивает число компонент связности. Найдите количество мостов алгоритмом Тарьяна (`tin`, `low`) за `O(V + E)`.",
      en: "Given an undirected graph on `0..n-1` with edges `edges`, a bridge is an edge whose removal disconnects its component. Count all bridges in `O(V + E)` time using Tarjan's discovery/low-link algorithm.",
    },
    constraints: {
      uz: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      ru: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
      en: "1 <= n <= 10^4, 0 <= len(edges) <= 2*10^4",
    },
    starterCode: `def count_critical_bridges(n, edges):
    # Tarjan's DFS: edge (u, v) is a bridge iff low[v] > tin[u]
    pass
`,
    editorialMeta: {
      patternTag: "tarjan-bridges-lowlink",
      inspiredConcepts: ["leetcode:critical-connections-in-a-network", "algomaster:tarjan-bridges"],
      authorVerifiedAt: "2026-12-24",
    },
    sampleCases: [
      { id: "s1", argsJson: "[4, [[0,1],[1,2],[2,0],[1,3]]]", expectedJson: "1", displayInput: "triangle + bridge [1,3]", displayExpected: "1" },
      { id: "s2", argsJson: "[4, [[0,1],[1,2],[2,3],[3,0]]]", expectedJson: "0", displayInput: "4-cycle has no bridges", displayExpected: "0" },
    ],
    hiddenCases: [
      { id: "h1", argsJson: "[2, [[0,1]]]", expectedJson: "1", displayInput: "single edge is bridge", displayExpected: "1" },
      { id: "h2", argsJson: "[5, [[0,1],[1,2],[2,3],[3,4]]]", expectedJson: "4", displayInput: "tree has n-1 bridges", displayExpected: "4" },
      { id: "h3", argsJson: "[6, [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[2,3]]]", expectedJson: "1", displayInput: "barbell graph 1 bridge", displayExpected: "1" },
      { id: "h4", argsJson: "[4, []]", expectedJson: "0", displayInput: "isolated nodes", displayExpected: "0" },
      { id: "h5", argsJson: "[6, [[0,1],[1,2],[2,0],[3,4]]]", expectedJson: "1", displayInput: "disconnected triangle + single edge", displayExpected: "1" },
      { id: "h6", argsJson: "[5, [[0,1],[1,2],[2,0],[2,3],[3,4],[4,2]]]", expectedJson: "0", displayInput: "figure-eight two cycles", displayExpected: "0" },
      { id: "h7", argsJson: "[7, [[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,6],[6,4]]]", expectedJson: "2", displayInput: "two triangles linked by 2-edge path", displayExpected: "2" },
    ],
  },
];
