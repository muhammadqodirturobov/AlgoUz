import type { ProblemStudyGuide } from "./types";

export const GRAPHS_STUDY_GUIDES: Record<string, ProblemStudyGuide> = {
  "find-town-judge": {
    slug: "find-town-judge",
    intuition: {
      uz: "Hakam uchun `indegree == n - 1` va `outdegree == 0` bo'ladi, demak `indegree - outdegree == n - 1` yagona shart sifatida yetarli.",
      ru: "Для судьи `indegree = n - 1` и `outdegree = 0`, что равносильно `indegree - outdegree == n - 1`.",
      en: "A node can reach `indegree - outdegree == n - 1` iff every other person trusts it and it trusts nobody.",
    },
    bruteForce: {
      title: { uz: "Ikki alohida massiv (`indeg`, `outdeg`)", ru: "Два массива степеней", en: "Separate In/Out Arrays" },
      summary: { uz: "Kirish va chiqish darajalarini alohida hisoblab tekshiramiz.", ru: "Считаем `indeg` и `outdeg` отдельно.", en: "Count `indeg` and `outdeg` separately." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      complexityNote: { uz: "Tushunishga juda oson.", ru: "Максимально наглядно.", en: "Very readable and direct." },
      code: `def find_town_trust_node(n, trust):
    indeg = [0] * (n + 1)
    outdeg = [0] * (n + 1)
    for a, b in trust:
        outdeg[a] += 1
        indeg[b] += 1
    for p in range(1, n + 1):
        if indeg[p] == n - 1 and outdeg[p] == 0:
            return p
    return -1`,
    },
    optimal: {
      title: { uz: "Bitta balans massivi", ru: "Один массив баланса", en: "Single Net-Score Array" },
      summary: { uz: "`score[a] -= 1, score[b] += 1` bilan xotira ikki barobar kamayadi.", ru: "Считаем разницу `indeg - outdeg` в одном массиве.", en: "Halves memory using net balance `indeg - outdeg`." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V)",
      complexityNote: { uz: "Bitta o'tish.", ru: "Один проход по рёбрам.", en: "Single linear pass over edges." },
      code: `def find_town_trust_node(n, trust):
    score = [0] * (n + 1)
    for a, b in trust:
        score[a] -= 1
        score[b] += 1
    for p in range(1, n + 1):
        if score[p] == n - 1:
            return p
    return -1`,
    },
    edgeCases: [
      { uz: "`n == 1, trust == [] -> 1`.", ru: "`n == 1, trust == [] -> 1`.", en: "A lone citizen with no edges is the judge (`1`)." },
      { uz: "Hakam boshqaga ishonsa (`[3, 1]`) -> `-1`.", ru: "Если кандидат сам доверяет кому-то -> `-1`.", en: "Any outgoing edge disqualifies a candidate." },
    ],
    commonMistakes: [
      { uz: "0-indeks bilan 1-indeksli shaxslarni adashtirish.", ru: "Перепутать индексацию `1..n` и `0..n-1`.", en: "Allocating size `n` instead of `n + 1` for `1..n` labels." },
      { uz: "Faqat `indeg[p] == n - 1` ni tekshirib `outdeg[p] == 0` ni unutish.", ru: "Забыть проверку `outdeg == 0`.", en: "Checking only `indeg == n - 1` without `outdeg == 0`." },
    ],
    relatedSlugs: ["course-schedule-check", "valid-graph-path"],
  },
  "valid-graph-path": {
    slug: "valid-graph-path",
    intuition: {
      uz: "Qo'shnilik ro'yxatini tuzib, `src` dan BFS/DFS boshlaymiz. `visited` to'plami sikllardan cheksiz aylanishni oldini oladi.",
      ru: "Строим список смежности и запускаем BFS/DFS от `src` с множеством `visited`.",
      en: "Build an adjacency list and run BFS/DFS from `src`, tracking visited nodes to skip cycles.",
    },
    bruteForce: {
      title: { uz: "Iterativ DFS (stek)", ru: "Итеративный DFS (стек)", en: "Iterative Stack DFS" },
      summary: { uz: "Stek orqali chuqurlik bo'yicha `dst` ni qidiramiz.", ru: "Поиск в глубину со стеком.", en: "Explore depth-first with an explicit stack." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Rekursiya chegarasisiz xavfsiz.", ru: "Без переполнения стека рекурсии.", en: "Safe on deep chains." },
      code: `def has_graph_path(n, edges, src, dst):
    if src == dst:
        return True
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = {src}
    stack = [src]
    while stack:
        u = stack.pop()
        for v in adj[u]:
            if v == dst:
                return True
            if v not in seen:
                seen.add(v)
                stack.append(v)
    return False`,
    },
    optimal: {
      title: { uz: "BFS (`deque`)", ru: "BFS (`deque`)", en: "Breadth-First Search" },
      summary: { uz: "Eng yaqin qatlamlardan boshlab `dst` ga yetishni tekshiradi.", ru: "Поуровневый поиск с `deque`.", en: "Level-order BFS exits early when `dst` is reached." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Har bir tugun va qirra ko'pi bilan bir marta ko'riladi.", ru: "Каждый узел и ребро обрабатываются один раз.", en: "Visits each vertex and edge at most once." },
      code: `from collections import deque

def has_graph_path(n, edges, src, dst):
    if src == dst:
        return True
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = {src}
    q = deque([src])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v == dst:
                return True
            if v not in seen:
                seen.add(v)
                q.append(v)
    return False`,
    },
    edgeCases: [
      { uz: "`src == dst` va bo'sh `edges` -> `True`.", ru: "`src == dst` без рёбер -> `True`.", en: "`src == dst` is always reachable." },
      { uz: "Bog'lanmagan komponentlar va o'z-o'ziga ilgaklar.", ru: "Несвязные компоненты и петли.", en: "Disconnected components and self-loops." },
    ],
    commonMistakes: [
      { uz: "Qirrani faqat bir yo'nalishda (`adj[u].append(v)`) qo'shish.", ru: "Добавить только одно направление для неориентированного графа.", en: "Forgetting the reverse edge `adj[v].append(u)`." },
      { uz: "`visited` ga qo'shishni `pop` paytida bajarib takroriy navbat yaratish.", ru: "Помечать `visited` слишком поздно (при извлечении).", en: "Marking visited on pop instead of enqueue duplicates work." },
    ],
    relatedSlugs: ["connected-components-count", "bipartite-graph-check"],
  },
  "flood-fill-canvas": {
    slug: "flood-fill-canvas",
    intuition: {
      uz: "Boshlang'ich katak rangi `orig` ni eslab qolib, unga 4 yo'nalishda tutashgan barcha `orig` kataklarni `color` ga bo'yaymiz. `orig == color` bo'lsa darhol qaytamiz.",
      ru: "Запоминаем исходный цвет `orig` и заливаем всю 4-связную область в `color`. При `orig == color` выходим сразу.",
      en: "Save `orig = grid[sr][sc]` and BFS/DFS over matching 4-neighbors to repaint them `color`, returning early if `orig == color`.",
    },
    bruteForce: {
      title: { uz: "Rekursiv DFS", ru: "Рекурсивный DFS", en: "Recursive DFS Fill" },
      summary: { uz: "4 yo'nalishga rekursiv bo'yab chiqadi.", ru: "Рекурсивная заливка.", en: "Recursive 4-direction fill." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Katta bir rangli to'rda stek chuqurlashadi.", ru: "На большой сетке растёт стек вызовов.", en: "Deep recursion on large monochrome grids." },
      code: `def flood_fill_grid(grid, sr, sc, color):
    res = [row[:] for row in grid]
    orig = res[sr][sc]
    if orig == color:
        return res
    R, C = len(res), len(res[0])
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or res[r][c] != orig:
            return
        res[r][c] = color
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    dfs(sr, sc)
    return res`,
    },
    optimal: {
      title: { uz: "Iterativ BFS (`deque`)", ru: "Итеративный BFS (`deque`)", en: "Iterative BFS Fill" },
      summary: { uz: "Rekursiya limitisiz xavfsiz to'ldiradi.", ru: "Безопасна при любых размерах сетки.", en: "Avoids recursion limits on large canvases." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Har bir katak ko'pi bilan bir marta bo'yaladi.", ru: "Каждая клетка красится максимум раз.", en: "Each cell is repainted at most once." },
      code: `from collections import deque

def flood_fill_grid(grid, sr, sc, color):
    res = [row[:] for row in grid]
    orig = res[sr][sc]
    if orig == color:
        return res
    R, C = len(res), len(res[0])
    res[sr][sc] = color
    q = deque([(sr, sc)])
    while q:
        r, c = q.popleft()
        for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < R and 0 <= nc < C and res[nr][nc] == orig:
                res[nr][nc] = color
                q.append((nr, nc))
    return res`,
    },
    edgeCases: [
      { uz: "`orig == color` bo'lganda cheksiz sikldan qochish.", ru: "Если `orig == color`, ничего не делаем.", en: "Must guard `orig == color` to avoid infinite loops." },
      { uz: "Diagonal kataklar bir-biriga ulanmagan.", ru: "Диагонали не считаются соседними.", en: "Diagonally touching cells stay untouched." },
    ],
    commonMistakes: [
      { uz: "`if orig == color: return res` shartini unutish.", ru: "Забыть проверку совпадения цветов.", en: "Missing the `orig == color` guard loops forever." },
      { uz: "Chegara tekshiruvida `<= R` yozib `IndexError` olish.", ru: "Ошибка границ `<= R` вместо `< R`.", en: "Off-by-one `nr <= R` causes `IndexError`." },
    ],
    relatedSlugs: ["island-count-grid", "rotting-oranges-time"],
  },
  "island-count-grid": {
    slug: "island-count-grid",
    intuition: {
      uz: "To'rning har bir ko'rilmagan `1` katagi bitta yangi orolni boshlaydi; BFS bilan shu orolning barcha kataklarini cho'ktirib (`0` qilib) chiqamiz.",
      ru: "Каждая встреченная `1` открывает новый остров; BFS обнуляет все его клетки за один проход.",
      en: "Each unvisited `1` cell seeds a BFS that clears the entire island so it is counted exactly once.",
    },
    bruteForce: {
      title: { uz: "Alohida `visited` to'plamli DFS", ru: "DFS с множеством `visited`", en: "DFS with Visited Set" },
      summary: { uz: "Kirish `grid` ni o'zgartirmasdan `visited` da belgilaymiz.", ru: "Не изменяет исходную матрицу.", en: "Leaves input unmodified using a `visited` set." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Toza, lekin `visited` set xotirasi ko'proq.", ru: "Больше накладных расходов на `set`.", en: "Slightly higher hash-set overhead." },
      code: `def count_islands(grid):
    if not grid or not grid[0]:
        return 0
    R, C = len(grid), len(grid[0])
    seen = set()
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or grid[r][c] == 0 or (r, c) in seen:
            return
        seen.add((r, c))
        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)
    cnt = 0
    for r in range(R):
        for c in range(C):
            if grid[r][c] == 1 and (r, c) not in seen:
                cnt += 1
                dfs(r, c)
    return cnt`,
    },
    optimal: {
      title: { uz: "Iterativ BFS (nusxa ustida)", ru: "Итеративный BFS (на копии)", en: "Iterative BFS Flood" },
      summary: { uz: "Rekursiya limitsiz har bir orolni to'liq yuvib chiqadi.", ru: "Без рекурсии и `set`.", en: "Queue-based fill without recursion limits." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Har bir katak ko'pi bilan bir marta ko'riladi.", ru: "Линейно по числу клеток.", en: "Linear in total grid cells." },
      code: `from collections import deque

def count_islands(grid):
    if not grid or not grid[0]:
        return 0
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    cnt = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                cnt += 1
                g[r][c] = 0
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                            g[nr][nc] = 0
                            q.append((nr, nc))
    return cnt`,
    },
    edgeCases: [
      { uz: "Bo'sh matritsa `[]` va faqat suv -> `0`.", ru: "Пустая матрица и сплошная вода -> `0`.", en: "Empty grid and all-water return `0`." },
      { uz: "Shaxmat taxtasidagi `1` lar diagonalda bo'lgani uchun alohida sanaladi.", ru: "Диагональные единицы — отдельные острова.", en: "Checkerboard diagonals count separately." },
    ],
    commonMistakes: [
      { uz: "Katakni navbatga qo'shishda emas, chiqarishda `0` qilib takroriy qo'shish.", ru: "Помечать клетку при извлечении из очереди.", en: "Marking cells on pop instead of push duplicates queue entries." },
      { uz: "Bo'sh `grid` da `len(grid[0])` chaqirish.", ru: "Не проверить `if not grid:` перед `len(grid[0])`.", en: "Reading `len(grid[0])` when `grid` is empty." },
    ],
    relatedSlugs: ["max-island-area", "flood-fill-canvas"],
  },
  "connected-components-count": {
    slug: "connected-components-count",
    intuition: {
      uz: "`n` ta alohida tugundan boshlab har bir muvaffaqiyatli `union(u, v)` komponentlar sonini `1` ga kamaytiradi.",
      ru: "Начинаем с `n` компонент и вычитаем `1` при каждом реальном объединении двух разных множеств.",
      en: "Start with `n` singleton components and decrement whenever `union(u, v)` merges two distinct sets.",
    },
    bruteForce: {
      title: { uz: "BFS bilan komponent sanash", ru: "Подсчёт компонент через BFS", en: "BFS Component Count" },
      summary: { uz: "Har ko'rilmagan tugundan BFS yuritamiz.", ru: "BFS от каждой непосещённой вершины.", en: "Run BFS from every unvisited node." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Qo'shnilik ro'yxati saqlaydi.", ru: "Требует список смежности.", en: "Builds full adjacency list." },
      code: `from collections import deque

def count_components(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    seen = [False] * n
    comps = 0
    for i in range(n):
        if not seen[i]:
            comps += 1
            seen[i] = True
            q = deque([i])
            while q:
                u = q.popleft()
                for v in adj[u]:
                    if not seen[v]:
                        seen[v] = True
                        q.append(v)
    return comps`,
    },
    optimal: {
      title: { uz: "Union-Find (DSU)", ru: "Система непересекающихся множеств (DSU)", en: "Union-Find (DSU)" },
      summary: { uz: "Qo'shnilik ro'yxatisiz, deyarli `O(1)` amortizatsiyalangan birlashtirish.", ru: "Без списка смежности с почти константным `union`.", en: "Near-constant amortized unions with path compression." },
      timeComplexity: "O(V + E * α(V))",
      spaceComplexity: "O(V)",
      complexityNote: { uz: "Minimal xotira.", ru: "Память только `O(V)`.", en: "Only `O(V)` array memory." },
      code: `def count_components(n, edges):
    parent = list(range(n))
    rank = [0] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    comps = n
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru != rv:
            if rank[ru] < rank[rv]:
                ru, rv = rv, ru
            parent[rv] = ru
            if rank[ru] == rank[rv]:
                rank[ru] += 1
            comps -= 1
    return comps`,
    },
    edgeCases: [
      { uz: "Bo'sh graf `n = 0 -> 0`, qirrasiz `n = 4 -> 4`.", ru: "`n = 0 -> 0`, без рёбер -> `n`.", en: "Empty yields `0`; isolated nodes yield `n`." },
      { uz: "Takroriy qirralar va o'z-o'ziga ilgaklar `ru == rv` da tashlab o'tiladi.", ru: "Повторные рёбра и петли игнорируются.", en: "Parallel edges and self-loops are ignored safely." },
    ],
    commonMistakes: [
      { uz: "`ru == rv` tekshirmasdan har bir qirrada `comps -= 1` qilish.", ru: "Уменьшать `comps` даже когда `find(u) == find(v)`.", en: "Decrementing `comps` on edges already in the same component." },
      { uz: "Yolg'iz tugunlarni sanamay qolish.", ru: "Пропустить изолированные вершины.", en: "Counting only vertices appearing in `edges`." },
    ],
    relatedSlugs: ["redundant-edge-dsu", "mst-minimum-cable-cost"],
  },
  "max-island-area": {
    slug: "max-island-area",
    intuition: {
      uz: "Orollarni sanashga o'xshaydi, lekin har bir BFS/DFS paytida nechta katak tashrif etilganini sanab maksimumini qaytaramiz.",
      ru: "Как подсчёт островов, только считаем число клеток в каждой компоненте и берём максимум.",
      en: "Same flood-fill pattern as counting islands, returning the maximum cell count across components.",
    },
    bruteForce: {
      title: { uz: "Rekursiv DFS yuza", ru: "Рекурсивный DFS площади", en: "Recursive Area DFS" },
      summary: { uz: "Har bir katak `1 + 4 yo'nalish` qaytaradi.", ru: "Рекурсивный подсчёт размера острова.", en: "Returns `1 + sum` of 4 recursive neighbors." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Oddiy, ammo chuqur ilon shakldagi orolda stek o'sadi.", ru: "Стек вызовов растёт на длинных островах.", en: "Deep recursion on snake-like islands." },
      code: `def max_island_area(grid):
    if not grid or not grid[0]:
        return 0
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    def dfs(r, c):
        if r < 0 or r >= R or c < 0 or c >= C or g[r][c] == 0:
            return 0
        g[r][c] = 0
        return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1)
    best = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                best = max(best, dfs(r, c))
    return best`,
    },
    optimal: {
      title: { uz: "Iterativ BFS yuza", ru: "Итеративный BFS площади", en: "Iterative BFS Area" },
      summary: { uz: "Rekursiya xavfisiz barcha orollar yuzasini o'lchaydi.", ru: "Итеративный подсчёт с `deque`.", en: "Measures every island safely using a queue." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Optimal chiziqli vaqt.", ru: "Оптимальное время.", en: "Linear in grid area." },
      code: `from collections import deque

def max_island_area(grid):
    if not grid or not grid[0]:
        return 0
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    best = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                g[r][c] = 0
                area = 0
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    area += 1
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                            g[nr][nc] = 0
                            q.append((nr, nc))
                best = max(best, area)
    return best`,
    },
    edgeCases: [
      { uz: "Bo'sh yoki faqat suvli matritsa -> `0`.", ru: "Пустая или водяная матрица -> `0`.", en: "Empty or all-water returns `0`." },
      { uz: "Diagonal tutashganlar bitta orol emas.", ru: "Диагональные клетки не объединяются.", en: "Diagonally touching cells remain separate." },
    ],
    commonMistakes: [
      { uz: "Boshlang'ich katakni `0` qilmay ikki marta sanash.", ru: "Дважды посчитать стартовую клетку.", en: "Forgetting to clear the starting cell before pushing neighbors." },
      { uz: "Yangi orolda `area` ni `0` ga qaytarmaslik.", ru: "Не сбрасывать `area` для следующего острова.", en: "Reusing `area` without resetting it per island." },
    ],
    relatedSlugs: ["island-count-grid", "rotting-oranges-time"],
  },
  "rotting-oranges-time": {
    slug: "rotting-oranges-time",
    intuition: {
      uz: "Chirish barcha chirigan apelsinlardan BIR VAQTDA tarqaladi. Shuning uchun hammasini bitta navbatga solib qatlam-qatlam (daqiqa-daqiqa) BFS yuritamiz.",
      ru: "Заражение начинается одновременно от всех гнилых клеток — добавляем их все в очередь и считаем уровни-минуты.",
      en: "Rotting spreads simultaneously from every rotten orange. Seed one BFS queue with all initial `2`s and count level-minutes.",
    },
    bruteForce: {
      title: { uz: "Daqiqama-daqiqa to'rni skanerlash", ru: "Пошаговая симуляция всей матрицы", en: "Repeated Full-Grid Simulation" },
      summary: { uz: "Har daqiqada butun matritsani ko'rib yangi chiriganlarni belgilaymiz.", ru: "На каждой минуте пересматриваем всю сетку.", en: "Rescan the entire grid each minute until stable." },
      timeComplexity: "O((R * C)²)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "Uzun zanjirda kvadratga chiqadi.", ru: "Квадратично на длинной цепочке.", en: "Quadratic on snake-shaped grids." },
      code: `def minutes_to_rot(grid):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    mins = 0
    while True:
        nxt = []
        for r in range(R):
            for c in range(C):
                if g[r][c] == 2:
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = r + dr, c + dc
                        if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                            nxt.append((nr, nc))
        if not nxt:
            break
        for nr, nc in nxt:
            g[nr][nc] = 2
        mins += 1
    for r in range(R):
        for c in range(C):
            if g[r][c] == 1:
                return -1
    return mins`,
    },
    optimal: {
      title: { uz: "Ko'p manbali BFS (Multi-Source BFS)", ru: "Многоисточниковый BFS", en: "Multi-Source BFS" },
      summary: { uz: "Har bir katak navbatga ko'pi bilan bir marta kiradi.", ru: "Каждая клетка посещается ровно один раз.", en: "Single linear traversal over the grid." },
      timeComplexity: "O(R * C)",
      spaceComplexity: "O(R * C)",
      complexityNote: { uz: "`while q and fresh > 0` oxirgi bo'sh qatlamni sanamaydi.", ru: "Условие `fresh > 0` не считает лишнюю минуту.", en: "Guarding `fresh > 0` avoids counting an empty final wave." },
      code: `from collections import deque

def minutes_to_rot(grid):
    g = [row[:] for row in grid]
    R, C = len(g), len(g[0])
    q = deque()
    fresh = 0
    for r in range(R):
        for c in range(C):
            if g[r][c] == 2:
                q.append((r, c))
            elif g[r][c] == 1:
                fresh += 1
    mins = 0
    while q and fresh > 0:
        mins += 1
        for _ in range(len(q)):
            r, c = q.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < R and 0 <= nc < C and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
    return mins if fresh == 0 else -1`,
    },
    edgeCases: [
      { uz: "Hech qanday yangi apelsin bo'lmasa darhol `0`.", ru: "Если свежих нет — ответ `0`.", en: "Zero fresh oranges yields `0` minutes." },
      { uz: "Ajralib qolgan yangi apelsin -> `-1`.", ru: "Недостижимый свежий -> `-1`.", en: "Isolated fresh orange returns `-1`." },
    ],
    commonMistakes: [
      { uz: "Har bir chirigan apelsindan alohida BFS yuritish — eng yaqin vaqtni topish qiyinlashadi.", ru: "Запускать отдельный BFS для каждого источника.", en: "Running separate BFS per rotten cell instead of seeding one queue." },
      { uz: "`while q:` oxirida `mins - 1` qilishni unutish.", ru: "Засчитать лишнюю пустую минуту после заражения последнего апельсина.", en: "Counting one extra minute after the last orange rots." },
    ],
    relatedSlugs: ["word-ladder-length", "max-island-area"],
  },
  "course-schedule-check": {
    slug: "course-schedule-check",
    intuition: {
      uz: "Agar barcha kurslarni tugatish mumkin bo'lsa, yo'naltirilgan grafda sikl yo'q. Kahn algoritmida `indegree == 0` tugunlarni olib tashlaganda barcha `n` ta kurs tugashi kerak.",
      ru: "Завершить все курсы можно тогда и только тогда, когда в графе нет циклов (в алгоритме Кана обработаны все `n` вершин).",
      en: "All courses can finish iff the prerequisite graph is acyclic: Kahn's topological sort processes exactly `n` vertices.",
    },
    bruteForce: {
      title: { uz: "3-rangli DFS sikl qidirish", ru: "3-цветный DFS поиск цикла", en: "3-Color DFS Cycle Check" },
      summary: { uz: "0=ko'rilmagan, 1=faol stekda, 2=tugagan holatlari bilan sikl aniqlaymiz.", ru: "Состояния 0/1/2 находят обратное ребро.", en: "Detects back-edges via unvisited/visiting/done colors." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Chuqur zanjirda rekursiya steki o'sadi.", ru: "Использует стек рекурсии.", en: "Uses call stack on deep DAGs." },
      code: `def can_finish_courses(n, prereqs):
    adj = [[] for _ in range(n)]
    for course, pre in prereqs:
        adj[pre].append(course)
    state = [0] * n
    def dfs(u):
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1:
                return False
            if state[v] == 0 and not dfs(v):
                return False
        state[u] = 2
        return True
    return all(state[i] != 0 or dfs(i) for i in range(n))`,
    },
    optimal: {
      title: { uz: "Kahn algoritmi (BFS + `indegree`)", ru: "Алгоритм Кана (BFS + `indegree`)", en: "Kahn's Indegree BFS" },
      summary: { uz: "Rekursiyasiz, bog'lanmagan sikllarni ham avtomatik tutadi.", ru: "Итеративно и безопасно на любой глубине.", en: "Iterative and catches disconnected cycles automatically." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Optimal chiziqli vaqt.", ru: "Линейное время.", en: "Optimal `O(V + E)`." },
      code: `from collections import deque

def can_finish_courses(n, prereqs):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for course, pre in prereqs:
        adj[pre].append(course)
        indeg[course] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    taken = 0
    while q:
        u = q.popleft()
        taken += 1
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return taken == n`,
    },
    edgeCases: [
      { uz: "O'ziga bog'liqlik `[0, 0]` darhol `False`.", ru: "Петля `[0, 0]` даёт `False`.", en: "Self-loop `[0, 0]` has `indegree >= 1` forever (`False`)." },
      { uz: "Takroriy qirralar ham `indegree` ni to'g'ri kamaytiradi.", ru: "Дубликаты рёбер корректно обрабатываются.", en: "Duplicate edges decrement matching times." },
    ],
    commonMistakes: [
      { uz: "Qirra yo'nalishini `course -> pre` deb teskari tuzish.", ru: "Перепутать направление зависимости.", en: "Reversing edge direction (still detects cycles, breaks order)." },
      { uz: "2-rangli `visited` ishlatib olmos (diamond) DAG ni sikl deb o'ylash!", ru: "Принять общий потомок (ромб DAG) за цикл.", en: "Using a plain `visited` set mistakes diamond DAGs for cycles." },
    ],
    relatedSlugs: ["course-order-kahn", "redundant-edge-dsu"],
  },
  "course-order-kahn": {
    slug: "course-order-kahn",
    intuition: {
      uz: "Kahn algoritmida tayyor (`indegree == 0`) kurslar ichidan har doim eng kichik raqamini tanlash uchun `deque` o'rniga min-uyum (`heapq`) ishlatamiz.",
      ru: "Замена очереди на мин-кучу в алгоритме Кана всегда выбирает минимальный доступный курс.",
      en: "Swapping Kahn's queue for a min-heap guarantees the unique lexicographically smallest topological ordering.",
    },
    bruteForce: {
      title: { uz: "Har qadamda eng kichik 0-indegree qidirish", ru: "Линейный поиск минимума каждый шаг", en: "Linear Min Scan Kahn" },
      summary: { uz: "Har bir bosqichda `indegree == 0` bo'lgan eng kichik tugunni chiziqli topamiz.", ru: "Ищем минимальную свободную вершину за `O(V)`.", en: "Scan all vertices for the smallest ready node each step." },
      timeComplexity: "O(V² + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Katta `V` da sekin.", ru: "Квадратично при большом `V`.", en: "Quadratic in vertex count." },
      code: `def find_course_order(n, prereqs):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for c, pre in prereqs:
        adj[pre].append(c)
        indeg[c] += 1
    used = [False] * n
    order = []
    for _ in range(n):
        pick = -1
        for i in range(n):
            if not used[i] and indeg[i] == 0:
                pick = i
                break
        if pick == -1:
            return []
        used[pick] = True
        order.append(pick)
        for v in adj[pick]:
            indeg[v] -= 1
    return order`,
    },
    optimal: {
      title: { uz: "Min-uyumli Kahn algoritmi", ru: "Алгоритм Кана с мин-кучей", en: "Min-Heap Kahn's Algorithm" },
      summary: { uz: "Har tugun uyumga bir marta kirib `O(log V)` da chiqadi.", ru: "`O((V + E) log V)` и детерминированный порядок.", en: "Deterministic lexicographically smallest order in `O((V + E) log V)`." },
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Sikl bo'lsa `len(order) != n` -> `[]`.", ru: "Возвращает `[]` при любом цикле.", en: "Returns `[]` whenever a cycle exists." },
      code: `import heapq

def find_course_order(n, prereqs):
    adj = [[] for _ in range(n)]
    indeg = [0] * n
    for c, pre in prereqs:
        adj[pre].append(c)
        indeg[c] += 1
    heap = [i for i in range(n) if indeg[i] == 0]
    heapq.heapify(heap)
    order = []
    while heap:
        u = heapq.heappop(heap)
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                heapq.heappush(heap, v)
    return order if len(order) == n else []`,
    },
    edgeCases: [
      { uz: "Bog'lanmagan kurslar orasida kichik raqamlisi birinchi olinadi.", ru: "Между независимыми курсами выбирается меньший номер.", en: "Smaller IDs precede larger independent IDs." },
      { uz: "Bo'sh graf `n = 0 -> []` va sikl -> `[]`.", ru: "Пустой граф и цикл -> `[]`.", en: "Empty graph and cycles return `[]`." },
    ],
    commonMistakes: [
      { uz: "Oddiy FIFO `deque` ishlatish — leksikografik tartib buziladi (`[2, 1, 3, 0]` o'rniga `[3, 2, 0, 1]`).", ru: "Использовать `deque` вместо `heapq`.", en: "Using a FIFO queue violates lexicographical ordering." },
      { uz: "Qirra yo'nalishini `c -> pre` qilib teskari tartib berish.", ru: "Построить рёбра в обратном направлении.", en: "Reversing edge direction puts dependent courses before prerequisites." },
    ],
    relatedSlugs: ["course-schedule-check", "network-delay-dijkstra"],
  },
  "bipartite-graph-check": {
    slug: "bipartite-graph-check",
    intuition: {
      uz: "Graf ikki bo'lakli bo'ladi faqat toq uzunlikdagi sikl bo'lmasa — buni har bir komponentni `0`/`1` ranglarga BFS/DFS bilan bo'yab tekshiramiz.",
      ru: "Граф двудольный тогда и только тогда, когда его можно раскрасить в 2 цвета без конфликтов на рёбрах.",
      en: "A graph is bipartite iff every connected component can be 2-colored with no adjacent vertices sharing a color.",
    },
    bruteForce: {
      title: { uz: "Rekursiv DFS 2-bo'yash", ru: "Рекурсивная 2-раскраска DFS", en: "Recursive DFS 2-Coloring" },
      summary: { uz: "Qo'shniga `1 - c` rang berib ziddiyat qidiramiz.", ru: "Красит соседей рекурсивно.", en: "Recursively assigns alternating colors." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Uzoq zanjirda rekursiya steki o'sadi.", ru: "Использует стек вызовов.", en: "Uses recursion stack on long chains." },
      code: `def is_bipartite(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [-1] * n
    def dfs(u, c):
        color[u] = c
        for v in adj[u]:
            if color[v] == c:
                return False
            if color[v] == -1 and not dfs(v, 1 - c):
                return False
        return True
    return all(color[i] != -1 or dfs(i, 0) for i in range(n))`,
    },
    optimal: {
      title: { uz: "Iterativ BFS 2-bo'yash", ru: "Итеративная 2-раскраска BFS", en: "Iterative BFS 2-Coloring" },
      summary: { uz: "Barcha komponentlarda rekursiyasiz xavfsiz tekshiruv.", ru: "Безопасна для любых графов.", en: "Checks all components safely without recursion." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Optimal chiziqli vaqt.", ru: "Линейная сложность.", en: "Optimal `O(V + E)`." },
      code: `from collections import deque

def is_bipartite(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    color = [-1] * n
    for i in range(n):
        if color[i] != -1:
            continue
        color[i] = 0
        q = deque([i])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if color[v] == color[u]:
                    return False
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    q.append(v)
    return True`,
    },
    edgeCases: [
      { uz: "O'z-o'ziga ilgak `[0, 0]` uzunligi 1 (toq) sikl -> `False`.", ru: "Петля `[0, 0]` -> `False`.", en: "Self-loops are odd cycles and always fail." },
      { uz: "Ikkinchi komponentdagi uchburchak ham tekshiriladi.", ru: "Нечётный цикл в отдельной компоненте.", en: "Must inspect every disconnected component." },
    ],
    commonMistakes: [
      { uz: "Faqat `0` tugundan BFS boshlab bog'lanmagan komponentlarni o'tkazib yuborish.", ru: "Запустить BFS только из вершины `0`.", en: "Starting BFS only at node `0` misses disconnected odd cycles." },
      { uz: "`color` ni `0` bilan boshlab bo'yalmagan holatni adashtirish.", ru: "Использовать `0` как «не окрашен».", en: "Using `0` for both uncolored and color 0." },
    ],
    relatedSlugs: ["valid-graph-path", "connected-components-count"],
  },
  "redundant-edge-dsu": {
    slug: "redundant-edge-dsu",
    intuition: {
      uz: "Qirralarni ketma-ket qo'shib boramiz. Uchlari allaqachon bitta DSU to'plamida bo'lgan birinchi qirra aniq sikl hosil qiluvchi ortiqcha qirradir.",
      ru: "Добавляем рёбра по порядку в DSU. Первое ребро, чьи концы уже связаны, замыкает цикл.",
      en: "Union edges in order; the first edge whose endpoints already share a root creates the cycle.",
    },
    bruteForce: {
      title: { uz: "Har qirradan oldin BFS bilan yo'l tekshirish", ru: "Проверка пути через BFS перед добавлением", en: "BFS Before Each Edge" },
      summary: { uz: "Har yangi `[u, v]` ni qo'shishdan oldin `u -> v` yo'l borligini tekshiramiz.", ru: "Проверяем достижимость перед вставкой каждого ребра.", en: "Test reachability with BFS before adding each edge." },
      timeComplexity: "O(V * E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Katta grafda kvadrat vaqt.", ru: "Квадратично при большом графе.", en: "Quadratic across edge insertions." },
      code: `from collections import deque

def find_redundant_edge(n, edges):
    adj = [[] for _ in range(n + 1)]
    def reachable(src, dst):
        seen = {src}
        q = deque([src])
        while q:
            u = q.popleft()
            if u == dst:
                return True
            for v in adj[u]:
                if v not in seen:
                    seen.add(v)
                    q.append(v)
        return False
    for u, v in edges:
        if reachable(u, v):
            return [u, v]
        adj[u].append(v)
        adj[v].append(u)
    return []`,
    },
    optimal: {
      title: { uz: "Union-Find (path compression + rank)", ru: "DSU (сжатие путей + ранг)", en: "Union-Find (DSU)" },
      summary: { uz: "Har bir qirra deyarli `O(1)` amortizatsiyalangan vaqt oladi.", ru: "Почти константное время на ребро.", en: "Near-constant amortized time per edge." },
      timeComplexity: "O(n * α(n))",
      spaceComplexity: "O(n)",
      complexityNote: { uz: "Minimal xotira va maksimal tezlik.", ru: "Минимальная память.", en: "Optimal cycle detection on dynamic edge streams." },
      code: `def find_redundant_edge(n, edges):
    parent = list(range(n + 1))
    rank = [0] * (n + 1)
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for u, v in edges:
        ru, rv = find(u), find(v)
        if ru == rv:
            return [u, v]
        if rank[ru] < rank[rv]:
            ru, rv = rv, ru
        parent[rv] = ru
        if rank[ru] == rank[rv]:
            rank[ru] += 1
    return []`,
    },
    edgeCases: [
      { uz: "Tugunlar `1..n` raqamlangan (`n + 1` uzunlikli `parent`).", ru: "Вершины нумеруются `1..n`.", en: "1-indexed nodes require arrays of size `n + 1`." },
      { uz: "Sikl oxirgi qirradan oldin yopilishi mumkin.", ru: "Цикл может замкнуться раньше последнего ребра.", en: "Cycle may close before the last edge in the input." },
    ],
    commonMistakes: [
      { uz: "`parent` ni `n` uzunlikda ochib `n`-tugunda `IndexError` olish.", ru: "Выделить размер `n` вместо `n + 1`.", en: "Allocating `parent` with length `n` instead of `n + 1`." },
      { uz: "Path compression siz chuqur daraxtda sekinlashish.", ru: "Не использовать сжатие путей.", en: "Skipping path compression degrades `find` to `O(n)`." },
    ],
    relatedSlugs: ["connected-components-count", "mst-minimum-cable-cost"],
  },
  "network-delay-dijkstra": {
    slug: "network-delay-dijkstra",
    intuition: {
      uz: "Nomanfiy vaznli grafda min-uyumli Dijkstra har safar eng yaqin yakunlanmagan tugunni topib qo'shnilarini relaksatsiya qiladi.",
      ru: "При неотрицательных весах Дейкстра с мин-кучей по очереди фиксирует кратчайшие расстояния от `src`.",
      en: "With non-negative weights, min-heap Dijkstra finalizes the closest tentative node each step and relaxes its outgoing edges.",
    },
    bruteForce: {
      title: { uz: "Bellman-Ford relaksatsiyasi", ru: "Релаксация Беллмана–Форда", en: "Bellman-Ford Passes" },
      summary: { uz: "`n - 1` marta barcha qirralarni yangilab chiqamiz.", ru: "Выполняем `n - 1` проход по всем рёбрам.", en: "Relax every edge up to `n - 1` rounds." },
      timeComplexity: "O(V * E)",
      spaceComplexity: "O(V)",
      complexityNote: { uz: "Zich grafda sekinroq.", ru: "Медленнее Дейкстры на больших графах.", en: "Slower than Dijkstra for non-negative weights." },
      code: `def network_delay_time(n, times, src):
    inf = float("inf")
    dist = [inf] * (n + 1)
    dist[src] = 0
    for _ in range(n - 1):
        changed = False
        for u, v, w in times:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    ans = max(dist[1:])
    return -1 if ans == inf else ans`,
    },
    optimal: {
      title: { uz: "Min-uyumli Dijkstra", ru: "Дейкстра с мин-кучей", en: "Binary-Heap Dijkstra" },
      summary: { uz: "`if d > dist[u]: continue` eskirgan yozuvlarni tez o'tkazib yuboradi.", ru: "Игнорируем устаревшие элементы кучи.", en: "Skips stale heap entries cleanly." },
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Nomanfiy vaznli graf uchun standart tez yechim.", ru: "Стандарт для неотрицательных весов.", en: "Standard fast shortest-path algorithm." },
      code: `import heapq

def network_delay_time(n, times, src):
    adj = [[] for _ in range(n + 1)]
    for u, v, w in times:
        adj[u].append((v, w))
    inf = float("inf")
    dist = [inf] * (n + 1)
    dist[src] = 0
    heap = [(0, src)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd
                heapq.heappush(heap, (nd, v))
    ans = max(dist[1:])
    return -1 if ans == inf else ans`,
    },
    edgeCases: [
      { uz: "Yagona tugun `n = 1, times = [], src = 1 -> 0`.", ru: "Одна вершина -> `0`.", en: "Single node needs `0` time." },
      { uz: "Parallel qirralar va `0` vaznli qirralar.", ru: "Кратные и нулевые рёбра.", en: "Parallel and zero-weight edges." },
    ],
    commonMistakes: [
      { uz: "Natijaga `dist[0]` (`inf`) ni ham qo'shib yuborish (`dist[1:]` kerak!).", ru: "Взять `max(dist)` вместо `max(dist[1:])`.", en: "Taking `max(dist)` includes unused index `0` (`inf`)." },
      { uz: "Uyumga `(node, dist)` deb teskari tartibda qo'yish.", ru: "Положить `(node, dist)` вместо `(dist, node)`.", en: "Pushing `(node, dist)` sorts by node ID instead of distance." },
    ],
    relatedSlugs: ["cheapest-flights-k-stops", "mst-minimum-cable-cost"],
  },
  "cheapest-flights-k-stops": {
    slug: "cheapest-flights-k-stops",
    intuition: {
      uz: "Oddiy Dijkstra qirralar soni chegarasini (`<= k + 1`) buzishi mumkin. Chegaralangan Bellman-Ford har raundda eski `dist` nusxasidan o'qib aynan `k + 1` qirragacha eng arzon narxni beradi.",
      ru: "Обычный Дейкстра не учитывает лимит пересадок. `k + 1` раунд Беллмана–Форда со снимком `nxt = dist[:]` решает задачу точно.",
      en: "Standard Dijkstra ignores hop limits. Running `k + 1` Bellman-Ford rounds over a snapshot `nxt = dist[:]` guarantees exact hop-bounded costs.",
    },
    bruteForce: {
      title: { uz: "Qatlamli BFS relaksatsiyasi", ru: "Пошаговый BFS с лимитом остановок", en: "Hop-Bounded BFS Queue" },
      summary: { uz: "Har raundda navbatdagi tugunlarni bitta qirra kengaytiramiz.", ru: "Расширяем маршруты ровно на одно ребро за раунд.", en: "Expand active frontiers by one flight per round." },
      timeComplexity: "O(k * E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Kam qatnashuvchi tugunlarda tez.", ru: "Эффективен на разреженных графах.", en: "Skips unreachable edges early." },
      code: `from collections import deque

def cheapest_flight_price(n, flights, src, dst, k):
    adj = [[] for _ in range(n)]
    for u, v, w in flights:
        adj[u].append((v, w))
    inf = float("inf")
    dist = [inf] * n
    dist[src] = 0
    q = deque([(src, 0)])
    stops = 0
    while q and stops <= k:
        for _ in range(len(q)):
            u, d = q.popleft()
            for v, w in adj[u]:
                if d + w < dist[v]:
                    dist[v] = d + w
                    q.append((v, dist[v]))
        stops += 1
    return -1 if dist[dst] == inf else dist[dst]`,
    },
    optimal: {
      title: { uz: "Chegaralangan Bellman-Ford (`k + 1` raund)", ru: "Ограниченный Беллман–Форд", en: "Snapshot Bellman-Ford (K+1)" },
      summary: { uz: "`nxt = dist[:]` nusxasi bir raundda 2 ta parvoz zanjirlanishini to'sadi.", ru: "Снимок `nxt = dist[:]` защищает от цепочек внутри раунда.", en: "Snapshot prevents chaining multiple edges in one round." },
      timeComplexity: "O(k * E)",
      spaceComplexity: "O(V)",
      complexityNote: { uz: "Qo'shnilik ro'yxatisiz ixcham.", ru: "Минимум памяти.", en: "Very clean `O(V)` memory." },
      code: `def cheapest_flight_price(n, flights, src, dst, k):
    inf = float("inf")
    dist = [inf] * n
    dist[src] = 0
    for _ in range(k + 1):
        nxt = dist[:]
        for u, v, w in flights:
            if dist[u] != inf and dist[u] + w < nxt[v]:
                nxt[v] = dist[u] + w
        dist = nxt
    return -1 if dist[dst] == inf else dist[dst]`,
    },
    edgeCases: [
      { uz: "`k = 0` faqat to'g'ridan-to'g'ri parvozga ruxsat beradi.", ru: "`k = 0` — только прямые рейсы.", en: "`k = 0` allows direct flights only." },
      { uz: "`src == dst -> 0`.", ru: "`src == dst -> 0`.", en: "Same source and destination cost `0`." },
    ],
    commonMistakes: [
      { uz: "`nxt = dist[:]` qilmasdan `dist` ni joyida yangilab `k` chegarasini buzish!", ru: "Обновлять `dist` на месте без копии `nxt`.", en: "Updating `dist` in-place chains extra stops within one round." },
      { uz: "Aynan `k` raund bajarish (`k` to'xtash = `k + 1` parvoz!).", ru: "Выполнить `k` раундов вместо `k + 1`.", en: "Looping `k` times instead of `k + 1`." },
    ],
    relatedSlugs: ["network-delay-dijkstra", "mst-minimum-cable-cost"],
  },
  "mst-minimum-cable-cost": {
    slug: "mst-minimum-cable-cost",
    intuition: {
      uz: "Kruskal algoritmi qirralarni vazni bo'yicha saralab, DSU yordamida sikl hosil qilmaydigan eng arzon qirralarni qo'shib boradi. `n - 1` qirra yig'ilsa MST tayyor.",
      ru: "Крускал сортирует рёбра по весу и через DSU добавляет самые дешёвые, не образующие цикл.",
      en: "Sort edges by weight and greedily accept every non-cycle edge via DSU until `n - 1` edges connect the graph.",
    },
    bruteForce: {
      title: { uz: "Prim algoritmi (min-uyum)", ru: "Алгоритм Прима (мин-куча)", en: "Prim's MST Algorithm" },
      summary: { uz: "`0` tugundan boshlab eng arzon tashqi qirra bilan daraxtni o'stiramiz.", ru: "Растим дерево от вершины `0` через мин-кучу.", en: "Grow one tree from node `0` using cheapest outgoing edges." },
      timeComplexity: "O((V + E) log V)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Zich graflarda juda qulay.", ru: "Удобен для плотных графов.", en: "Strong alternative on dense graphs." },
      code: `import heapq

def min_spanning_cost(n, edges):
    adj = [[] for _ in range(n)]
    for u, v, w in edges:
        adj[u].append((w, v))
        adj[v].append((w, u))
    seen = [False] * n
    heap = [(0, 0)]
    total = used = 0
    while heap and used < n:
        w, u = heapq.heappop(heap)
        if seen[u]:
            continue
        seen[u] = True
        total += w
        used += 1
        for nw, v in adj[u]:
            if not seen[v]:
                heapq.heappush(heap, (nw, v))
    return total if used == n else -1`,
    },
    optimal: {
      title: { uz: "Kruskal + DSU", ru: "Крускал + DSU", en: "Kruskal + Union-Find" },
      summary: { uz: "Siyrak va manfiy vaznli graflarda ham mukammal ishlaydi.", ru: "Чисто работает с любыми весами (включая отрицательные).", en: "Clean and optimal for sparse graphs and negative weights." },
      timeComplexity: "O(E log E)",
      spaceComplexity: "O(V)",
      complexityNote: { uz: "`used == n - 1` bog'langanlikni kafolatlaydi.", ru: "Проверка `used == n - 1` выявляет несвязность.", en: "Checks `used == n - 1` to detect disconnected graphs." },
      code: `def min_spanning_cost(n, edges):
    parent = list(range(n))
    rank = [0] * n
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    total = used = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            if rank[ru] < rank[rv]:
                ru, rv = rv, ru
            parent[rv] = ru
            if rank[ru] == rank[rv]:
                rank[ru] += 1
            total += w
            used += 1
            if used == n - 1:
                break
    return total if used == n - 1 else -1`,
    },
    edgeCases: [
      { uz: "Yagona tugun `n = 1 -> 0` (0 ta qirra).", ru: "`n = 1 -> 0`.", en: "Single vertex needs `0` edges (`0` cost)." },
      { uz: "Bog'lanmagan graf `-1` qaytaradi.", ru: "Несвязный граф -> `-1`.", en: "Disconnected graphs return `-1`." },
    ],
    commonMistakes: [
      { uz: "`used == n - 1` tekshirmasdan bog'lanmagan o'rmon vaznini qaytarish.", ru: "Не проверить, что все `n` вершин соединены.", en: "Returning partial forest weight on disconnected input." },
      { uz: "Manfiy vaznlarni qabul qilmaslik — MST manfiy vaznda ham to'g'ri ishlaydi!", ru: "Ошибочно считать, что MST требует положительных весов.", en: "MST works identically with negative edge weights." },
    ],
    relatedSlugs: ["redundant-edge-dsu", "network-delay-dijkstra"],
  },
  "word-ladder-length": {
    slug: "word-ladder-length",
    intuition: {
      uz: "Bitta harfi farq qiluvchi so'zlarni qirra bilan ulasak eng qisqa zanjir BFS masalasiga aylanadi. `h*t` kabi andozalar qo'shnilarni `O(L)` da topishga yordam beradi.",
      ru: "Слова — вершины, отличие на одну букву — ребро. Шаблоны вида `h*t` позволяют находить соседей за `O(L)` внутри BFS.",
      en: "Model words as vertices connected by one-letter edits. Wildcard buckets like `h*t` turn BFS neighbor lookup into `O(L)`.",
    },
    bruteForce: {
      title: { uz: "Har juft so'zni `O(L)` da solishtirib BFS", ru: "BFS с попарным сравнением слов", en: "Pairwise Diff BFS" },
      summary: { uz: "Har bir so'z uchun lug'atdagi barcha qolgan so'zlarni tekshiramiz.", ru: "Проверяем каждое слово со всем словарём.", en: "Compare every popped word against every remaining word." },
      timeComplexity: "O(N² * L)",
      spaceComplexity: "O(N)",
      complexityNote: { uz: "Katta lug'atda juda sekin.", ru: "Медленно при большом словаре.", en: "Too slow on large dictionaries." },
      code: `from collections import deque

def shortest_word_ladder(begin, end, words):
    if begin == end:
        return 1
    wset = set(words)
    if end not in wset:
        return 0
    def one_diff(a, b):
        return sum(x != y for x, y in zip(a, b)) == 1
    seen = {begin}
    q = deque([(begin, 1)])
    while q:
        word, dist = q.popleft()
        for cand in list(wset):
            if cand not in seen and one_diff(word, cand):
                if cand == end:
                    return dist + 1
                seen.add(cand)
                q.append((cand, dist + 1))
    return 0`,
    },
    optimal: {
      title: { uz: "Andozali (`*`) BFS graf", ru: "BFS по шаблонам с `*`", en: "Wildcard Pattern BFS" },
      summary: { uz: "Andoza ro'yxatini ko'rilgach bo'shatish qayta skanerlashni yo'qotadi.", ru: "Очистка списка шаблона исключает повторные обходы.", en: "Clearing visited pattern buckets prevents repeated scans." },
      timeComplexity: "O(N * L²)",
      spaceComplexity: "O(N * L²)",
      complexityNote: { uz: "Minglab so'zlarda ham tezkor.", ru: "Быстрый поиск на больших словарях.", en: "Scales cleanly to thousands of words." },
      code: `from collections import defaultdict, deque

def shortest_word_ladder(begin, end, words):
    if begin == end:
        return 1
    wset = set(words)
    if end not in wset:
        return 0
    L = len(begin)
    buckets = defaultdict(list)
    for w in wset:
        for i in range(L):
            buckets[w[:i] + "*" + w[i + 1:]].append(w)
    seen = {begin}
    q = deque([(begin, 1)])
    while q:
        word, dist = q.popleft()
        for i in range(L):
            pat = word[:i] + "*" + word[i + 1:]
            for nxt in buckets[pat]:
                if nxt == end:
                    return dist + 1
                if nxt not in seen:
                    seen.add(nxt)
                    q.append((nxt, dist + 1))
            buckets[pat] = []
    return 0`,
    },
    edgeCases: [
      { uz: "`begin == end -> 1` (hatto `end` lug'atda bo'lmasa ham).", ru: "`begin == end -> 1`.", en: "`begin == end` returns `1` step." },
      { uz: "`end` lug'atda yo'q -> `0`.", ru: "Если `end` нет в словаре -> `0`.", en: "Missing `end` word returns `0`." },
    ],
    commonMistakes: [
      { uz: "So'zlar soni o'rniga o'zgarishlar (qirralar) sonini qaytarish.", ru: "Вернуть число шагов вместо числа слов (`steps + 1`).", en: "Returning edge count instead of word count in the chain." },
      { uz: "`buckets[pat]` ni tozalamay bir andozani qayta-qayta ko'rish.", ru: "Не очищать `buckets[pat]` после обработки.", en: "Not clearing `buckets[pat]` degrades performance." },
    ],
    relatedSlugs: ["rotting-oranges-time", "valid-graph-path"],
  },
  "critical-network-bridges": {
    slug: "critical-network-bridges",
    intuition: {
      uz: "Tarjan algoritmida `tin[u]` — tugunga kirish vaqti, `low[u]` — orqa qirra orqali chiqish mumkin bo'lgan eng kichik kirish vaqti. `low[v] > tin[u]` bo'lsa `v` ning qism grafidan `u` dan yuqoriga yo'l yo'q, demak `(u, v)` ko'prik!",
      ru: "В алгоритме Тарьяна `tin[u]` — время входа, `low[u]` — минимальное время достижимого предка. Ребро `(u, v)` является мостом, если `low[v] > tin[u]`.",
      en: "In Tarjan's DFS, `low[v] > tin[u]` means subtree `v` has no back-edge reaching `u` or above — removing `(u, v)` disconnects the component.",
    },
    bruteForce: {
      title: { uz: "Har qirrani o'chirib bog'langanlikni tekshirish", ru: "Удаление каждого ребра с проверкой BFS", en: "Edge-Removal BFS" },
      summary: { uz: "Har bir qirrani vaqtincha chiqarib komponentlar soni oshishini tekshiramiz.", ru: "Убираем по одному ребру и проверяем связность.", en: "Remove each edge one at a time and test reachability." },
      timeComplexity: "O(E * (V + E))",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Katta grafda juda sekin.", ru: "Слишком медленно при большом `E`.", en: "Prohibitively slow on large graphs." },
      code: `from collections import deque

def count_critical_bridges(n, edges):
    def comps(skip):
        adj = [[] for _ in range(n)]
        for idx, (u, v) in enumerate(edges):
            if idx == skip:
                continue
            adj[u].append(v)
            adj[v].append(u)
        seen = [False] * n
        c = 0
        for i in range(n):
            if not seen[i]:
                c += 1
                seen[i] = True
                q = deque([i])
                while q:
                    u = q.popleft()
                    for v in adj[u]:
                        if not seen[v]:
                            seen[v] = True
                            q.append(v)
        return c
    base = comps(-1)
    return sum(1 for i in range(len(edges)) if comps(i) > base)`,
    },
    optimal: {
      title: { uz: "Tarjan algoritmi (`tin`, `low`)", ru: "Алгоритм Тарьяна (`tin`, `low`)", en: "Tarjan's Low-Link DFS" },
      summary: { uz: "Barcha ko'priklarni bitta `O(V + E)` DFS o'tishida topadi.", ru: "Находит все мосты за один проход `O(V + E)`.", en: "Finds every bridge in one linear DFS pass." },
      timeComplexity: "O(V + E)",
      spaceComplexity: "O(V + E)",
      complexityNote: { uz: "Har bir komponent alohida tekshiriladi.", ru: "Поддерживает несвязные графы.", en: "Handles disconnected graphs cleanly." },
      code: `def count_critical_bridges(n, edges):
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        adj[v].append(u)
    tin = [-1] * n
    low = [0] * n
    timer = 0
    bridges = 0
    def dfs(u, parent):
        nonlocal timer, bridges
        tin[u] = low[u] = timer
        timer += 1
        for v in adj[u]:
            if v == parent:
                continue
            if tin[v] != -1:
                low[u] = min(low[u], tin[v])
            else:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > tin[u]:
                    bridges += 1
    for i in range(n):
        if tin[i] == -1:
            dfs(i, -1)
    return bridges`,
    },
    edgeCases: [
      { uz: "Bog'lanmagan graf (`triangle + edge -> 1`).", ru: "Несвязные компоненты.", en: "Disconnected graphs loop DFS across all components." },
      { uz: "Sikl ichidagi birorta qirra ko'prik emas (`0`).", ru: "Внутри цикла мостов нет.", en: "No edge inside a simple cycle is a bridge." },
    ],
    commonMistakes: [
      { uz: "`low[v] >= tin[u]` yozish — sikl ildizi ham ko'prik bo'lib qoladi (`>` shart!).", ru: "Использовать `>=` вместо строгого `>`.", en: "Using `>=` instead of strict `>` misclassifies cycle edges." },
      { uz: "Orqa qirra `tin[v] != -1` holatini tekshirmasdan `v == parent` bilan adashtirish.", ru: "Не пропускать обратное ребро к родителю.", en: "Not skipping the parent edge collapses every `low[v]` to `tin[u]`." },
    ],
    relatedSlugs: ["redundant-edge-dsu", "connected-components-count"],
  },
};
