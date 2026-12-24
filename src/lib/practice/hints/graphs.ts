import type { LocalizedText } from "@/lib/practice/types";

export const GRAPHS_HINTS: Record<string, LocalizedText[]> = {
  "find-town-judge": [
    {
      "uz": "Har bir `[a, b]` juftligi `a` ning chiqish darajasini va `b` ning kirish darajasini `1` ga oshiradi.",
      "ru": "Каждая пара `[a, b]` увеличивает исходящую степень `a` и входящую степень `b`.",
      "en": "Each edge `[a, b]` adds 1 to `a`'s outdegree and 1 to `b`'s indegree."
    },
    {
      "uz": "Bitta `score` massivida `score[a] -= 1` va `score[b] += 1` qilib ishonch balansini saqlang.",
      "ru": "Ведите один массив баланса `score`: `score[a] -= 1` и `score[b] += 1`.",
      "en": "Maintain a single balance array: decrement `score[a]` and increment `score[b]`."
    },
    {
      "uz": "`score[p] == n - 1` shartini bajargan shaxsni qaytaring (bunday odam bo'lmasa `-1`).",
      "ru": "Верните человека с `score[p] == n - 1`, либо `-1`.",
      "en": "Return the person with `score[p] == n - 1`, or `-1` if none qualifies."
    }
  ],
  "valid-graph-path": [
    {
      "uz": "Yo'naltirilmagan grafda har bir `[u, v]` qirrasi qo'shnilik ro'yxatiga ikki tomonga qo'shilishi kerak.",
      "ru": "В неориентированном графе добавляйте оба направления: `u -> v` и `v -> u`.",
      "en": "Add both directions (`u -> v` and `v -> u`) when building the adjacency list."
    },
    {
      "uz": "`src` dan boshlab `deque` bilan BFS yuriting va sikllarda qotib qolmaslik uchun `visited` to'plamini saqlang.",
      "ru": "Запустите BFS от `src` с множеством `visited`, чтобы избежать зацикливания.",
      "en": "Run BFS from `src` with a `visited` set so cycles never cause infinite loops."
    },
    {
      "uz": "`node == dst` bo'lishi bilan `True` qaytaring; navbat bo'shab qolsa `False`.",
      "ru": "Как только встретите `dst`, верните `True`; если очередь опустела — `False`.",
      "en": "Return `True` immediately upon reaching `dst`; return `False` once the queue empties."
    }
  ],
  "flood-fill-canvas": [
    {
      "uz": "Agar boshlang'ich rang `orig == color` bo'lsa, darhol asl matritsa nusxasini qaytaring (aks holda cheksiz sikl!).",
      "ru": "Если исходный цвет уже равен `color`, сразу верните матрицу — иначе возможно зацикливание.",
      "en": "If `grid[sr][sc] == color` already, return immediately to prevent infinite loops."
    },
    {
      "uz": "4 yo'nalish `((1,0), (-1,0), (0,1), (0,-1))` bo'ylab `orig` rangli qo'shni kataklarni BFS/DFS bilan bo'yang.",
      "ru": "Обходите 4 соседних направления, перекрашивая все клетки с цветом `orig`.",
      "en": "Traverse the 4 orthogonal neighbors, recoloring cells that match `orig`."
    },
    {
      "uz": "Kirish `grid` ni buzmaslik uchun `[row[:] for row in grid]` nusxasi ustida ishlang.",
      "ru": "Создайте копию `[row[:] for row in grid]` перед изменением.",
      "en": "Copy rows via `[row[:] for row in grid]` before mutating cells."
    }
  ],
  "island-count-grid": [
    {
      "uz": "Har bir ko'rilmagan `1` katak yangi orol boshlanishidir — hisoblagichni `+1` oshiring.",
      "ru": "Каждая непосещённая клетка `1` начинает новый остров — увеличивайте счётчик.",
      "en": "Every unvisited `1` cell marks a brand-new island; increment the counter."
    },
    {
      "uz": "BFS/DFS orqali shu orolning barcha 4-tutashgan kataklarini `0` ga yoki `visited` ga belgilab chiqing.",
      "ru": "BFS/DFS помечает все клетки текущего острова как посещённые (или заменяет на `0`).",
      "en": "Flood-fill the entire connected land component to mark it visited."
    },
    {
      "uz": "Diagonal qo'shnilar (`(r+1, c+1)`) alohida orol hisoblanadi — faqat 4 yo'nalishni tekshiring.",
      "ru": "Проверяйте только 4 направления (без диагоналей).",
      "en": "Check only the 4 orthogonal directions; diagonals do not connect islands."
    }
  ],
  "connected-components-count": [
    {
      "uz": "Union-Find (DSU) bilan `comps = n` dan boshlab, har bir muvaffaqiyatli `union(u, v)` da `comps -= 1` qiling.",
      "ru": "В Union-Find начните с `comps = n` и уменьшайте на `1` при каждом реальном объединении.",
      "en": "With Union-Find, start at `comps = n` and decrement whenever `union(u, v)` merges two distinct sets."
    },
    {
      "uz": "Yoki qo'shnilik ro'yxatini tuzib, har bir ko'rilmagan tugundan BFS/DFS boshlab komponent sanang.",
      "ru": "Либо запускайте BFS/DFS от каждой непосещённой вершины, увеличивая счётчик компонент.",
      "en": "Alternatively, launch BFS/DFS from every unvisited vertex and increment the count."
    },
    {
      "uz": "Takroriy qirralar va o'z-o'ziga ilgaklar (`u == v`) komponentlar sonini o'zgartirmasligi kerak.",
      "ru": "Кратные рёбра и петли не меняют число компонент.",
      "en": "Duplicate edges and self-loops must not double-decrement the component count."
    }
  ],
  "max-island-area": [
    {
      "uz": "Har bir orol uchun BFS/DFS paytida nechta katak tashrif qilinganini sanab `area` ni qaytaring.",
      "ru": "Подсчитывайте число посещённых клеток во время обхода каждого острова.",
      "en": "Count how many land cells each BFS/DFS traversal visits to measure island area."
    },
    {
      "uz": "Yakuniy javob `best = max(best, area)` bilan yangilanadi (boshlang'ich `best = 0`).",
      "ru": "Обновляйте `best = max(best, area)` начиная с `0`.",
      "en": "Track `best = max(best, area)` starting from `0`."
    },
    {
      "uz": "Katta to'rlarda rekursiya chegarasidan qochish uchun iterativ `deque` BFS qulay.",
      "ru": "Итеративный BFS безопасен для больших сеток.",
      "en": "Iterative `deque` BFS avoids recursion-limit issues on large grids."
    }
  ],
  "rotting-oranges-time": [
    {
      "uz": "Barcha boshlang'ich chirigan apelsinlarni (`2`) bir vaqtda BFS navbatiga soling (multi-source BFS).",
      "ru": "Добавьте все исходно гнилые клетки (`2`) в очередь одновременно.",
      "en": "Seed the BFS queue with every initially rotten cell (`2`) simultaneously."
    },
    {
      "uz": "Shuningdek `fresh` (qiymati `1`) sonini sanab oling; `fresh == 0` bo'lsa darhol `0` qaytaring.",
      "ru": "Посчитайте число свежих (`1`); если `fresh == 0`, ответ сразу `0`.",
      "en": "Count initial fresh oranges (`1`); if zero, return `0` immediately."
    },
    {
      "uz": "Har qatlamda (`len(q)`) yangi chiritilganlar `fresh` ni kamaytiradi; sikl tugagach `fresh == 0` bo'lsa daqiqalar soni, aks holda `-1` qaytaring.",
      "ru": "Обрабатывайте очередь по уровням-минутам; в конце проверьте `fresh == 0`.",
      "en": "Advance one minute per BFS level while `fresh > 0`; return `-1` if any fresh orange stays isolated."
    }
  ],
  "course-schedule-check": [
    {
      "uz": "Har bir `[course, prereq]` juftligi `prereq -> course` yo'naltirilgan qirrani bildiradi.",
      "ru": "Пара `[course, prereq]` задаёт направленное ребро `prereq -> course`.",
      "en": "Each pair `[course, prereq]` adds directed edge `prereq -> course`."
    },
    {
      "uz": "Kahn algoritmida `indegree == 0` bo'lgan kurslarni navbatga solib, chiqarilgan kurslar sonini (`taken`) sanang.",
      "ru": "В алгоритме Кана помещайте вершины с `indegree == 0` в очередь и считайте `taken`.",
      "en": "In Kahn's algorithm, enqueue vertices with `indegree == 0` and count how many are popped."
    },
    {
      "uz": "Agar sikl bo'lmasa barcha kurslar chiqariladi (`taken == n`), aks holda `False`.",
      "ru": "Если `taken == n`, циклов нет (`True`), иначе `False`.",
      "en": "Return `taken == n`; any cycle leaves vertices stuck with positive indegree."
    }
  ],
  "course-order-kahn": [
    {
      "uz": "Leksikografik eng kichik tartib uchun oddiy `deque` o'rniga min-uyum (`heapq`) ishlating.",
      "ru": "Для лексикографически минимального порядка замените очередь на мин-кучу `heapq`.",
      "en": "Replace Kahn's FIFO queue with a `heapq` min-heap to always pick the smallest ready course ID."
    },
    {
      "uz": "`indegree == 0` bo'lgan barcha tugunlarni uyumga qo'shib, har qadamda eng kichigini chiqaring.",
      "ru": "Добавляйте все вершины с `indegree == 0` в мин-кучу и извлекайте минимум.",
      "en": "Push every node whose indegree drops to `0` into the min-heap."
    },
    {
      "uz": "Agar `len(order) != n` bo'lsa sikl mavjud — `[]` qaytaring.",
      "ru": "Если `len(order) != n`, обнаружен цикл — верните `[]`.",
      "en": "Return `order` if `len(order) == n`, else `[]`."
    }
  ],
  "bipartite-graph-check": [
    {
      "uz": "Graf bog'lanmagan bo'lishi mumkin — barcha `0..n-1` bo'yalmagan tugunlardan BFS boshlang.",
      "ru": "Граф может быть несвязным — запускайте BFS от каждой неокрашенной вершины.",
      "en": "Loop over all vertices `0..n-1` so disconnected components are also 2-colored."
    },
    {
      "uz": "Boshlang'ich tugunni `0` rangga bo'yab, har bir qo'shnisiga qarama-qarshi `1 - color[u]` bering.",
      "ru": "Красьте соседей в противоположный цвет `1 - color[u]`.",
      "en": "Assign each uncolored neighbor the opposite color `1 - color[u]`."
    },
    {
      "uz": "Agar qo'shni allaqachon `color[u]` rangda bo'lsa (jumladan o'z-o'ziga ilgak) `False` qaytaring.",
      "ru": "При совпадении цветов у соседей сразу возвращайте `False`.",
      "en": "If a neighbor already shares `color[u]`, an odd cycle exists — return `False`."
    }
  ],
  "redundant-edge-dsu": [
    {
      "uz": "Union-Find (DSU) tuzib `1..n` tugunlari uchun `parent = list(range(n + 1))` boshlang.",
      "ru": "Инициализируйте DSU: `parent = list(range(n + 1))`.",
      "en": "Initialize Disjoint Set Union arrays over `1..n` with path compression."
    },
    {
      "uz": "`edges` bo'ylab yurib har bir `[u, v]` uchun `find(u) == find(v)` ni tekshiring.",
      "ru": "Проверяйте каждое ребро `[u, v]`: если `find(u) == find(v)`, оно замыкает цикл.",
      "en": "Process edges in order: if `find(u) == find(v)`, that edge creates the cycle."
    },
    {
      "uz": "Ular allaqachon bitta komponentda bo'lsa darhol `[u, v]` ni qaytaring; aks holda birlashtiring.",
      "ru": "Верните первое ребро, у которого концы уже находятся в одном множестве.",
      "en": "Return `[u, v]` immediately when `union(u, v)` returns `False`."
    }
  ],
  "network-delay-dijkstra": [
    {
      "uz": "Manbadan minimal masofalar uchun `(dist, node)` juftlikli min-uyum (`heapq`) ishlating.",
      "ru": "Используйте мин-кучу `(dist, node)` для выбора ближайшей вершины.",
      "en": "Use a `heapq` min-heap storing `(distance, node)` starting from `(0, src)`."
    },
    {
      "uz": "Eskirgan uyum yozuvlarini `if d > dist[u]: continue` bilan o'tkazib yuboring.",
      "ru": "Пропускайте устаревшие записи: `if d > dist[u]: continue`.",
      "en": "Skip stale heap entries whenever `d > dist[u]`."
    },
    {
      "uz": "Oxirida `ans = max(dist[1:])`; agar birortasi `inf` bo'lsa `-1` qaytaring.",
      "ru": "Ответ равен `max(dist[1:])`, либо `-1`, если осталась `inf`.",
      "en": "Return `max(dist[1:])`, or `-1` if any vertex remains at infinity."
    }
  ],
  "cheapest-flights-k-stops": [
    {
      "uz": "`k` ta oraliq to'xtash ko'pi bilan `k + 1` ta qirra demakdir — aynan `k + 1` marta relaksatsiya bajaring.",
      "ru": "Не более `k` пересадок означает не более `k + 1` рёбер — выполните `k + 1` раунд Беллмана–Форда.",
      "en": "At most `k` stops equals at most `k + 1` edges: perform `k + 1` Bellman-Ford relaxation rounds."
    },
    {
      "uz": "Bir raundda bir nechta qirra zanjirlanib ketmasligi uchun har raund boshida `nxt = dist[:]` nusxasini oling!",
      "ru": "Делайте снимок `nxt = dist[:]` в начале каждого раунда, чтобы не использовать свежие обновления в том же шаге.",
      "en": "Copy `nxt = dist[:]` at the start of every round so edges cannot chain inside one step."
    },
    {
      "uz": "Yakunida `dist[dst]` cheksiz bo'lsa `-1`, aks holda `dist[dst]` qaytaring.",
      "ru": "Если `dist[dst]` равно `inf`, верните `-1`, иначе `dist[dst]`.",
      "en": "Return `dist[dst]` if finite, else `-1`."
    }
  ],
  "mst-minimum-cable-cost": [
    {
      "uz": "Kruskal algoritmi: qirralarni vazni `w` bo'yicha o'sish tartibida saralang.",
      "ru": "Алгоритм Крускала: отсортируйте все рёбра по возрастанию веса `w`.",
      "en": "Sort all edges by ascending weight `w` for Kruskal's algorithm."
    },
    {
      "uz": "DSU yordamida sikl hosil qilmaydigan (`union(u, v)` True bo'lgan) qirralarni qo'shib vaznini yig'ing.",
      "ru": "С помощью DSU добавляйте только рёбра, объединяющие разные компоненты.",
      "en": "Use DSU to accept only edges whose endpoints belong to different components."
    },
    {
      "uz": "Agar tanlangan qirralar soni `n - 1` ga teng bo'lsa umumiy vazn, aks holda graf bog'lanmagan (`-1`).",
      "ru": "Если принято ровно `n - 1` рёбер, верните сумму, иначе `-1`.",
      "en": "If exactly `n - 1` edges were accepted, return the total weight; otherwise `-1`."
    }
  ],
  "word-ladder-length": [
    {
      "uz": "Agar `end` lug'atda bo'lmasa va `begin != end`, darhol `0` qaytaring.",
      "ru": "Если `end` отсутствует в словаре (и `begin != end`), сразу верните `0`.",
      "en": "If `begin == end` return `1`; if `end` is not in `words`, return `0` immediately."
    },
    {
      "uz": "Tez qo'shni topish uchun har so'zdan andozalar (`h*t`, `*ot`, `ho*`) xaritasini tuzing.",
      "ru": "Сгруппируйте слова по шаблонам с `*` (например, `h*t`) для быстрого поиска соседей.",
      "en": "Group words by single-character wildcard patterns (e.g. `h*t`) to find neighbors fast."
    },
    {
      "uz": "`(begin, 1)` dan BFS boshlab birinchi marta `end` ga yetgandagi qadamlar sonini qaytaring.",
      "ru": "Запустите BFS от `(begin, 1)` и верните длину при первом достижении `end`.",
      "en": "Run BFS starting from `(begin, 1)` and return the distance when `end` is dequeued."
    }
  ],
  "critical-network-bridges": [
    {
      "uz": "Tarjan DFS da har tugun uchun `tin[u]` (kashf vaqti) va `low[u]` (yetish mumkin bo'lgan eng kichik vaqt) saqlang.",
      "ru": "В DFS Тарьяна ведите время входа `tin[u]` и минимально достижимое `low[u]`.",
      "en": "Track discovery time `tin[u]` and low-link value `low[u]` during DFS."
    },
    {
      "uz": "Ota tugunga qaytuvchi qirrani (`v == parent`) o'tkazib yuboring; ko'rilgan qo'shni uchun `low[u] = min(low[u], tin[v])`.",
      "ru": "Пропускайте ребро к родителю; для посещённого соседа обновляйте `low[u] = min(low[u], tin[v])`.",
      "en": "Skip the edge back to parent; on back-edges update `low[u] = min(low[u], tin[v])`."
    },
    {
      "uz": "Bola `v` dan qaytishda `low[u] = min(low[u], low[v])`; agar `low[v] > tin[u]` bo'lsa `(u, v)` ko'prikdir!",
      "ru": "После рекурсии в `v`: если `low[v] > tin[u]`, ребро `(u, v)` — мост.",
      "en": "After recursing into `v`, `(u, v)` is a bridge iff `low[v] > tin[u]`."
    }
  ]
};
