import type { LocalizedText } from "../practice/types";

export interface GraphConceptPair {
  id: string;
  title: LocalizedText;
  leftSide: LocalizedText;
  rightSide: LocalizedText;
}

export interface GraphRepComparisonRow {
  operation: LocalizedText;
  adjList: string | LocalizedText;
  adjMatrix: string | LocalizedText;
  edgeList: string | LocalizedText;
}

export interface GraphComplexityRow {
  algorithm: LocalizedText;
  timeAdjList: string;
  timeAdjMatrix: string;
  space: string;
  note: LocalizedText;
}

export interface GraphCodeSnippet {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface GraphExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface GraphQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface GraphsLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    concepts: GraphConceptPair[];
    applicationsHeading: LocalizedText;
    applications: Array<{ title: LocalizedText; modelNote: LocalizedText }>;
  };
  representations: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    comparisonRows: GraphRepComparisonRow[];
    snippets: GraphCodeSnippet[];
  };
  traversals: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    visitedRuleTitle: LocalizedText;
    visitedRuleBody: LocalizedText;
    neighborOrderNote: LocalizedText;
    shortestPathTitle: LocalizedText;
    shortestPathBody: LocalizedText;
    runnableSnippets: GraphCodeSnippet[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    veExplainer: LocalizedText;
    rows: GraphComplexityRow[];
  };
  hints: LocalizedText[];
  exercises: GraphExercise[];
  quiz: GraphQuizQuestion[];
}

