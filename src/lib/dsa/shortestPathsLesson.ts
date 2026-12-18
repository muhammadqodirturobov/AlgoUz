import type { LocalizedText } from "../practice/types";

export interface ShortestPathConceptCard {
  id: string;
  title: LocalizedText;
  leftSide: LocalizedText;
  rightSide: LocalizedText;
}

export interface ShortestPathComparisonRow {
  criterion: LocalizedText;
  dijkstra: LocalizedText;
  bellmanFord: LocalizedText;
}

export interface ShortestPathCodeSnippet {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface ShortestPathExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ShortestPathQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface ShortestPathsLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    concepts: ShortestPathConceptCard[];
    workedExampleTitle: LocalizedText;
    workedExampleSteps: { uz: string[]; ru: string[]; en: string[] };
    applicationsHeading: LocalizedText;
    applications: Array<{ title: LocalizedText; modelNote: LocalizedText }>;
  };
  algorithms: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    dijkstraTitle: LocalizedText;
    dijkstraSummary: LocalizedText;
    bellmanTitle: LocalizedText;
    bellmanSummary: LocalizedText;
    negWarningTitle: LocalizedText;
    negWarningBody: LocalizedText;
    comparisonRows: ShortestPathComparisonRow[];
    commonMistakesTitle: LocalizedText;
    commonMistakes: Array<{ title: LocalizedText; fix: LocalizedText }>;
    snippets: ShortestPathCodeSnippet[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    proofNote: LocalizedText;
    rows: Array<{
      algorithm: LocalizedText;
      time: string;
      space: string;
      note: LocalizedText;
    }>;
  };
  hints: LocalizedText[];
  exercises: ShortestPathExercise[];
  quiz: ShortestPathQuizQuestion[];
}