export const GRAPHS_LESSON: GraphsLessonContent = {
  slug: "graphs-foundations",
  estimatedMinutes: 55,
  title: {
    uz: "Graflar asoslari: Tuzilishi, BFS va DFS",
    ru: "Основы графов: Представления, BFS и DFS",
    en: "Graphs Foundations: Representation, BFS & DFS",
  },
  subtitle: {
    uz: "Uchlar (V) va qirralar (E), qo'shnilik ro'yxati vs matritsa, sikllardan himoya (`visited`), BFS eng qisqa yo'l va DFS.",
    ru: "Вершины (V) и рёбра (E), список смежности и матрица, защита от циклов (`visited`), кратчайший путь BFS и DFS.",
    en: "Master vertices (V) and edges (E), adjacency list vs matrix trade-offs, cycle-safe BFS/DFS traversals, and unweighted shortest paths.",
  },
  objectives: {
    uz: [
      "Yo'naltirilgan (`directed`), yo'naltirilmagan (`undirected`), vaznli (`weighted`), siklli va bog'lanmagan graflarni ajratish",
      "Qo'shnilik ro'yxati (`adjacency list`), matritsa (`adjacency matrix`) va qirralar ro'yxati (`edge list`) ni Python da qurish",
      "Navbat bilan BFS (shu jumladan vaznsiz eng qisqa yo'l) va stek/rekursiya bilan DFS yozish",
      "Nega `visited` to'plami cheksiz sikllarni to'xtatishini va BFS/DFS murakkabligi `O(V + E)` ekanini tushuntirish",
    ],
    ru: [
      "Различать ориентированные, неориентированные, взвешенные, циклические и несвязные графы",
      "Строить список смежности, матрицу смежности и список рёбер в Python и оценивать память",
      "Реализовывать обход BFS на очереди (включая кратчайший путь) и DFS (рекурсивно и со стеком)",
      "Объяснять роль множества `visited` при циклах и асимптотику `O(V + E)` против `O(V²)`",
    ],
    en: [
      "Distinguish directed/undirected, weighted/unweighted, cyclic/acyclic, and connected/disconnected graphs",
      "Implement adjacency lists, adjacency matrices, and edge lists cleanly in Python",
      "Trace queue-based BFS (including shortest unweighted path) alongside recursive and stack-based DFS",
      "Explain why `visited` prevents infinite cycle loops and derive O(V + E) vs O(V²) complexity",
    ],
  },
  whyItMatters: {
    uz: "Daraxtlar aslida siklsiz bog'langan graflardir. Ijtimoiy tarmoqlar, xaritalar, paket bog'liqliklari va tarmoq marshrutizatsiyasida tugunlar o'rtasida ixtiyoriy bog'lanishlar va sikllar bo'ladi — ularni faqat graf algoritmlari modellashtiradi.",
    ru: "Деревья — это лишь частный случай связного ациклического графа. Соцсети, карты дорог, графы зависимостей и сети маршрутизации содержат произвольные связи и циклы, которые моделируются графами.",
    en: "Trees are simply cycle-free connected graphs. Real systems — road maps, social networks, package dependencies, and network routing — allow cycles and multiple paths that require general graph models.",
  },
  fundamentals: {
    heading: {
      uz: "A. Graf asoslari va turlari",
      ru: "A. Основы графов и их классификация",
      en: "A. Graph Fundamentals & Core Types",
    },
    lead: {
      uz: "Graf `G = (V, E)` ikki to'plamdan tashkil topadi: `V` — tugunlar/uchlar (`vertices`), `E` — uchlar orasidagi aloqalar (`edges`). Daraxtdan farqli o'laroq, grafda bitta bosh `root` bo'lishi shart emas, sikllar hamda bir-biridan ajralgan bo'laklar (`disconnected components`) bo'lishi mumkin.",
      ru: "Граф `G = (V, E)` задаётся множеством вершин `V` (`vertices`) и множеством рёбер `E` (`edges`). В отличие от дерева, граф не обязан иметь корень, может содержать циклы и состоять из нескольких несвязных компонент (включая изолированные вершины).",
      en: "A graph `G = (V, E)` pairs vertices `V` (nodes) with edges `E` (connections). Unlike trees, graphs need no single root and may contain cycles, disconnected islands, or isolated degree-0 vertices.",
    },
    concepts: [
      {
        id: "directed",
        title: { uz: "Yo'naltirilgan vs Yo'naltirilmagan", ru: "Ориентированный vs Неориентированный", en: "Directed vs Undirected" },
        leftSide: {
          uz: "Directed (`u -> v`): bir tomonlama ko'cha yoki Instagram obunasi (`u` `v` ga boradi, lekin aksincha bo'lmasligi mumkin).",
          ru: "Directed (`u -> v`): одностороннее движение, подписка или зависимость сборки (`A` зависит от `B`).",
          en: "Directed (`u -> v`): one-way links like street directions or dependency arrows.",
        },
        rightSide: {
          uz: "Undirected (`u - v`): ikki tomonlama do'stlik yoki ikki tomonli yo'l (`u` va `v` ikkalasi bir-birining qo'shnisi).",
          ru: "Undirected (`u - v`): взаимная дружба или двусторонняя дорога (`(u, v)` добавляется в обе стороны).",
          en: "Undirected (`u - v`): mutual links added symmetrically to both `u` and `v`.",
        },
      },
      {
        id: "weighted",
        title: { uz: "Vaznli vs Vaznsiz", ru: "Взвешенный vs Невзвешенный", en: "Weighted vs Unweighted" },
        leftSide: {
          uz: "Unweighted: barcha qirralar narxi `1` ga teng (eng qisqa yo'l BFS bilan topiladi).",
          ru: "Unweighted: все рёбра равнозначны (кратчайший путь по числу шагов ищет BFS).",
          en: "Unweighted: every edge has uniform cost `1` — shortest paths minimize edge count via BFS.",
        },
        rightSide: {
          uz: "Weighted: har qirrada masofa, vaqt yoki kechikish vazni `w` bor (`Dijkstra` / `A*` kerak).",
          ru: "Weighted: каждому ребру назначен вес `w` — длина, стоимость или задержка.",
          en: "Weighted: edges store costs `w` (km, latency, cost); store `(neighbor, weight)` tuples.",
        },
      },
      {
        id: "cyclic",
        title: { uz: "Siklli vs Asiklik (DAG)", ru: "Циклический vs Ациклический (DAG)", en: "Cyclic vs Acyclic" },
        leftSide: {
          uz: "Cyclic: `A -> B -> C -> A` kabi qaytib keluvchi yopiq yo'l mavjud (shuning uchun `visited` shart!).",
          ru: "Cyclic: есть замкнутый путь `A -> B -> C -> A` — без множества `visited` обход зациклится.",
          en: "Cyclic: contains a closed walk returning to a start node, making a `visited` set mandatory.",
        },
        rightSide: {
          uz: "Acyclic: sikl yo'q (`Tree` yoki yo'naltirilgan `DAG` — fanlar va vazifalar ketma-ketligi).",
          ru: "Acyclic: циклов нет (деревья или DAG — графы зависимостей).",
          en: "Acyclic: zero cycles (trees, or DAGs modeling ordered tasks and build steps).",
        },
      },
      {
        id: "connected",
        title: { uz: "Bog'langan vs Bog'lanmagan", ru: "Связный vs Несвязный", en: "Connected vs Disconnected" },
        leftSide: {
          uz: "Connected: istalgan ikki uch orasida yo'l bor; bitta `bfs(start)` butun grafni aylanadi.",
          ru: "Connected: из любой вершины достижима любая другая; одного старта достаточно.",
          en: "Connected: every pair has a path; starting at any vertex covers the graph.",
        },
        rightSide: {
          uz: "Disconnected / Isolated: alohida orollar yoki `0` qirrali yakka tugunlar bor — barcha uchlarni qamrash uchun tashqi `for v in vertices` sikli kerak.",
          ru: "Disconnected / Isolated: есть отдельные компоненты или изолированные вершины — нужен цикл по всем вершинам.",
          en: "Disconnected: separate islands or isolated vertices exist — iterate over all `V` to visit every component.",
        },
      },
    ],
    applicationsHeading: {
      uz: "Graf amaliyotda qayerda ishlatiladi?",
      ru: "Применение графов на практике",
      en: "Real-World Graph Applications",
    },
    applications: [
      {
        title: { uz: "Ijtimoiy tarmoqlar", ru: "Социальные сети", en: "Social Networks" },
        modelNote: {
          uz: "Foydalanuvchilar = `V`, do'stlik/obunalar = `E`. BFS `do'stlarning do'stlari` (2-qadam tavsiyalar) ni topadi.",
          ru: "Пользователи = `V`, дружба/подписки = `E`. BFS находит друзей на расстоянии 2 шагов.",
          en: "People = `V`, friendships/follows = `E`; BFS surfaces mutual friends within 2–3 hops.",
        },
      },
      {
        title: { uz: "Xaritalar va navigatsiya", ru: "Карты и навигация", en: "Maps & Transit Routing" },
        modelNote: {
          uz: "Chorrahalar/bekatlar = `V`, yo'llar/metro bekatlari = `E` (vaznsiz bekat sonini BFS min qiladi).",
          ru: "Перекрёстки и станции = `V`, дороги и перегоны = `E` (BFS минимизирует число пересадок).",
          en: "Intersections/stations = `V`, roads/lines = weighted or unweighted `E`.",
        },
      },
      {
        title: { uz: "Bog'liqliklar va Paketlar", ru: "Графы зависимостей", en: "Software Dependency Graphs" },
        modelNote: {
          uz: "Kutubxona yoki dars modullari = `V`, `A -> B` (`A` dan oldin `B` kerak) = yo'naltirilgan `E`.",
          ru: "Пакеты и модули = `V`, ребро `A -> B` задаёт порядок установки и сборки.",
          en: "Packages/courses = `V`, directed `E` ensures prerequisites build cleanly without circular loops.",
        },
      },
      {
        title: { uz: "Tarmoq marshrutizatsiyasi", ru: "Сетевая маршрутизация", en: "Internet Packet Routing" },
        modelNote: {
          uz: "Routerlar = `V`, kabellar/kechikishlar = `E`. Eng kam sakrashli (`hops`) yo'l BFS bilan aniqlanadi.",
          ru: "Маршрутизаторы = `V`, каналы связи = `E`; минимальное число хопов даёт BFS.",
          en: "Routers = `V`, links = `E`; fewest-hop routing runs breadth-first across network links.",
        },
      },
    ],
  },

  representations: {
    heading: {
      uz: "B. Grafni xotirada saqlash usullari",
      ru: "B. Способы представления графа в памяти",
      en: "B. Graph Representations Compared",
    },
    subtitle: {
      uz: "Qo'shnilik ro'yxati (`Adjacency List`), qo'shnilik matritsasi (`Adjacency Matrix`) va qirralar ro'yxati (`Edge List`) orasidagi tezlik va xotira muvozanati.",
      ru: "Баланс памяти и скорости между списком смежности, матрицей смежности и списком рёбер.",
      en: "Compare memory footprint, edge lookup time, and neighbor iteration speed across the three classic graph representations.",
    },
    comparisonRows: [
      {
        operation: { uz: "Xotira hajmi (Space)", ru: "Память (Space)", en: "Memory Footprint" },
        adjList: "O(V + E)",
        adjMatrix: "O(V²)",
        edgeList: "O(V + E)",
      },
      {
        operation: { uz: "`(u, v)` qirrasi borligini tekshirish", ru: "Проверка ребра `(u, v)`", en: "Check Edge `(u, v)`" },
        adjList: "O(deg(u))",
        adjMatrix: "O(1)",
        edgeList: "O(E)",
      },
      {
        operation: { uz: "`u` ning barcha qo'shnilarini aylanish", ru: "Перебор всех соседей `u`", en: "Iterate All Neighbors of `u`" },
        adjList: "O(deg(u))",
        adjMatrix: "O(V)",
        edgeList: "O(E)",
      },
      {
        operation: { uz: "Siyrak graflar (`E << V²`) uchun qulaymi?", ru: "Подходит для разреженных графов?", en: "Best for Sparse Real Graphs?" },
        adjList: { uz: "Ha", ru: "Да", en: "Yes" },
        adjMatrix: { uz: "Yo'q (O(V²))", ru: "Нет (O(V²))", en: "No (O(V²))" },
        edgeList: "Kruskal / Sort",
      },
    ],
    snippets: [
      {
        id: "graph-adj-list-rep",
        title: {
          uz: "1. Qo'shnilik ro'yxati (`Adjacency List`) — eng ko'p ishlatiladigan standart",
          ru: "1. Список смежности (`Adjacency List`) — стандарт для BFS/DFS",
          en: "1. Adjacency List (`O(V + E)` Space, Interview Standard)",
        },
        caption: {
          uz: "Yo'naltirilmagan qirrani qo'shishda ham `u`, ham `v` ro'yxatiga yozamiz.",
          ru: "Для неориентированного ребра добавляем соседа в оба списка `u` и `v`.",
          en: "Undirected graphs add both directions `adj[u].append(v)` and `adj[v].append(u)`.",
        },
        code: `edges = [("A", "B"), ("A", "C"), ("B", "D"), ("C", "D"), ("D", "E")]
nodes = ["A", "B", "C", "D", "E"]

adj = {v: [] for v in nodes}
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)  # omit for directed graph

for node in sorted(adj):
    print(node, "->", adj[node])`,
      },
      {
        id: "graph-adj-matrix-rep",
        title: {
          uz: "2. Qo'shnilik matritsasi (`O(V²)` joy, `O(1)` tekshiruv) & Qirralar ro'yxati",
          ru: "2. Матрица смежности (`O(V²)` памяти, `O(1)` проверка) и Edge List",
          en: "2. Adjacency Matrix (`O(V²)`) & Edge List (`[(u, v, w)]`)",
        },
        caption: {
          uz: "`mat[u][v]` bitta katakni `O(1)` da tekshiradi, ammo `10 000` tugunda `100 000 000` katak talab qiladi.",
          ru: "`mat[u][v]` проверяет ребро за `O(1)`, но при `10 000` вершин требует `10^8` ячеек памяти.",
          en: "Edge presence is `O(1)`, yet a 10,000-node sparse graph wastes ~100 million matrix entries.",
        },
        code: `n = 4  # nodes 0..3
edge_list = [(0, 1, 5), (0, 2, 2), (1, 3, 4), (2, 3, 1)]
matrix = [[0] * n for _ in range(n)]

for u, v, w in edge_list:
    matrix[u][v] = w
    matrix[v][u] = w

for row in matrix:
    print(row)`,
      },
    ],
  },

  traversals: {
    heading: {
      uz: "C. Grafni aylanish: BFS va DFS",
      ru: "C. Обходы графа: BFS и DFS",
      en: "C. Graph Traversal: BFS & DFS",
    },
    subtitle: {
      uz: "BFS navbat bilan eng yaqin qatlamdan kengayadi, DFS esa stek yoki rekursiya bilan bir yo'ldan oxirigacha chuqurlashadi.",
      ru: "BFS расширяется по слоям через очередь, а DFS углубляется до упора с помощью рекурсии или явного стека.",
      en: "BFS explores wave-by-wave using a FIFO queue, whereas DFS dives deep down one branch using recursion or an explicit LIFO stack.",
    },
    visitedRuleTitle: {
      uz: "Nima uchun `visited` to'plami shart (va uni qachon belgilash kerak)?",
      ru: "Зачем нужно множество `visited` и в какой момент добавлять вершину?",
      en: "Why `visited` Stops Infinite Loops — and When to Mark Nodes",
    },
    visitedRuleBody: {
      uz: "Grafda `A - B - D - A` kabi sikl bo'lsa, `visited` siz algoritm `A -> B -> D -> A -> ...` bo'ylab cheksiz aylanib qoladi! Muhim qoida: BFS da qo'shni `nxt` ni `deque` ga qo'shgan zahoti (`visited.add(nxt)`) belgilang — agar faqat `popleft()` dan keyin belgilasangiz, bir tugun navbatga bir necha marta tushib qoladi!",
      ru: "При наличии цикла `A - B - D - A` алгоритм без `visited` зациклится навечно. Важная тонкость BFS: добавляйте соседа в `visited` сразу в момент помещения в очередь (`visited.add(nxt); q.append(nxt)`), иначе одна и та же вершина попадёт в очередь несколько раз через разных соседей!",
      en: "With cycles like `A - B - D - A`, omitting `visited` traps traversal in an infinite loop. Critical BFS rule: mark `visited.add(nxt)` the moment you enqueue `nxt` — waiting until `popleft()` allows shared neighbors to push duplicate copies onto the queue!",
    },
    neighborOrderNote: {
      uz: "Tartib haqida eslatma: agar `A` ning qo'shnilari `[B, C]` bo'lsa, BFS/DFS avval `B` ni ko'radi; `[C, B]` tartibida saqlansa avval `C` ga boradi — ikkala aylanish ham algoritm jihatidan to'g'ri, faqat qo'shnilar ro'yxati tartibi tashrif ketma-ketligini belgilaydi.",
      ru: "Порядок соседей: если у `A` список соседей `[B, C]`, обход пойдёт сначала в `B`; если `[C, B]` — то сначала в `C`. Оба результата корректны, а на практике для воспроизводимости списки часто сортируют.",
      en: "Traversal order depends on neighbor ordering: `[B, C]` visits `B` before `C`, whereas `[C, B]` visits `C` first. Sorting neighbor lists gives deterministic traversal order.",
    },
    shortestPathTitle: {
      uz: "Vaznsiz grafda BFS orqali eng qisqa yo'lni topish",
      ru: "Кратчайший путь в невзвешенном графе с помощью BFS",
      en: "Unweighted Shortest Path via BFS (`parent` + `dist`)",
    },
    shortestPathBody: {
      uz: "BFS har bir qavatni to'liq tugatib keyingisiga o'tgani uchun `target` tugunga BIRINCHI marta yetib borgan yo'l har doim eng kam qirrali (eng qisqa) bo'ladi! `parent[nxt] = curr` xaritasi orqali `target` dan `start` gacha orqaga qarab aniq yo'lni tiklaymiz.",
      ru: "Так как BFS посещает вершины строго по возрастанию расстояния в рёбрах (`0, 1, 2, ...`), первое же обнаружение `target` гарантирует кратчайший путь! Словарь `parent[nxt] = curr` позволяет восстановить сам маршрут от конца к началу.",
      en: "Because BFS reaches nodes in non-decreasing edge distance (`0, 1, 2, ...`), the very first time BFS discovers `target`, the path uses the minimum possible edges! Storing `parent[nxt] = curr` lets you reconstruct that shortest path backward.",
    },
    runnableSnippets: [
      {
        id: "graph-bfs-shortest",
        title: {
          uz: "BFS aylanish va eng qisqa yo'lni tiklash (Python `deque`)",
          ru: "BFS обход и кратчайший путь на `collections.deque`",
          en: "BFS Traversal & Shortest Path Reconstruction (`deque`)",
        },
        caption: {
          uz: "Qo'shnini navbatga qo'shishdan oldin `visited.add(nxt)` yozilganiga e'tibor bering.",
          ru: "Обратите внимание: `visited.add(nxt)` вызывается до `q.append(nxt)`.",
          en: "Notice `visited.add(nxt)` runs immediately before `q.append(nxt)`.",
        },
        code: `from collections import deque

adj = {
    "A": ["B", "C"],
    "B": ["A", "D", "E"],
    "C": ["A", "D", "F"],
    "D": ["B", "C", "E"],
    "E": ["B", "D", "F"],
    "F": ["C", "E"],
}

def bfs_shortest_path(start, target):
    visited = {start}
    parent = {start: None}
    q = deque([start])
    while q:
        u = q.popleft()
        if u == target:
            break
        for v in adj[u]:
            if v not in visited:
                visited.add(v)
                parent[v] = u
                q.append(v)
    if target not in parent:
        return []
    path, cur = [], target
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return path[::-1]

print("Shortest A -> F:", bfs_shortest_path("A", "F"))`,
      },
      {
        id: "graph-dfs-both",
        title: {
          uz: "DFS: Rekursiv va Aniq Stek (`stack`) usullari",
          ru: "DFS: Рекурсивный и итеративный (`stack`) варианты",
          en: "DFS: Recursive & Explicit-Stack Versions",
        },
        caption: {
          uz: "Ikkala usul ham `O(V + E)` vaqtda ishlaydi; chuqur graflarda aniq stek `RecursionError` dan asraydi.",
          ru: "Оба варианта работают за `O(V + E)`; явный стек защищает от переполнения стека вызовов.",
          en: "Both visit graphs in `O(V + E)`; iterative explicit stacks prevent call-stack overflow on deep chains.",
        },
        code: `adj = {"A": ["B", "C"], "B": ["D"], "C": ["D"], "D": []}

def dfs_recursive(u, visited, out):
    visited.add(u)
    out.append(u)
    for v in adj[u]:
        if v not in visited:
            dfs_recursive(v, visited, out)

def dfs_iterative(start):
    visited, stack, out = set(), [start], []
    while stack:
        u = stack.pop()
        if u in visited:
            continue
        visited.add(u)
        out.append(u)
        for v in reversed(adj[u]):
            if v not in visited:
                stack.append(v)
    return out

rec_out = []
dfs_recursive("A", set(), rec_out)
print("Recursive DFS:", rec_out, "Iterative DFS:", dfs_iterative("A"))`,
      },
    ],
  },

  complexity: {
    heading: {
      uz: "D. Vaqt va xotira murakkabligi: O(V + E)",
      ru: "D. Временная и пространственная сложность: O(V + E)",
      en: "D. Complexity Analysis: Why BFS & DFS Cost O(V + E)",
    },
    subtitle: {
      uz: "Bu yerda `V` — tugunlar soni (`vertices`), `E` — qirralar soni (`edges`). Bog'lanmagan grafda ham, zich grafda ham murakkablik aynan `V` va `E` ga bog'liq.",
      ru: "Здесь `V` — число вершин, `E` — число рёбер. Представление графа напрямую определяет время обхода и объём памяти.",
      en: "Here `V` denotes total vertices and `E` denotes total edges (`0 <= E <= V^2`). Graph representation governs whether traversals scale as `O(V + E)` or `O(V²)`.",
    },
    veExplainer: {
      uz: "Nima uchun `O(V * E)` emas, `O(V + E)`? `visited` to'plami sabab har bir tugun navbat/stekka ko'pi bilan 1 marta kiradi (`O(V)`). Har bir tugunning qo'shnilar ro'yxati `adj[u]` ham faqat 1 marta aylaniladi — barcha `len(adj[u])` larning yig'indisi yo'naltirilgan grafda `E`, yo'naltirilmagan grafda esa `2E` ga teng! Demak jami ish `O(V + E)`.",
      ru: "Почему `O(V + E)`, а не `O(V * E)`? Из-за `visited` каждая вершина обрабатывается не более 1 раза (`O(V)`), а сумма длин всех списков смежности `adj[u]` равна `E` (или `2E` для неориентированного графа) — то есть каждое ребро проверяется константное число раз.",
      en: "Why `O(V + E)` rather than `O(V * E)`? Because `visited` guarantees each vertex is dequeued/called at most once (`O(V)`), and the sum of every vertex's neighbor list lengths across the entire graph equals `E` directed (or `2E` undirected), giving `O(V + E)` total steps!",
    },
    rows: [
      {
        algorithm: { uz: "BFS (`deque` + `visited`)", ru: "BFS (`deque` + `visited`)", en: "BFS (`deque` + `visited`)" },
        timeAdjList: "O(V + E)",
        timeAdjMatrix: "O(V²)",
        space: "O(V)",
        note: {
          uz: "Matritsa bo'lsa, har bir tugun uchun `V` ta ustunni 0/1 ga tekshirish shart (`O(V²)`).",
          ru: "В матрице смежности при обработке каждой из `V` вершин приходится сканировать всю строку длины `V`.",
          en: "Adjacency list reads only real neighbors; matrix scans all `V` columns per vertex (`O(V²)`).",
        },
      },
      {
        algorithm: { uz: "DFS (Rekursiv / Stack)", ru: "DFS (Рекурсивный / Стек)", en: "DFS (Recursive / Explicit Stack)" },
        timeAdjList: "O(V + E)",
        timeAdjMatrix: "O(V²)",
        space: "O(V)",
        note: {
          uz: "`visited` va chaqiruvlar steki eng yomon zanjir holatda `V` ta tugungacha yetadi.",
          ru: "Множество `visited` и стек вызовов в худшем случае (цепочка) содержат до `V` вершин.",
          en: "Both `visited` and worst-case path stack/call depth reach `O(V)` space.",
        },
      },
      {
        algorithm: { uz: "Qirra borligini tekshirish `(u, v)`", ru: "Проверка ребра `(u, v)`", en: "Edge Lookup `(u, v)`" },
        timeAdjList: "O(deg(u))",
        timeAdjMatrix: "O(1)",
        space: "O(V + E) vs O(V²)",
        note: {
          uz: "Agar `adj[u]` `set` bo'lsa qo'shnilik ro'yxatida ham `O(1)` bo'ladi.",
          ru: "Использование `set` в списке смежности даёт проверку ребра за `O(1)`, сохраняя `O(V + E)` памяти.",
          en: "Using a `set` per vertex in an adjacency list achieves `O(1)` lookup while staying `O(V + E)` space.",
        },
      },
    ],
  },

  hints: [
    {
      uz: "Siyrak real graflarda (`E << V²`) doim `dict` ko'rinishidagi Qo'shnilik Ro'yxati (`O(V + E)`) ni tanlang — Matritsa esa faqat zich graflar yoki kichik `V` uchun qulay.",
      ru: "Для большинства задач с разреженными графами выбирайте список смежности (`dict` из списков/множеств) за `O(V + E)` памяти.",
      en: "Prefer an Adjacency List (`{u: [...]}`) for sparse graphs (`O(V + E)` memory); use a matrix only for dense graphs or fast edge queries on small `V`.",
    },
    {
      uz: "BFS da eng qisqa yo'l va sikllardan himoya uchun tugunni navbatdan chiqarganda emas, navbatga qo'shishdan DARHOL OLDIN `visited.add(nxt)` qiling!",
      ru: "В BFS добавляйте соседа в `visited` сразу перед `q.append(nxt)`, а не после `popleft()` — это защищает от дубликатов в очереди.",
      en: "In BFS, add neighbors to `visited` immediately when pushing to the queue — marking only after `popleft()` queues duplicate visits!",
    },
    {
      uz: "Graf bog'lanmagan bo'lishi mumkin: barcha ajralgan orollarni ham ziyorat qilish uchun `for v in vertices: if v not in visited: bfs(v)` yozing.",
      ru: "Помните о несвязных компонентах: внешний цикл по всем вершинам `V` гарантирует обход всех изолированных островов.",
      en: "Real graphs can be disconnected or contain isolated vertices — wrap traversal in `for v in vertices: if v not in visited:` when you need full coverage.",
    },
  ],

  exercises: [
    {
      id: "ex-adj-list-build",
      title: {
        uz: "1-mashq: Yo'naltirilmagan Qo'shnilik Ro'yxatini qurish",
        ru: "Упражнение 1: Построение списка смежности",
        en: "Exercise 1: Building an Undirected Adjacency List",
      },
      code: `adj = {i: [] for i in range(V)}
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)`,
      reasoningSteps: {
        uz: [
          "1-qadam: `{i: [] for i in range(V)}` har bir `V` ta tugun uchun bo'sh ro'yxat yaratadi -> `O(V)` vaqt va xotira.",
          "2-qadam: `for u, v in edges` har bir `E` ta qirra uchun 2 ta `append` (`O(1)`) bajaradi -> `O(E)` vaqt va xotira.",
          "3-qadam: Ikkala qadamni qo'shsak -> Vaqt `O(V + E)`, Xotira `O(V + E)`.",
        ],
        ru: [
          "Шаг 1: Инициализация словаря из `V` пустых списков занимает `O(V)`.",
          "Шаг 2: Цикл по `E` рёбрам добавляет по 2 ссылки за `O(1)` каждое -> `O(E)` времени и памяти.",
          "Шаг 3: Итоговая сложность — Время `O(V + E)`, Память `O(V + E)`.",
        ],
        en: [
          "Step 1: Creating `V` empty neighbor buckets costs `O(V)` time and memory.",
          "Step 2: Sweeping `E` edges appends twice in `O(1)` per edge -> `O(E)` work and links.",
          "Step 3: Total cost is `O(V + E)` time and `O(V + E)` space.",
        ],
      },
      options: [
        { uz: "Vaqt O(V + E), Xotira O(V + E)", ru: "Время O(V + E), Память O(V + E)", en: "Time O(V + E), Space O(V + E)" },
        { uz: "Vaqt O(V * E), Xotira O(V^2)", ru: "Время O(V * E), Память O(V^2)", en: "Time O(V * E), Space O(V^2)" },
        { uz: "Vaqt O(E log V), Xotira O(V)", ru: "Время O(E log V), Память O(V)", en: "Time O(E log V), Space O(V)" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`V` ta chelak ochish (`O(V)`) va `E` ta qirrani ulash (`O(E)`) jami chiziqli `O(V + E)` bo'ladi.",
        ru: "Инициализация `V` вершин и вставка `E` рёбер дают суммарно `O(V + E)` по времени и памяти.",
        en: "Initializing `V` lists and appending `E` edges scales linearly as `O(V + E)` in both time and space.",
      },
    },
    {
      id: "ex-bfs-matrix-trap",
      title: {
        uz: "2-mashq: Qo'shnilik Matritsasi (`V x V`) bilan BFS",
        ru: "Упражнение 2: BFS по матрице смежности (`V x V`)",
        en: "Exercise 2: BFS Over an Adjacency Matrix",
      },
      code: `q = deque([0])
visited = {0}
while q:
    u = q.popleft()
    for v in range(V):
        if matrix[u][v] == 1 and v not in visited:
            visited.add(v)
            q.append(v)`,
      reasoningSteps: {
        uz: [
          "1-qadam: `visited` sabab tashqi `while q` ko'pi bilan `V` marta aylanadi.",
          "2-qadam: Har bir `u` uchun `for v in range(V)` qatorning BARCHA `V` ta ustunini tekshiradi (hatto qirra bo'lmasa ham!).",
          "3-qadam: `V` marta `V` ta ustunni tekshirish -> Vaqt `O(V²)`, va `matrix` o'zi `O(V²)` xotira egallaydi!",
        ],
        ru: [
          "Шаг 1: Из-за `visited` цикл `while q` извлечёт максимум `V` вершин.",
          "Шаг 2: Внутри `for v in range(V)` проверяются ВСЕ `V` ячеек строки матрицы, даже для изолированных вершин.",
          "Шаг 3: В итоге `V * V` проверок -> Время `O(V²)`, и сама матрица занимает `O(V²)` памяти!",
        ],
        en: [
          "Step 1: With `visited`, at most `V` vertices are popped from `q`.",
          "Step 2: For each popped vertex `u`, the inner loop scans ALL `V` columns of row `matrix[u]` even if edges are sparse.",
          "Step 3: Total checks reach `O(V²)` time (plus `O(V²)` matrix memory), unlike `O(V + E)` with an Adjacency List!",
        ],
      },
      options: [
        { uz: "Vaqt O(V + E), Xotira O(V)", ru: "Время O(V + E), Память O(V)", en: "Time O(V + E), Space O(V)" },
        { uz: "Vaqt O(V^2), Xotira O(V^2)", ru: "Время O(V^2), Память O(V^2)", en: "Time O(V^2), Space O(V^2)" },
        { uz: "Vaqt O(V log V), Xotira O(E)", ru: "Время O(V log V), Память O(E)", en: "Time O(V log V), Space O(E)" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Matritsada har bir tugun qo'shnilarini topish `O(V)` vaqt olgani uchun BFS/DFS jami `O(V²)` ga aylanadi.",
        ru: "В матрице поиск соседей одной вершины всегда требует `O(V)`, поэтому обход занимает `O(V²)` вместо `O(V + E)`.",
        en: "Scanning all `V` matrix entries per popped node forces `O(V²)` runtime regardless of how few edges exist.",
      },
    },
    {
      id: "ex-count-components",
      title: {
        uz: "3-mashq: Bog'lanmagan komponentlar (orollar) sonini topish",
        ru: "Упражнение 3: Подсчёт компонент связности через DFS",
        en: "Exercise 3: Counting Disconnected Components",
      },
      code: `visited = set()
components = 0
for node in adj:
    if node not in visited:
        components += 1
        dfs(node, adj, visited)`,
      reasoningSteps: {
        uz: [
          "1-qadam: `for node in adj` barcha `V` ta tugun ustidan bir marta yuradi.",
          "2-qadam: Har gal yangi `node not in visited` uchraganda, `dfs` o'sha oroldagi tugunlar va qirralarni `visited` ga qo'shib chiqadi.",
          "3-qadam: Umumiy `visited` to'plami barcha komponentlar orasida bo'lishiladi — har tugun va qirra faqat bir marta ko'riladi: Vaqt `O(V + E)`, `visited`/stek Xotira `O(V)`!",
        ],
        ru: [
          "Шаг 1: Внешний цикл `for node in adj` просматривает `V` вершин.",
          "Шаг 2: Каждый вызов `dfs` красит в `visited` ровно свою ещё не посещённую компоненту.",
          "Шаг 3: Общее множество `visited` не сбрасывается между компонентами, поэтому суммарное время `O(V + E)`, а доп. память `O(V)`!",
        ],
        en: [
          "Step 1: The outer loop checks every vertex in `V` once.",
          "Step 2: Sharing a single `visited` set ensures `dfs` never re-walks previously covered components.",
          "Step 3: Each vertex and edge across all islands is processed once -> Time `O(V + E)`, extra Space `O(V)`.",
        ],
      },
      options: [
        { uz: "Vaqt O(V * (V + E)), Xotira O(V)", ru: "Время O(V * (V + E)), Память O(V)", en: "Time O(V * (V + E)), Space O(V)" },
        { uz: "Vaqt O(V + E), Xotira O(V)", ru: "Время O(V + E), Память O(V)", en: "Time O(V + E), Space O(V)" },
        { uz: "Vaqt O(E^2), Xotira O(E)", ru: "Время O(E^2), Память O(E)", en: "Time O(E^2), Space O(E)" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Tashqi `for` sikli va `dfs` umumiy `visited` ni ulashgani uchun barcha komponentlarni birga aylanish baribir atigi `O(V + E)` bo'ladi!",
        ru: "Благодаря общему `visited` повторной работы нет: все компоненты вместе проходятся ровно за `O(V + E)` и `O(V)` памяти.",
        en: "Because `visited` persists across the outer loop, there is zero duplicated work across islands — still `O(V + E)` time and `O(V)` space.",
      },
    },
  ],

  quiz: [
    {
      id: "gq1",
      prompt: {
        uz: "`V = 10 000` ta tugun va faqat `E = 15 000` ta qirrali siyrak ijtimoiy tarmoq uchun xotira tejovchi eng yaxshi ko'rinish qaysi?",
        ru: "Какое представление лучше всего экономит память для разреженной сети с `V = 10 000` вершин и `E = 15 000` рёбер?",
        en: "Which representation is most memory-efficient for a sparse network with `V = 10,000` vertices and `E = 15,000` edges?",
      },
      options: [
        { uz: "Qo'shnilik matritsasi (`O(V²)` -> 100 mln katak)", ru: "Матрица смежности (`O(V²)` -> 100 млн ячеек)", en: "Adjacency Matrix (`O(V²)` -> 100M cells)" },
        { uz: "Qo'shnilik ro'yxati (`Adjacency List`, `O(V + E)`)", ru: "Список смежности (`Adjacency List`, `O(V + E)`)", en: "Adjacency List (`O(V + E)`)" },
        { uz: "To'liq binary heap massivi", ru: "Полная двоичная куча", en: "Complete binary heap array" },
        { uz: "Bir o'lchovli prefiks yig'indi massivi", ru: "Одномерный префиксный массив", en: "Prefix sum array" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Qo'shnilik ro'yxati faqat mavjud `V` va `E` larni saqlaydi (`~25k` yozuv), matritsa esa `10 000 * 10 000 = 100 mln` bo'sh `0` larni egallaydi.",
        ru: "Список смежности хранит только существующие связи (`O(V + E)`), тогда как матрица тратит `10 000^2` ячеек на нули.",
        en: "Adjacency lists scale with actual edges `O(V + E)`, avoiding `O(V²)` empty zeros in sparse networks.",
      },
    },
    {
      id: "gq2",
      prompt: {
        uz: "Vaznsiz (unweighted) grafda `start` dan `target` gacha eng kam qirrali (eng qisqa) yo'lni qaysi traversal kafolatlaydi?",
        ru: "Какой обход гарантированно находит кратчайший путь (минимум рёбер) от `start` до `target` в невзвешенном графе?",
        en: "Which traversal guarantees finding the shortest path (fewest edges) from `start` to `target` in an unweighted graph?",
      },
      options: [
        { uz: "DFS (Chuqurlik bo'yicha qidiruv)", ru: "DFS (Поиск в глубину)", en: "DFS (Depth-First Search)" },
        { uz: "BFS (`deque` bilan kenglik bo'yicha qidiruv)", ru: "BFS (Поиск в ширину с `deque`)", en: "BFS (Breadth-First Search with a queue)" },
        { uz: "Faqat Qirralar ro'yxatini teskari o'qish", ru: "Обратный проход по списку рёбер", en: "Reverse scanning the edge list" },
        { uz: "Inorder aylanish", ru: "Симметричный обход (Inorder)", en: "Inorder tree traversal" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "BFS `1`, `2`, `3` qirrali qatlamlarni tartib bilan ko'rgani uchun `target` ni birinchi uchratgan paytdagi yo'li doim eng qisqa bo'ladi.",
        ru: "BFS сначала обходит все вершины на расстоянии 1, затем 2 и т. д., поэтому первое попадание в `target` оптимально по числу рёбер.",
        en: "BFS explores strictly in increasing edge layers (`1, 2, 3, ...`), so the first discovery of `target` is guaranteed shortest.",
      },
    },
    {
      id: "gq3",
      prompt: {
        uz: "Siklli (`A - B - C - A`) grafda `visited` to'plami ishlatilmasa nima yuz beradi?",
        ru: "Что произойдёт при обходе циклического графа (`A - B - C - A`), если не использовать `visited`?",
        en: "What happens if you run BFS or DFS on a cyclic graph (`A - B - C - A`) without a `visited` set?",
      },
      options: [
        { uz: "Avtomatik eng qisqa sikl topiladi", ru: "Алгоритм автоматически найдёт кратчайший цикл", en: "It automatically finds the shortest cycle" },
        { uz: "Tugunlar cheksiz qayta ziyorat qilinib cheksiz sikl (`Infinite Loop` / `RecursionError`) kelib chiqadi", ru: "Вершины будут посещаться бесконечно (`Infinite Loop` или `RecursionError`)", en: "Vertices repeat endlessly, causing an infinite loop or stack overflow" },
        { uz: "BFS to'g'ri tugaydi, faqat DFS sekinlashadi", ru: "BFS завершится, а DFS замедлится", en: "BFS still terminates cleanly, only DFS slows down" },
        { uz: "Hech narsa o'zgarmaydi", ru: "Ничего не изменится", en: "Nothing changes" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Sikl bo'ylab qo'shnilar bir-birini yana navbat/stekka qo'shaveradi va dastur hech qachon to'xtamaydi.",
        ru: "Без запоминания уже пройденных вершин в цикле `A -> B -> C -> A` обход будет повторяться бесконечно.",
        en: "Neighbors along a cycle keep re-queueing or recursing into one another forever unless blocked by `visited`.",
      },
    },
    {
      id: "gq4",
      prompt: {
        uz: "BFS algoritmida `visited.add(nxt)` qachon chaqirilishi eng to'g'ri hisoblanadi?",
        ru: "В какой момент в BFS правильно вызывать `visited.add(nxt)`?",
        en: "When should BFS mark a neighbor `nxt` as `visited`?",
      },
      options: [
        { uz: "Qo'shni `nxt` ni navbatga qo'shish (`q.append(nxt)`) paytida darhol", ru: "Сразу при добавлении соседа в очередь (`q.append(nxt)`)", en: "Immediately when enqueuing `nxt` (`q.append(nxt)`)" },
        { uz: "Butun `while q` tugagandan keyin oxirida", ru: "Один раз после завершения `while q`", en: "After the `while q` loop finishes" },
        { uz: "Faqat `nxt == target` bo'lganda", ru: "Только если `nxt == target`", en: "Only when `nxt == target`" },
        { uz: "`q.popleft()` dan keyin kechiktirib qo'shilsa har doim yaxshiroq", ru: "Лучше всегда откладывать до `popleft()`", en: "Delaying until `popleft()` always avoids duplicate work" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`q.append(nxt)` bilan birga `visited.add(nxt)` yozilsa, umumiy qo'shni `nxt` bir nechta ota tugunlar tomonidan navbatga qayta-qayta qo'shilib ketmaydi.",
        ru: "Пометка сразу при добавлении гарантирует, что общая соседняя вершина попадёт в очередь ровно один раз.",
        en: "Marking upon enqueue guarantees each vertex enters the queue once rather than being queued repeatedly by multiple neighbors.",
      },
    },
    {
      id: "gq5",
      prompt: {
        uz: "Bog'lanmagan grafda `B` va `E` tugunlari boshqa-boshqa orollarda joylashgan va `bfs('A')` faqat `{A, B, C}` ni ko'rdi. `E` ni ham tekshirish uchun nima kerak?",
        ru: "Граф несвязен: `bfs('A')` обошёл только компоненту `{A, B, C}`, не затронув `{D, E}`. Что нужно сделать, чтобы обойти весь граф?",
        en: "In a disconnected graph, `bfs('A')` only reached `{A, B, C}` and missed island `{D, E}`. How do you visit all vertices?",
      },
      options: [
        { uz: "`dfs('A')` chaqirish — DFS orollar orasidan sakrab o'tadi", ru: "Запустить `dfs('A')` — DFS перепрыгивает между компонентами", en: "Run `dfs('A')` instead, which jumps across gaps" },
        { uz: "Barcha tugunlar `V` bo'yicha tashqi sikl (`for v in vertices: if v not in visited`) ishlatish", ru: "Обернуть обход во внешний цикл по всем вершинам `V`: `for v in vertices: if v not in visited`", en: "Loop over every vertex in `V` and launch BFS/DFS whenever `v not in visited`" },
        { uz: "Qo'shnilik matritsasiga o'tish", ru: "Переключиться на матрицу смежности", en: "Switch representation to an Adjacency Matrix" },
        { uz: "`visited` to'plamini olib tashlash", ru: "Убрать множество `visited`", en: "Remove the `visited` set" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Qirra bilan ulanmagan orollarga bitta bosh tugundan yetib bo'lmaydi — tashqi sikl hali ko'rilmagan har bir komponentadan yangi traversal boshlaydi.",
        ru: "Перейти по отсутствующим рёбрам нельзя: внешний цикл запускает обход от каждой ещё не посещённой компоненты.",
        en: "No single starting traversal can cross missing edges; an outer loop over `V` kicks off traversal for each unvisited component.",
      },
    },
  ],
};