export const SHORTEST_PATHS_LESSON: ShortestPathsLessonContent = {
  slug: "shortest-paths",
  estimatedMinutes: 60,
  title: {
    uz: "Eng qisqa yo'llar: Dijkstra va Bellman-Ford",
    ru: "Кратчайшие пути: Дейкстра и Беллман — Форд",
    en: "Shortest Paths: Dijkstra & Bellman-Ford",
  },
  subtitle: {
    uz: "Vaznli graflar, qirra yumshatish (relaxation), `heapq` ustuvor navbati, manfiy vaznlar va manfiy sikllarni aniqlash.",
    ru: "Взвешенные графы, релаксация рёбер, куча `heapq` в Дейкстре, отрицательные веса и поиск отрицательных циклов.",
    en: "Master edge relaxation, greedy min-heap Dijkstra `O((V + E) log V)`, stale heap skipping, `O(VE)` Bellman-Ford, path reconstruction, and negative-cycle detection.",
  },
  objectives: {
    uz: [
      "Vaznsiz BFS (qirralar soni) va vaznli eng qisqa yo'l (qirra vaznlari yig'indisi) o'rtasidagi farqni tushunish.",
      "Qirra yumshatish (`dist[u] + w < dist[v]`) va `parent` orqali eng qisqa yo'lni qayta tiklashni yozish.",
      "Dijkstra algoritmi (`heapq` + eskirgan yozuvlarni o'tkazib yuborish) va uning manfiy vaznda nima uchun xato qilishini isbotlash.",
      "Bellman-Ford algoritmining `V - 1` ta yurishi va `V`-yurishda manfiy siklni aniqlash mexanizmini o'rganish.",
    ],
    ru: [
      "Понимать разницу между числом рёбер (BFS) и суммарным весом пути во взвешенном графе.",
      "Применять релаксацию рёбер (`dist[u] + w < dist[v]`) и восстанавливать маршрут через массив `parent`.",
      "Реализовать алгоритм Дейкстры с `heapq` (включая пропуск устаревших записей) и знать, почему он ломается на отрицательных весах.",
      "Понимать `V - 1` итерацию Беллмана — Форда и обнаружение отрицательных циклов на `V`-м проходе.",
    ],
    en: [
      "Distinguish unweighted hop-count (BFS) from total edge-weight shortest paths in directed and undirected weighted graphs.",
      "Apply edge relaxation (`dist[u] + w < dist[v]`) and reconstruct full paths via predecessor (`parent`) pointers.",
      "Implement binary-heap Dijkstra with stale-entry filtering (`O((V + E) log V)`) and prove why negative weights invalidate its greedy step.",
      "Use Bellman-Ford's `V - 1` edge passes (`O(VE)`) to handle negative weights and catch reachable negative cycles on pass `V`.",
    ],
  },
  whyItMatters: {
    uz: "GPS navigatsiya, internet paketlarini marshrutlash (OSPF) va moliyaviy valyuta arbitraj tizimlari aynan vaznli graflarda eng qisqa yo'l va manfiy sikllarni topish algoritmlariga tayanadi.",
    ru: "Навигаторы (построение маршрута по времени, а не числу поворотов), сетевая маршрутизация (OSPF) и поиск валютного арбитража опираются на алгоритмы поиска кратчайших путей.",
    en: "GPS navigation (minimizing travel minutes instead of turns), internet routing protocols (OSPF), and currency arbitrage detectors rely directly on weighted shortest paths and negative-cycle detection.",
  },
  fundamentals: {
    heading: {
      uz: "A. Vaznli graflar, Relaxation va Yo'lni tiklash",
      ru: "A. Взвешенные графы, релаксация и восстановление пути",
      en: "A. Weighted Graphs, Relaxation & Path Reconstruction",
    },
    lead: {
      uz: "Oddiy BFS eng kam qirralar sonini topadi, lekin masofa yoki narx bir xil bo'lmaganda, 3 ta arzon qirra (jami `2 + 1 + 2 = 5`) bitta qimmat qirradan (`10`) arzonroq bo'lishi mumkin.",
      ru: "Обычный BFS минимизирует число шагов, но при разных весах путь из трёх лёгких рёбер (`2 + 1 + 2 = 5`) может быть выгоднее одного тяжёлого ребра (`10`).",
      en: "Unweighted BFS minimizes hop count, whereas weighted shortest paths minimize the sum of edge weights: taking two cheap roads (`2 + 3 = 5`) beats one expensive highway (`12`).",
    },
    concepts: [
      {
        id: "relaxation-rule",
        title: {
          uz: "Qirra yumshatish (`Edge Relaxation`)",
          ru: "Релаксация ребра (`Edge Relaxation`)",
          en: "Edge Relaxation (`dist[u] + w < dist[v]`)",
        },
        leftSide: {
          uz: "Barcha tugunlarga dastlabki masofa `∞`, faqat boshlang'ich tugun uchun `dist[source] = 0` qo'yiladi. `dist[v]` — hozirgacha topilgan eng yaxshi yuqori chegara.",
          ru: "Изначально `dist[source] = 0`, а для остальных `dist[v] = ∞`. Массив `dist` хранит лучшую найденную оценку стоимости от источника.",
          en: "Initialize `dist[source] = 0` and all other `dist[v] = ∞`. Each `dist[v]` acts as a shrinking upper bound on true shortest cost.",
        },
        rightSide: {
          uz: "Agar `dist[u] != ∞` va `dist[u] + w < dist[v]` bo'lsa, `u` orqali qisqaroq yo'l topildi: `dist[v] = dist[u] + w` va `parent[v] = u` yangilanadi.",
          ru: "Если `dist[u] != ∞` и `dist[u] + w < dist[v]`, то путь через `u` короче: обновляем `dist[v] = dist[u] + w` и `parent[v] = u`.",
          en: "Whenever `dist[u] + w(u, v) < dist[v]`, routing through `u` beats our current path to `v`, so we tighten `dist[v] = dist[u] + w` and set `parent[v] = u`.",
        },
      },
      {
        id: "path-reconstruction",
        title: {
          uz: "`parent` (ajdod) ko'rsatkichlari orqali yo'lni tiklash",
          ru: "Восстановление маршрута через `parent`",
          en: "Predecessor (`parent`) Path Reconstruction & Equal-Cost Ties",
        },
        leftSide: {
          uz: "Har safar `dist[v]` yaxshilanganda `parent[v] = u` yozib boramiz. Oxirida `target` dan `source` gacha orqaga yurib `.reverse()` qilsak to'liq marshrut chiqadi.",
          ru: "При каждой успешной релаксации сохраняем `parent[v] = u`. Затем идём от `target` назад к `source` и переворачиваем список.",
          en: "Storing `parent[v] = u` during relaxation lets us walk backward from `target` to `None` in `O(V)` steps and reverse for the full path.",
        },
        rightSide: {
          uz: "Agar bir xil minimal qiymatga ega ikkita yo'l bo'lsa (`A->C->F = 8` va `A->B->D->F = 8`), qat'iy `<` tengsizlik birinchi topilgan teng-qiymatli yo'lni saqlaydi.",
          ru: "Если есть два маршрута одинаковой минимальной стоимости (`8` и `8`), строгое `<` оставляет первый найденный оптимальный путь.",
          en: "When multiple routes tie for the lowest total cost, using strict `<` keeps whichever equal-cost optimal path relaxed `v` first.",
        },
      },
      {
        id: "stale-heap",
        title: {
          uz: "Dijkstrada eskirgan heap yozuvlari (`if d > dist[u]: continue`)",
          ru: "Устаревшие записи в куче Дейкстры",
          en: "Priority Queue & Stale Heap Entries in Python `heapq`",
        },
        leftSide: {
          uz: "Python `heapq` da mavjud tugun qiymatini joyida pasaytirish (`decrease-key`) yo'q; shuning uchun `dist[v]` kamaysa yangi `(yangi_d, v)` juftligi push qilinadi.",
          ru: "В `heapq` в Python нет операции decrease-key, поэтому при улучшении `dist[v]` мы просто кладём в кучу новую пару `(new_d, v)`.",
          en: "Python's `heapq` has no O(log V) decrease-key. Instead, whenever `dist[v]` drops, we push a fresh `(new_dist, v)` tuple while the old one stays inside the heap.",
        },
        rightSide: {
          uz: "Pop qilinganda `if d > dist[u]: continue` qatori eskirgan qimmat nusxalarni darhol tashlab yuboradi — aks holda bitta tugun qayta ishlanib murakkablik buziladi.",
          ru: "При извлечении проверка `if d > dist[u]: continue` мгновенно отбрасывает устаревшую дорогую копию, не тратя лишний обход соседей.",
          en: "Upon popping `(d, u)`, `if d > dist[u]: continue` discards outdated heap entries immediately so finalized nodes never re-expand neighbors.",
        },
      },
      {
        id: "why-dijkstra-fails",
        title: {
          uz: "Nima uchun Dijkstra manfiy vaznlarda XATO qiladi?",
          ru: "Почему Дейкстра ошибается при отрицательных весах?",
          en: "Why Greedy Dijkstra Fails on Negative Edge Weights",
        },
        leftSide: {
          uz: "Dijkstra minimal masofali `u` ni heapdan olganda uni YAKUNIY deb hisoblaydi, chunki barcha kelajak qirralari `>= 0` bo'lsa, masofa faqat oshadi.",
          ru: "Дейкстра считает, что извлечённая вершина `u` с минимальным `dist` уже окончательна: при весах `>= 0` обходные пути не могут стать короче.",
          en: "Dijkstra assumes once `u` is the smallest unvisited vertex, future detours through larger nodes (`dist >= d`) can only add `>= 0` cost.",
        },
        rightSide: {
          uz: "Misol: `A -> C (2)`, `A -> B (5)`, `B -> C (-6)`. Dijkstra `C = 2` ni oldin yakunlab qo'yadi va keyin `A -> B -> C` (`5 - 6 = -1`) ni topa olmaydi!",
          ru: "Контрпример: `A -> C (2)`, `A -> B (5)`, `B -> C (-6)`. Дейкстра закроет `C = 2` до обработки `B` и пропустит путь `5 - 6 = -1`!",
          en: "Counterexample: `A -> C (2)`, `A -> B (5)`, `B -> C (-6)`. Dijkstra pops and locks `C = 2` first, missing the `-1` route through `B`!",
        },
      },
    ],
    workedExampleTitle: {
      uz: "Jonli misol: `A -> B (4)`, `A -> C (2)`, `C -> B (1)`, `B -> D (3)`, `C -> D (8)`",
      ru: "Пошаговый пример Дейкстры: `A -> B (4)`, `A -> C (2)`, `C -> B (1)`, `B -> D (3)`, `C -> D (8)`",
      en: "Worked Dijkstra Trace: Stale Entry Skipping & Relaxation (`A -> B: 4, A -> C: 2, C -> B: 1, B -> D: 3`)",
    },
    workedExampleSteps: {
      uz: [
        "1-qadam: `dist[A] = 0`, qolganlar `∞`. Heap: `[(0, A)]`. Pop `(0, A)` -> `B: 4`, `C: 2` yangilanadi. Heap: `[(2, C), (4, B)]`.",
        "2-qadam: Eng kichik `(2, C)` chiqadi (`C = 2` yakunlandi). `C -> B (1)` yumshatiladi: `2 + 1 = 3 < 4`! Yangi `(3, B)` push qilinadi (`parent[B] = C`).",
        "3-qadam: Heapda endi `[(3, B), (4, B), (10, D)]` bor. Keyingi pop `(3, B)` — to'g'ri minimal qiymat, `D` esa `3 + 3 = 6` ga tushadi (`parent[D] = B`).",
        "4-qadam: Keyin eski `(4, B)` chiqqanda `4 > dist[B] (3)` bo'lgani uchun darhol `continue` bilan tashlab yuboriladi!",
        "5-qadam: Yakuniy yo'l `A -> D`: `parent` orqali `D <- B <- C <- A` -> `[A, C, B, D]` (jami vazn `6`).",
      ],
      ru: [
        "Шаг 1: `dist[A] = 0`. Pop `(0, A)`: обновляем `dist[B] = 4`, `dist[C] = 2`. Куча: `[(2, C), (4, B)]`.",
        "Шаг 2: Pop `(2, C)` — `C` зафиксирована с ценой `2`. Релаксируем `C -> B (1)`: `2 + 1 = 3 < 4`! Кладём `(3, B)` и обновляем `parent[B] = C`.",
        "Шаг 3: В куче `[(3, B), (4, B), (10, D)]`. Извлекаем `(3, B)`, обновляем `dist[D] = 3 + 3 = 6` (`parent[D] = B`).",
        "Шаг 4: Когда доходит очередь до старой пары `(4, B)`, условие `4 > dist[B] (3)` отбрасывает её без обработки соседей.",
        "Шаг 5: Восстановление пути `A -> D`: `D <- B <- C <- A` даёт оптимальный маршрут `[A, C, B, D]` со стоимостью `6`.",
      ],
      en: [
        "Step 1: Start `dist[A] = 0`, heap `[(0, A)]`. Pop `(0, A)` -> relax `dist[B] = 4`, `dist[C] = 2` (`heap = [(2, C), (4, B)]`).",
        "Step 2: Pop smallest `(2, C)` (locked at `2`). Relax `C -> B (1)`: `2 + 1 = 3 < 4` -> tighten `dist[B] = 3`, `parent[B] = C`, push `(3, B)`.",
        "Step 3: Pop `(3, B)` (beats stale `(4, B)`) -> relax `B -> D (3)` so `dist[D] = 6`, `parent[D] = B`.",
        "Step 4: Later, stale `(4, B)` pops with `4 > dist[B] (3)` and is discarded cleanly by `if d > dist[u]: continue`.",
        "Step 5: Walk `parent` backward from `D`: `D <- B <- C <- A` -> shortest path `[A, C, B, D]` (total cost `6`).",
      ],
    },
    applicationsHeading: {
      uz: "Amaliy qo'llanilishi",
      ru: "Реальные применения",
      en: "Real-World Applications",
    },
    applications: [
      {
        title: { uz: "GPS va Xarita Navigatsiyasi", ru: "GPS-навигация и карты", en: "Navigation & Route Planning" },
        modelNote: {
          uz: "Chorrahalar = tugunlar, yo'l qismlari = ijobiy vaqt/masofa vaznlari. Barcha vaznlar musbat bo'lgani uchun Dijkstra (`va A*`) eng tezkor tanlov.",
          ru: "Перекрёстки — вершины, дороги — положительные веса (время/дистанция). Дейкстра и A* строят маршрут за миллисекунды.",
          en: "Intersections are vertices; positive travel times are edge weights. Non-negative weights make Dijkstra (and A*) ideal for fast turn-by-turn routing.",
        },
      },
      {
        title: { uz: "Tarmoq marshrutlash protokollari (OSPF / BGP)", ru: "Сетевая маршрутизация (OSPF)", en: "Network Packet Routing (OSPF)" },
        modelNote: {
          uz: "OSPF routerlari kechikish (latency) vaznlariga ko'ra eng tezkor yo'lni Dijkstra orqali hisoblaydi; taqsimlangan routing (RIP) esa Bellman-Ford g'oyasini qo'llaydi.",
          ru: "OSPF использует алгоритм Дейкстры по весам задержки каналов, а дистанционно-векторные протоколы (RIP) — идею Беллмана — Форда.",
          en: "OSPF routers run Dijkstra over link-latency graphs, while distance-vector protocols (like RIP) distribute edge relaxations much like Bellman-Ford.",
        },
      },
      {
        title: { uz: "Valyuta ayirboshlash va Arbitraj (Manfiy sikllar)", ru: "Валютный арбитраж и отрицательные циклы", en: "Currency Arbitrage & Negative Cycles" },
        modelNote: {
          uz: "Valyuta kurslari ko'paytmasini `-log(rate)` yordamida qo'shishga aylantirsak, `kurslar ko'paytmasi > 1` (foyda sikli) aynan yig'indisi `< 0` bo'lgan MANFIY SIKL ga aylanadi — buni Bellman-Ford topadi!",
          ru: "Заменив курсы на веса `-log(rate)`, произведение `> 1` превращается в сумму `< 0`. Так цикл выгодного обмена валют (арбитраж) ищется как отрицательный цикл в Беллмане — Форде!",
          en: "Converting exchange rates via `-log(rate)` turns multiplicative gain (`product > 1`) into additive sum `< 0` — making currency arbitrage loops negative-weight cycles caught by Bellman-Ford Pass `V`!",
        },
      },
      {
        title: { uz: "O'yin AI va Logistika zanjirlari", ru: "Игровой ИИ и логистика с бонусами/штрафами", en: "Resource Routing with Rebates / Penalties" },
        modelNote: {
          uz: "Yoqilg'i xarajati (musbat) va energiya bonusi/chegirma (manfiy vazn) aralash tarmoqlarda faqat Bellman-Ford to'g'ri natija va sikl himoyasini beradi.",
          ru: "Если переходы могут давать скидки/бонусы (отрицательные веса), Дейкстру применять нельзя — нужен Беллман — Форд.",
          en: "When transitions combine positive costs and negative rebates/credits, Dijkstra risks premature locking — use Bellman-Ford.",
        },
      },
    ],
  },
  algorithms: {
    heading: {
      uz: "B. Dijkstra vs Bellman-Ford: Mexanizm va Farqlar",
      ru: "B. Дейкстра против Беллмана — Форда",
      en: "B. Dijkstra vs Bellman-Ford Explained",
    },
    subtitle: {
      uz: "Dijkstra eng arzon tugunni ochko'zlik (greedy) bilan tanlaydi (`>= 0` sharti bilan tez); Bellman-Ford esa barcha qirralarni `V - 1` marta yumshatib manfiy vaznlarni ham, manfiy sikllarni ham hal qiladi.",
      ru: "Дейкстра жадно выбирает ближайшую вершину за `O((V + E) log V)`, а Беллман — Форд релаксирует все рёбра `V - 1` раз за `O(VE)`, работая и с отрицательными весами.",
      en: "Dijkstra greedily commits the minimum tentative vertex (`O((V + E) log V)` for weights `>= 0`); Bellman-Ford relaxes every edge for `V - 1` passes (`O(VE)`) to tolerate negative edges and expose negative cycles.",
    },
    dijkstraTitle: {
      uz: "1. Dijkstra algoritmi (`heapq` min-heap, vaznlar `>= 0`)",
      ru: "1. Алгоритм Дейкстры (`heapq`, веса `>= 0`)",
      en: "1. Dijkstra's Algorithm (Binary Min-Heap, Weights `>= 0` Only)",
    },
    dijkstraSummary: {
      uz: "Har qadamda `dist` eng kichik tugun `u` ni `heapq.heappop` bilan olamiz. Agar `d > dist[u]` bo'lsa tashlab yuboramiz. Aks holda `u` yakuniy hisoblanadi va barcha qo'shnilar `v` yumshatilib yangi `(dist[v], v)` heapga qo'shiladi.",
      ru: "Извлекаем из min-кучи вершину `u` с наименьшим `dist`. Если запись устарела (`d > dist[u]`), пропускаем. Иначе `dist[u]` окончательно, и мы релаксируем всех соседей `v`.",
      en: "Pop the vertex `u` with smallest `dist`. Skip if stale (`d > dist[u]`). Otherwise `dist[u]` is final; relax every outgoing edge `(u, v, w)` and push improved pairs into `heapq`.",
    },
    bellmanTitle: {
      uz: "2. Bellman-Ford algoritmi (`V - 1` yurish + `V`-yurish sikl tekshiruvi)",
      ru: "2. Алгоритм Беллмана — Форда (`V - 1` проходов + проверка на `V`-м проходе)",
      en: "2. Bellman-Ford Algorithm (`V - 1` Passes + Pass `V` Cycle Check)",
    },
    bellmanSummary: {
      uz: "`V` tugunli grafda siklsiz istalgan eng qisqa yo'l ko'pi bilan `V - 1` ta qirradan iborat. Barcha `E` qirralarni `V - 1` marta aylansak, eng qisqa masofalar albatta yetib boradi. Agar `V`-yurishda ham bitta qirra kamaysa — demak manfiy sikl bor!",
      ru: "Любой простой путь содержит не более `V - 1` рёбер. После `V - 1` полных проходов релаксации все корректные расстояния найдены. Если на `V`-м проходе хотя бы одно ребро снова улучшается — найден достижимый отрицательный цикл!",
      en: "Any simple path has at most `V - 1` edges, so repeating relaxation over all `E` edges for `V - 1` passes propagates all optimal distances. Any improvement on Pass `V` proves a reachable negative cycle!",
    },
    negWarningTitle: {
      uz: "Muhim farq: Manfiy qirra (`B -> C: -6`) vs Manfiy sikl (`B -> C -> D -> B` yig'indisi < 0)",
      ru: "Различайте: отрицательное ребро vs отрицательный цикл",
      en: "Critical Distinction: Negative Edge vs Negative-Weight Cycle",
    },
    negWarningBody: {
      uz: "Grafda manfiy vaznli qirra bo'lishi mumkin, lekin sikl yig'indisi musbat (yoki siklsiz) bo'lsa, eng qisqa yo'l yaxshi aniqlanadi — buni Bellman-Ford topadi, Dijkstra esa XATO qiladi. Agar yopiq siklning umumiy vazni `< 0` bo'lsa, siklni cheksiz aylanib qiymatni `-∞` ga tushirish mumkin, shuning uchun eng qisqa yo'l mavjud EMAS!",
      ru: "Если в графе есть отрицательное ребро, но нет цикла с отрицательной суммой — кратчайшие пути существуют и Беллман — Форд их находит (а Дейкстра ошибается). Если же сумма весов замкнутого цикла `< 0`, цену можно уменьшать до `-∞` — пути не определены.",
      en: "A graph can have negative edges WITHOUT a negative cycle — here shortest paths are finite and Bellman-Ford solves them accurately (while Dijkstra is invalid). Only when a closed cycle sums to `< 0` does cost plunge toward `-∞` and no finite shortest path exists.",
    },
    comparisonRows: [
      {
        criterion: { uz: "Qirra vaznlari", ru: "Допустимые веса рёбер", en: "Allowed Edge Weights" },
        dijkstra: { uz: "Faqat `w >= 0` (manfiy bo'lmagan)", ru: "Только `w >= 0` (неотрицательные)", en: "Non-negative only (`w >= 0`)" },
        bellmanFord: { uz: "Musbat, nol va manfiy vaznlar", ru: "Положительные, нулевые и отрицательные", en: "Positive, zero, and negative edges" },
      },
      {
        criterion: { uz: "Manfiy siklni aniqlash", ru: "Поиск отрицательных циклов", en: "Negative-Cycle Detection" },
        dijkstra: { uz: "Yo'q (manfiy vaznda noto'g'ri ishlaydi)", ru: "Нет (даёт неверный ответ при `w < 0`)", en: "No (invalid whenever any edge `w < 0`)" },
        bellmanFord: { uz: "Ha (`V`-yurishda yumshatish tekshiriladi)", ru: "Да (проверка релаксации на `V`-м проходе)", en: "Yes (Pass `V` relaxation test)" },
      },
      {
        criterion: { uz: "Vaqt murakkabligi", ru: "Временная сложность", en: "Time Complexity" },
        dijkstra: { uz: "`O((V + E) log V)` (binary heap)", ru: "`O((V + E) log V)` (двоичная куча)", en: "`O((V + E) log V)` with binary heap" },
        bellmanFord: { uz: "`O(V · E)` (`V - 1` marta `E` qirra)", ru: "`O(V · E)` (`V - 1` раз по `E` рёбрам)", en: "`O(V · E)` (`V - 1` passes over `E` edges)" },
      },
      {
        criterion: { uz: "Qachon ishlatish kerak?", ru: "Когда применять?", en: "Best Use Case" },
        dijkstra: { uz: "Katta musbat graflar: GPS xaritalar, o'yin yo'llari, OSPF", ru: "Большие графы с `w >= 0`: карты, маршрутизация", en: "Large non-negative graphs: GPS, routing, game grids" },
        bellmanFord: { uz: "Manfiy vaznlar (chegirmalar, arbitraj) yoki manfiy sikl tekshiruvi", ru: "Отрицательные веса, арбитраж или проверка на отрицательный цикл", en: "Negative edge weights, rebates, or currency arbitrage cycles" },
      },
    ],
    commonMistakesTitle: {
      uz: "Ko'p uchraydigan 4 ta xato",
      ru: "4 частые ошибки",
      en: "4 Common Implementation Mistakes",
    },
    commonMistakes: [
      {
        title: {
          uz: "1. Dijkstrada `if d > dist[u]: continue` ni unutish",
          ru: "1. Забыть проверку `if d > dist[u]: continue` в Дейкстре",
          en: "1. Forgetting `if d > dist[u]: continue` in Dijkstra",
        },
        fix: {
          uz: "Eskirgan `(4, B)` heapdan chiqqanda qo'shnilarni qayta tekshirib yuboradi va zich graflarda `O(E² log V)` gacha sekinlashishga olib keladi.",
          ru: "Без отсечения устаревших записей вершина будет пересчитываться повторно, резко замедляя плотные графы.",
          en: "Expanding stale heap pops repeatedly re-scans edges out of `u` and degrades runtime on dense graphs.",
        },
      },
      {
        title: {
          uz: "2. Manfiy qirra bor grafga Dijkstra ishlatish",
          ru: "2. Запускать Дейкстру при наличии отрицательных рёбер",
          en: "2. Running Dijkstra when any negative edge exists",
        },
        fix: {
          uz: "Hattoki bitta manfiy qirra ham allaqachon pop qilingan tugun masofasini keyinroq pasaytirib yuborishi mumkin. `w < 0` bo'lsa Bellman-Ford ga o'ting.",
          ru: "Даже одно ребро `w < 0` нарушает жадный инвариант: закрытая вершина может нуждаться в улучшении позже.",
          en: "Even a single negative edge violates the greedy lock-in proof — switch to Bellman-Ford as soon as any `w < 0` exists.",
        },
      },
      {
        title: {
          uz: "3. Bellman-Ford da `dist[u] != ∞` shartini tekshirmaslik",
          ru: "3. Релаксировать недостижимое ребро в Беллмане — Форде",
          en: "3. Relaxing from `dist[u] == inf` without checking reachability",
        },
        fix: {
          uz: "`math.inf + (-5)` hali ham `math.inf` bo'lib qoladi (`inf < inf` false), lekin ba'zi tillarda (`10**9`) integer overflow yoki noto'g'ri chegara chiqaradi. Doim `if dist[u] != float('inf')` yozing!",
          ru: "При использовании числовой константы `INF` выражение `INF + (-5) < INF` сработает ложно! Всегда проверяйте `dist[u] != INF` перед релаксацией.",
          en: "If using a finite sentinel like `10**9` instead of `math.inf`, `INF + (-5) < INF` falsely triggers! Always guard with `if dist[u] != float('inf')`.",
        },
      },
      {
        title: {
          uz: "4. Manfiy qirrali yo'naltirilmagan grafda manfiy siklni sezmaslik",
          ru: "4. Забыть, что отрицательное неориентированное ребро — это сразу цикл",
          en: "4. Missing that a negative UNDIRECTED edge forms an immediate cycle",
        },
        fix: {
          uz: "Yo'naltirilmagan grafda `u --(-3)-- v` qirrasi `u -> v -> u` bo'ylab har ikki yo'nalishda `-3 + -3 = -6` manfiy sikl hosil qiladi!",
          ru: "В неориентированном графе ребро веса `-3` позволяет ходить туда-обратно (`u -> v -> u` = `-6`), создавая отрицательный цикл.",
          en: "In an undirected graph, any edge with weight `-3` allows infinite `u -> v -> u` ping-pong (`-6` per round-trip)!",
        },
      },
    ],
    snippets: [
      {
        id: "sp-dijkstra-snippet",
        title: {
          uz: "Dijkstra algoritmi (`heapq` + eskirgan yozuvlar + yo'lni tiklash)",
          ru: "Алгоритм Дейкстры на Python (`heapq` + восстановление пути)",
          en: "Dijkstra's Algorithm in Python (`heapq` + Stale Skip + Path)",
        },
        caption: {
          uz: "Faqat `w >= 0` vaznlar uchun `O((V + E) log V)`.",
          ru: "Работает за `O((V + E) log V)` при весах `>= 0`.",
          en: "`O((V + E) log V)` for non-negative edge weights.",
        },
        code: `import heapq

def dijkstra(adj: dict[str, list[tuple[str, int]]], start: str, target: str):
    dist = {node: float("inf") for node in adj}
    parent = {node: None for node in adj}
    dist[start] = 0
    pq = [(0, start)]

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue  # Skip stale heap entry
        if u == target:
            break
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                parent[v] = u
                heapq.heappush(pq, (dist[v], v))

    if dist[target] == float("inf"):
        return None, []
    path, curr = [], target
    while curr is not None:
        path.append(curr)
        curr = parent[curr]
    return dist[target], list(reversed(path))

graph = {
    "A": [("B", 4), ("C", 2)],
    "B": [("D", 3)],
    "C": [("B", 1), ("D", 8)],
    "D": [],
}
print(dijkstra(graph, "A", "D"))`,
      },
      {
        id: "sp-bellman-snippet",
        title: {
          uz: "Bellman-Ford algoritmi (`V - 1` yurish + manfiy sikl tekshiruvi)",
          ru: "Алгоритм Беллмана — Форда на Python (проверка отрицательного цикла)",
          en: "Bellman-Ford in Python (`V - 1` Passes + Pass `V` Cycle Check)",
        },
        caption: {
          uz: "Manfiy vaznlarni qo'llab-quvvatlaydi va manfiy siklni aniqlaydi (`O(VE)`).",
          ru: "Допускает отрицательные веса и ловит циклы на `V`-м проходе (`O(VE)`).",
          en: "Handles negative edges and catches reachable negative cycles in `O(VE)`.",
        },
        code: `def bellman_ford(vertices: list[str], edges: list[tuple[str, str, int]], start: str):
    dist = {v: float("inf") for v in vertices}
    parent = {v: None for v in vertices}
    dist[start] = 0

    for _ in range(len(vertices) - 1):
        changed = False
        for u, v, w in edges:
            if dist[u] != float("inf") and dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                parent[v] = u
                changed = True
        if not changed:
            break  # Early stop once distances converge

    # Pass V: any further relaxation proves a reachable negative cycle
    for u, v, w in edges:
        if dist[u] != float("inf") and dist[u] + w < dist[v]:
            return dist, parent, True

    return dist, parent, False

print(bellman_ford(["A", "B", "C"], [("A", "C", 2), ("A", "B", 5), ("B", "C", -6)], "A"))`,
      },
    ],
  },
  complexity: {
    heading: {
      uz: "C. Murakkablik tahlili",
      ru: "C. Анализ сложности",
      en: "C. Time & Space Complexity Comparison",
    },
    subtitle: {
      uz: "Qachon `O((V + E) log V)` tezligi va qachon `O(V · E)` umumiy qamrovi kerakligini solishtiring.",
      ru: "Сравнение логарифмического преимущества кучи в Дейкстре и универсальности `O(VE)` в Беллмане — Форде.",
      en: "Understand why Dijkstra scales gracefully with a binary heap while Bellman-Ford trades `O(VE)` runtime for full generality.",
    },
    proofNote: {
      uz: "Nima uchun binary-heap Dijkstra `O((V + E) log V)`? Eng yomon holda har bir qirra muvaffaqiyatli yumshatilib heapga push qilinishi mumkin, demak heap hajmi `<= E`. `log(E) <= log(V²) = 2 log(V)`, shuning uchun har bir heap amali `O(log V)`, jami esa `O((V + E) log V)`!",
      ru: "Почему Дейкстра с двоичной кучей стоит `O((V + E) log V)`? В кучу может попасть до `E` записей, но `log(E) <= log(V²) = 2 log V`. Суммарно до `V` извлечений и `E` релаксаций по `O(log V)` дают `O((V + E) log V)`.",
      en: "Why is binary-heap Dijkstra `O((V + E) log V)`? Because stale entries keep heap size `<= E`, and `log(E) <= log(V²) = 2 log(V) = O(log V)`. Visiting `V` finalized nodes plus pushing at most `E` edge relaxations takes `O((V + E) log V)` total time.",
    },
    rows: [
      {
        algorithm: { uz: "Dijkstra (`heapq` binary heap)", ru: "Дейкстра (двоичная куча `heapq`)", en: "Dijkstra (Binary Min-Heap)" },
        time: "O((V + E) log V)",
        space: "O(V + E)",
        note: { uz: "Faqat `w >= 0` qirralar uchun optimal umumiy algoritm", ru: "Быстрый стандарт для графов с `w >= 0`", en: "Fastest standard choice whenever all weights `>= 0`" },
      },
      {
        algorithm: { uz: "Bellman-Ford (`V - 1` yurish)", ru: "Беллман — Форд (`V - 1` проходов)", en: "Bellman-Ford (`V - 1` Edge Passes)" },
        time: "O(V · E)",
        space: "O(V)",
        note: { uz: "`dist`/`parent` uchun `O(V)`, manfiy vazn va siklni aniqlaydi", ru: "`O(V)` доп. памяти; работает с `w < 0` и ловит циклы", en: "`O(V)` auxiliary space; handles `w < 0` & flags negative cycles" },
      },
      {
        algorithm: { uz: "Vaznsiz BFS (teng vaznlar = `1`)", ru: "BFS без весов (единичные веса)", en: "Unweighted BFS (Unit Weights = 1)" },
        time: "O(V + E)",
        space: "O(V)",
        note: { uz: "Barcha qirralar `1` bo'lsa `log V` omilisiz tezroq", ru: "Быстрее Дейкстры, если все веса равны 1", en: "Avoids the `log V` heap factor when every edge has weight 1" },
      },
      {
        algorithm: { uz: "DAG Eng qisqa yo'l (Toposort + 1 yurish)", ru: "Кратчайший путь в DAG (Топосорт)", en: "DAG Shortest Path (Toposort + 1 Pass)" },
        time: "O(V + E)",
        space: "O(V + E)",
        note: { uz: "Siklsiz graflarda manfiy vaznlar bilan ham `O(V + E)`!", ru: "В ацикличных графах работает с `w < 0` за `O(V + E)`!", en: "In directed acyclic graphs, even negative edges run in `O(V + E)`" },
      },
    ],
  },
  hints: [
    {
      uz: "1-maslahat: Qirralarda manfiy son ko'rsangiz darhol to'xtang! Dijkstra bitta manfiy qirra tufayli noto'g'ri javob berishi mumkin — Bellman-Ford (yoki DAG bo'lsa Toposort) ishlating.",
      ru: "Подсказка 1: Увидев хотя бы одно ребро с отрицательным весом, не используйте Дейкстру — её жадный выбор больше не гарантирует минимум. Переходите на Беллмана — Форда.",
      en: "Hint 1: Always inspect edge weights first! Even one negative edge breaks Dijkstra's greedy finality proof — choose Bellman-Ford instead.",
    },
    {
      uz: "2-maslahat: Python `heapq` da eskirgan yozuvlarni o'chirish shart emas; pop qilganda `if d > dist[u]: continue` tekshiruvi yetarli.",
      ru: "Подсказка 2: В Python `heapq` не нужно удалять старую запись элемента; при `heappop` достаточно проверить `if d > dist[u]: continue`.",
      en: "Hint 2: You don't need to delete old entries from Python's `heapq` — simply write `if d > dist[u]: continue` right after `heappop`.",
    },
    {
      uz: "3-maslahat: Bellman-Ford da `V - 1` ta yurishdan keyin qo'shimcha `V`-yurish qiling: agar bitta qirra yana `dist[u] + w < dist[v]` shartini bajarsa, manfiy sikl mavjud.",
      ru: "Подсказка 3: После `V - 1` итераций Беллмана — Форда сделайте ещё одну (`V`-ю) проверку по всем рёбрам: если расстояние уменьшилось, в графе есть отрицательный цикл.",
      en: "Hint 3: After `V - 1` Bellman-Ford passes, run one extra (`V`-th) scan across all edges — any relaxation proves a reachable negative cycle.",
    },
  ],
  exercises: [
    {
      id: "sp-ex-1",
      title: {
        uz: "1-mashq: Nima uchun Dijkstra bu manfiy qirrada adashadi?",
        ru: "Упражнение 1: Почему Дейкстра ошибается на этом графе?",
        en: "Exercise 1: Why Dijkstra Gives the Wrong Answer Here",
      },
      code: `# Start = 'A', edges: A -> C (weight 2), A -> B (weight 5), B -> C (weight -6)
# Dijkstra pops (0, A), pushes (2, C) and (5, B)`,
      reasoningSteps: {
        uz: [
          "1-pop: `pq` da `(2, C)` va `(5, B)` turibdi. `heapq` eng kichik `(2, C)` ni oladi va `dist[C] = 2` ni YAKUNIY deb belgilaydi.",
          "2-pop: Keyin `(5, B)` chiqadi. `B -> C (-6)` ko'rilganda `5 + (-6) = -1 < 2` aslida qisqaroq yo'l!",
          "Agar `C` allaqachon `visited/finalized` deb qulflangan bo'lsa, Dijkstra `-1` ni o'tkazib yuboradi (to'g'ri javob Bellman-Ford da `-1`).",
        ],
        ru: [
          "Шаг 1: В куче `(2, C)` и `(5, B)`. Дейкстра первой достаёт `(2, C)` и закрывает вершину `C` со значением `2`.",
          "Шаг 2: Далее извлекается `(5, B)`, где ребро `B -> C (-6)` даёт `5 - 6 = -1 < 2`!",
          "Классическая Дейкстра с флагом `finalized` пропускает уже закрытую `C` и ошибочно возвращает `2` вместо `-1`.",
        ],
        en: [
          "Pop 1: The min-heap holds `(2, C)` and `(5, B)`, so Dijkstra pops and finalizes `C` with distance `2`.",
          "Pop 2: `(5, B)` pops next and examines edge `B -> C (-6)`: `5 + (-6) = -1 < 2`!",
          "Because `C` was prematurely marked finalized, greedy Dijkstra returns wrong cost `2` instead of `-1` (Bellman-Ford finds `-1`).",
        ],
      },
      options: [
        { uz: "Dijkstra `dist[C] = -1` ni to'g'ri topadi", ru: "Дейкстра верно вернёт `dist[C] = -1`", en: "Dijkstra safely returns `dist[C] = -1`" },
        { uz: "Dijkstra `C = 2` ni erta yakunlab noto'g'ri `2` qaytaradi (to'g'risi `-1`)", ru: "Дейкстра рано закроет `C = 2` и ошибётся (истинный ответ `-1`)", en: "Dijkstra prematurely locks `C = 2` and misses `A -> B -> C = -1`" },
        { uz: "Grafda manfiy sikl borligi uchun `-∞` chiqadi", ru: "В графе отрицательный цикл -> `-∞`", en: "The graph has a negative cycle -> `-∞`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Bu grafda sikl yo'q (`DAG`), lekin manfiy vazn (`-6`) sababli Dijkstra `C = 2` ni erta yopib `-1` ni boy beradi.",
        ru: "В графе нет ни одного цикла, однако отрицательный вес `-6` делает жадный порядок Дейкстры неверным.",
        en: "There is zero cycle here, yet the `-6` edge lowers `C` below what greedy Dijkstra already locked in.",
      },
    },
    {
      id: "sp-ex-2",
      title: {
        uz: "2-mashq: Eskirgan heap yozuvi (`stale entry`) soni",
        ru: "Упражнение 2: Устаревшие записи в `heapq`",
        en: "Exercise 2: Tracing Stale Heap Pops in Dijkstra",
      },
      code: `# Edges from A=0: A->B (10), A->C (1), C->B (2), B->D (4)
# Notice B gets relaxed twice before it pops!`,
      reasoningSteps: {
        uz: [
          "Pop `(0, A)` -> `dist[B]=10`, `dist[C]=1` (`pq = [(1, C), (10, B)]`).",
          "Pop `(1, C)` -> `1 + 2 = 3 < 10`, shuning uchun `dist[B]=3` va `(3, B)` qo'shiladi (`pq = [(3, B), (10, B)]`).",
          "Pop `(3, B)` -> `3 == dist[B]`, demak `D` `3 + 4 = 7` ga yangilanadi. Keyin `(10, B)` chiqqanda `10 > 3` -> `continue` tashlab yuboradi!",
        ],
        ru: [
          "После `A` в куче `[(1, C), (10, B)]`.",
          "После `C` ребро `C -> B (2)` улучшает `B` до `3`, и в кучу добавляется `(3, B)` рядом со старым `(10, B)`.",
          "Сначала выйдет `(3, B)` (обработает `D = 7`), затем выйдет старый `(10, B)` и сработает `if d > dist[u]: continue`.",
        ],
        en: [
          "`A` pushes `(1, C)` and `(10, B)`.",
          "`C` relaxes `B` from `10` down to `3` and pushes `(3, B)` — leaving stale `(10, B)` still in `pq`.",
          "`(3, B)` pops first and updates `D = 7`; when `(10, B)` later pops, `10 > dist[B]` skips it in `O(1)`.",
        ],
      },
      options: [
        { uz: "`(10, B)` qatorida `dist[B]` yana `10` ga oshib ketadi", ru: "`dist[B]` снова увеличится до `10`", en: "Stale `(10, B)` overwrites `dist[B]` back to `10`" },
        { uz: "`(3, B)` oldin chiqadi (`D = 7`), `(10, B)` esa `d > dist[B]` bilan o'tkazib yuboriladi", ru: "`(3, B)` обработает `D = 7`, а `(10, B)` будет отброшен проверкой `d > dist[u]`", en: "`(3, B)` pops first (`dist[D] = 7`), and `(10, B)` is skipped by `d > dist[u]`" },
        { uz: "`B` cheksiz siklga tushadi", ru: "`B` войдёт в бесконечный цикл", en: "`B` causes an infinite heap loop" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Min-heap har doim kichik `(3, B)` ni oldin chiqaradi; eskirgan katta `(10, B)` keyin kelib `if d > dist[u]: continue` bilan bloklanadi.",
        ru: "Min-куча гарантирует, что меньший ключ `3` выйдет раньше `10`, а старая запись просто игнорируется.",
        en: "The min-heap always surfaces `(3, B)` before `(10, B)`, so `d > dist[u]` cleanly filters the stale duplicate.",
      },
    },
    {
      id: "sp-ex-3",
      title: {
        uz: "3-mashq: Bellman-Ford da Pass `V` natijasi",
        ru: "Упражнение 3: Проход `V` в алгоритме Беллмана — Форда",
        en: "Exercise 3: Interpreting Bellman-Ford's Pass `V` Relaxation",
      },
      code: `# V = 4 vertices: A, B, C, D. Source = A.
# Edges: A->B (2), B->C (3), C->D (-7), D->B (1)
# Note cycle B -> C -> D -> B has sum 3 + (-7) + 1 = -3`,
      reasoningSteps: {
        uz: [
          "1-yurishda: `dist[B]=2, dist[C]=5, dist[D]=-2`. 2-yurishda: `D -> B (1)` orqali `dist[B]` `-2 + 1 = -1` ga tushadi!",
          "Har bir to'liq aylanada `B -> C -> D -> B` qiymati `-3` ga kamayib boraveradi (`2 -> -1 -> -4 -> -7 ...`).",
          "Shuning uchun `V - 1 = 3` ta yurishdan keyin 4-yurishda (Pass `V`) yana qirralar yumshaydi -> MANFIY SIKL aniqlandi!",
        ],
        ru: [
          "На 1-м проходе `D = -2`, на 2-м ребро `D -> B` снижает `B` с `2` до `-1`.",
          "Каждый оборот по циклу `B -> C -> D -> B` уменьшает стоимость ещё на `-3`.",
          "Поскольку на `V`-м (4-м) проходе расстояния продолжают уменьшаться, Беллман — Форд сигнализирует об отрицательном цикле!",
        ],
        en: [
          "Pass 1 sets `B=2, C=5, D=-2`. Then `D -> B (1)` drops `B` from `2` to `-1`!",
          "Each lap around `B -> C -> D -> B` shaves off another `3` units (`3 - 7 + 1 = -3`).",
          "Because distances keep dropping even on Pass `V` (Pass 4), Bellman-Ford returns `negativeCycleDetected = True`.",
        ],
      },
      options: [
        { uz: "3-yurishdan keyin to'xtab, aniq chekli javob chiqaradi", ru: "Остановится на 3-м проходе с конечным ответом", en: "Converges cleanly after pass 3 with finite distances" },
        { uz: "Pass `V` (4-yurish) ham masofani kamaytiradi -> Manfiy sikl aniqlanadi (`-∞`)", ru: "4-й проход (`V`) вновь улучшит ребро -> обнаружен отрицательный цикл (`-∞`)", en: "Pass `V` relaxes an edge -> negative cycle detected (cost -> `-∞`)" },
        { uz: "Faqat `A` tuguni yangilanadi", ru: "Обновится только вершина `A`", en: "Only `A` is updated" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Agar `V - 1` qadamdan ko'proq yurishda ham natija yaxshilanishda davom etsa, yo'lda albatta manfiy vaznli sikl takrorlanmoqda.",
        ru: "Любой путь без циклов содержит до `V - 1` рёбер; улучшение на `V`-м шаге возможно только за счёт обхода отрицательного цикла.",
        en: "No acyclic path exceeds `V - 1` edges, so improvement on Pass `V` mathematically proves a reachable negative cycle.",
      },
    },
  ],
  quiz: [
    {
      id: "spq1",
      prompt: {
        uz: "Dijkstra algoritmida qaysi shart bajarilmasa natija noto'g'ri chiqishi mumkin?",
        ru: "При нарушении какого условия алгоритм Дейкстры может дать неверный ответ?",
        en: "Which condition MUST hold for Dijkstra's algorithm to guarantee correct shortest paths?",
      },
      options: [
        { uz: "Graf daraxt bo'lishi shart", ru: "Граф должен быть деревом", en: "The graph must be acyclic (a tree)" },
        { uz: "Barcha qirra vaznlari manfiy bo'lmasligi (`w >= 0`) shart", ru: "Все веса рёбер должны быть неотрицательными (`w >= 0`)", en: "All edge weights must be non-negative (`w >= 0`)" },
        { uz: "Barcha qirra vaznlari bir xil (`1`) bo'lishi shart", ru: "Все веса должны быть равны `1`", en: "All edge weights must be equal" },
        { uz: "Graf yo'naltirilmagan bo'lishi shart", ru: "Граф должен быть неориентированным", en: "The graph must be undirected" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Dijkstra siklli ham, yo'naltirilgan ham graflarda ishlayveradi — yagona qat'iy talab barcha vaznlarning `>= 0` bo'lishidir.",
        ru: "Дейкстра работает с циклами и ориентированными рёбрами; единственное ограничение — отсутствие отрицательных весов.",
        en: "Dijkstra handles cycles and directed/undirected edges fine; non-negative weights (`w >= 0`) are the invariant behind greedy finality.",
      },
    },
    {
      id: "spq2",
      prompt: {
        uz: "Qo'shnilik ro'yxati va binary min-heap (`heapq`) ishlatilgan Dijkstra algoritmining vaqt murakkabligi qancha?",
        ru: "Какова временная сложность Дейкстры со списком смежности и двоичной кучей (`heapq`)?",
        en: "What is the time complexity of Dijkstra's algorithm implemented with an adjacency list and a binary min-heap?",
      },
      options: [
        { uz: "`O(V + E)`", ru: "`O(V + E)`", en: "`O(V + E)`" },
        { uz: "`O((V + E) log V)`", ru: "`O((V + E) log V)`", en: "`O((V + E) log V)`" },
        { uz: "`O(V · E)`", ru: "`O(V · E)`", en: "`O(V · E)`" },
        { uz: "`O(V³)`", ru: "`O(V³)`", en: "`O(V³)`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Har bir tugun popi va qirra yumshatish heap push/pop `O(log V)` turadi, jami `O((V + E) log V)`.",
        ru: "Каждое извлечение вершины и релаксация с добавлением в кучу стоит `O(log V)`, итого `O((V + E) log V)`.",
        en: "Up to `V` extracts plus up to `E` heap pushes, each taking `O(log V)`, gives `O((V + E) log V)`.",
      },
    },
    {
      id: "spq3",
      prompt: {
        uz: "`if d > dist[u]: continue` qatori Dijkstrada nima vazifani bajaradi?",
        ru: "Зачем в Дейкстре нужна строка `if d > dist[u]: continue`?",
        en: "Why does Dijkstra include `if d > dist[u]: continue` immediately after `heapq.heappop`?",
      },
      options: [
        { uz: "Manfiy sikllarni to'xtatish uchun", ru: "Чтобы ловить отрицательные циклы", en: "To detect negative cycles" },
        { uz: "`dist[u]` keyinroq yaxshilangani uchun heapda qolib ketgan eskirgan (qimmatroq) nusxalarni tashlab yuborish uchun", ru: "Чтобы отбрасывать устаревшие записи о вершине `u`, которые лежали в куче до более выгодного обновления", en: "To discard stale, more expensive heap entries pushed before a shorter path lowered `dist[u]`" },
        { uz: "Bog'lanmagan tugunlarni qo'shish uchun", ru: "Чтобы пропускать недостижимые вершины", en: "To skip unreachable vertices" },
        { uz: "Tugunlarni alifbo bo'yicha saralash uchun", ru: "Для алфавитной сортировки", en: "To sort vertices alphabetically" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Python `heapq` eski yozuvni o'zgartira olmagani uchun yangi kichikroq yozuv push qilinadi; eski yozuv chiqqanda `d > dist[u]` orqali o'tkazib yuboriladi.",
        ru: "Поскольку в `heapq` нельзя обновить старый приоритет на месте, мы добавляем новый, а старый игнорируем через `d > dist[u]`.",
        en: "Since `heapq` lacks decrease-key, multiple entries per vertex can coexist; `d > dist[u]` ignores every outdated pop in `O(1)`.",
      },
    },
    {
      id: "spq4",
      prompt: {
        uz: "Nima uchun Bellman-Ford asosiy bosqichida qirralar aynan `V - 1` marta aylantiriladi?",
        ru: "Почему основной цикл Беллмана — Форда делает до `V - 1` проходов по всем рёбрам?",
        en: "Why does Bellman-Ford run edge relaxation for up to `V - 1` full passes?",
      },
      options: [
        { uz: "`V` ta tugun orasidagi siklsiz eng qisqa yo'l ko'pi bilan `V - 1` ta qirradan iborat bo'ladi", ru: "Любой простой путь между `V` вершинами содержит не более `V - 1` рёбер", en: "Any simple shortest path across `V` vertices has at most `V - 1` edges, advancing at least 1 edge per pass" },
        { uz: "Chunki grafda doim `V - 1` ta qirra bo'ladi", ru: "Потому что в любом графе ровно `V - 1` ребро", en: "Because every graph has `V - 1` edges" },
        { uz: "Har bir yurishda barcha manfiy vaznlar nolga aylanadi", ru: "Каждый проход обнуляет отрицательные веса", en: "Each pass converts one negative weight to positive" },
        { uz: "Xotirani kamaytirish uchun", ru: "Для экономии памяти до `O(1)`", en: "To reduce auxiliary space to `O(1)`" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`k`-yurishdan keyin `source` dan ko'pi bilan `k` qirrali barcha optimal yo'llar to'g'ri topiladi; siklsiz eng uzun yo'l `V - 1` qirra.",
        ru: "После `k`-го прохода гарантированы кратчайшие пути длиной до `k` рёбер; максимум без циклов — `V - 1`.",
        en: "After pass `k`, all shortest paths of `<= k` edges are exact; with zero cycles, no path uses more than `V - 1` edges.",
      },
    },
    {
      id: "spq5",
      prompt: {
        uz: "Bellman-Ford algoritmi manfiy siklni qanday aniqlaydi?",
        ru: "Как алгоритм Беллмана — Форда определяет наличие достижимого отрицательного цикла?",
        en: "How does Bellman-Ford detect a reachable negative-weight cycle?",
      },
      options: [
        { uz: "Birinchi qirrada manfiy son ko'rsa darhol xato beradi", ru: "Останавливается при первом отрицательном весе", en: "Fails immediately if any edge weight is `< 0`" },
        { uz: "`V - 1` ta yurish tugagandan keyingi `V`-yurishda yana `dist[u] + w < dist[v]` bajarilsa", ru: "Если на дополнительном `V`-м проходе хотя бы одно ребро всё ещё улучшается (`dist[u] + w < dist[v]`)", en: "If an extra (`V`-th) relaxation pass still reduces any `dist[v]`" },
        { uz: "Navbat bo'shab qolganda `len(order) < V` chiqsa", ru: "Если `len(order) < V` в конце очереди", en: "When `len(order) < V` at the end of a queue" },
        { uz: "`dist[target] == ∞` bo'lsa manfiy sikl bor", ru: "Если `dist[target] == ∞`", en: "Whenever `dist[target] == ∞`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`V - 1` yurish barcha oddiy yo'llarni topadi; `V`-yurishda ham yaxshilanish bo'lishi faqat manfiy sikl bo'ylab arzonlashish davom etayotganini bildiradi.",
        ru: "Если после `V - 1` проходов расстояние ещё можно уменьшить на `V`-м проходе, в пути обязательно присутствует отрицательный цикл.",
        en: "`V - 1` passes finish all simple paths; any further drop on Pass `V` can only happen by traversing a negative-sum cycle.",
      },
    },
  ],
};
