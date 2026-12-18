import type { LocalizedText } from "../practice/types";

export interface MstConceptCard {
  id: string;
  title: LocalizedText;
  leftSide: LocalizedText;
  rightSide: LocalizedText;
}

export interface MstComparisonRow {
  criterion: LocalizedText;
  prim: LocalizedText;
  kruskal: LocalizedText;
}

export interface MstCodeSnippet {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface MstExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface MstQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface MstLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    concepts: MstConceptCard[];
    mstVsSptTitle: LocalizedText;
    mstVsSptBody: LocalizedText;
    applicationsHeading: LocalizedText;
    applications: Array<{ title: LocalizedText; modelNote: LocalizedText }>;
  };
  algorithms: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    primTitle: LocalizedText;
    primSummary: LocalizedText;
    kruskalTitle: LocalizedText;
    kruskalSummary: LocalizedText;
    dsuTitle: LocalizedText;
    dsuBody: LocalizedText;
    comparisonRows: MstComparisonRow[];
    commonMistakesTitle: LocalizedText;
    commonMistakes: Array<{ title: LocalizedText; fix: LocalizedText }>;
    snippets: MstCodeSnippet[];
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
  exercises: MstExercise[];
  quiz: MstQuizQuestion[];
}

export const MST_LESSON: MstLessonContent = {
  slug: "minimum-spanning-trees",
  estimatedMinutes: 60,
  title: {
    uz: "Minimal qamrovchi daraxtlar (MST): Prim va Kruskal",
    ru: "Минимальное остовное дерево (MST): Прим и Крускал",
    en: "Minimum Spanning Trees: Prim & Kruskal",
  },
  subtitle: {
    uz: "V - 1 qirra qoidasi, sikldan qochish, Prim (heapq) vs Kruskal + Disjoint Set Union (path compression, union by rank) va o'rmonlar.",
    ru: "Ровно V - 1 ребро, защита от циклов, Прим (`heapq`) и Крускал (DSU с сжатием путей и рангом), минимальный остовный лес.",
    en: "Master `V - 1` spanning trees, why MST differs from shortest-path trees, Prim's heap growth `O(E log V)`, Kruskal's DSU edge sorting `O(E log E)`, and spanning forests.",
  },
  objectives: {
    uz: [
      "Bog'langan yo'naltirilmagan vaznli grafda qamrovchi daraxt nega aynan `V - 1` ta qirradan iborat ekanini va sikllarni olib tashlash sababini tushunish.",
      "Prim algoritmini (`heapq` + eng arzon chiquvchi qirra) va bog'lanmagan graflarda MST o'rmoniga kengayishini bilish.",
      "Kruskal algoritmi hamda Disjoint Set Union (`find`, `union`, path compression, union by rank/size) ni yozish va sikl rad etishni kuzatish.",
      "MST vs Eng qisqa yo'l daraxti (Dijkstra) farqini hamda teng vaznli graflarda bir nechta to'g'ri MST mavjudligini izohlash.",
    ],
    ru: [
      "Понимать, почему остовное дерево из `V` вершин содержит ровно `V - 1` рёбер и не допускает циклов.",
      "Применять алгоритм Прима (рост дерева через `heapq`, `O(E log V)`) и строить минимальный остовный лес при несвязности.",
      "Реализовать алгоритм Крускала со структурой DSU (сжатие путей + объединение по размеру/рангу, `O(E log E)`).",
      "Различать MST и дерево кратчайших путей (Дейкстры) и понимать множественность MST при равных весах рёбер.",
    ],
    en: [
      "Prove why every spanning tree of `V` connected vertices uses exactly `V - 1` edges without cycles.",
      "Contrast Minimum Spanning Trees against Shortest-Path Trees and recognize when disconnected components yield a Minimum Spanning Forest.",
      "Trace and implement Prim's min-heap expansion (`O(E log V)`) from a chosen starting vertex.",
      "Implement Kruskal's edge sorting with Disjoint Set Union (`find` path compression + `union` by size/rank) in `O(E log E)`.",
    ],
  },
  whyItMatters: {
    uz: "Optik tolali kabellar tortish, elektr tarmoqlari, yo'l infratuzilmasi va klasterlashda maqsad bir nuqtadan masofa emas — barcha shaharlarni ENG KAM UMUMIY XARAJAT bilan ulashdir.",
    ru: "При прокладке оптоволокна, дорог или электросетей важно соединить все точки с МИНИМАЛЬНОЙ СУММАРНОЙ ДЛИНОЙ кабеля — это задача о минимальном остовном дереве (MST).",
    en: "When laying fiber cables, roads, or power grids, you don't minimize distance from one hub — you minimize the TOTAL wire length needed to connect every node.",
  },
  fundamentals: {
    heading: {
      uz: "A. Qamrovchi daraxt (MST) asoslari va `V - 1` qoidasi",
      ru: "A. Остовное дерево, правило `V - 1` и отличие от Дейкстры",
      en: "A. Spanning Trees, Cycles, Forests & MST Fundamentals",
    },
    lead: {
      uz: "Yo'naltirilmagan, bog'langan va vaznli grafda Qamrovchi Daraxt (Spanning Tree) — barcha `V` ta tugunni siklsiz bog'laydigan `V - 1` qirrali ostgrafdir. MST esa barcha qamrovchi daraxtlar ichida umumiy vazni ENG KICHIK bo'lganidir.",
      ru: "Остовное дерево связного неориентированного графа связывает все `V` вершин без циклов. Минимальное остовное дерево (MST) минимизирует сумму весов выбранных рёбер.",
      en: "A spanning tree of an undirected weighted graph connects all vertices without cycles; a Minimum Spanning Tree (MST) minimizes the sum of chosen edge weights.",
    },
    concepts: [
      {
        id: "v-minus-1",
        title: {
          uz: "Nega aynan `V - 1` ta qirra?",
          ru: "Почему в остовном дереве ровно `V - 1` ребро?",
          en: "Why Every Spanning Tree Has `V - 1` Edges",
        },
        leftSide: {
          uz: "Boshida `V` ta alohida tugun (`V` ta komponenta) bor. Har bir siklsiz qirra ikkita alohida komponentani birlashtirib komponentalar sonini `1` taga kamaytiradi.",
          ru: "Изначально имеется `V` отдельных вершин (`V` компонент). Каждое новое ребро без цикла уменьшает число компонент на `1`.",
          en: "Start with `V` separate 1-node components. Every non-cycle edge merges two components, reducing the component count by `1`.",
        },
        rightSide: {
          uz: "`V` dan `1` ta yagona daraxtga kelish uchun roppa-rosa `V - 1` qirra kerak. `V` inchi qirra qo'shilsa, allaqachon ulangan ikki tugun o'rtasida SIKL paydo bo'ladi!",
          ru: "Чтобы объединить `V` компонент в `1`, нужно ровно `V - 1` слияний. Любое `V`-е ребро замкнёт цикл!",
          en: "Merging from `V` components down to `1` requires exactly `V - 1` edges. Fewer leaves islands disconnected; adding one more forces a cycle!",
        },
      },
      {
        id: "avoid-cycles",
        title: {
          uz: "Sikllar nima uchun keraksiz va zararli?",
          ru: "Почему циклы запрещены в MST?",
          en: "Why Cycles Must Be Avoided",
        },
        leftSide: {
          uz: "Agar tanlangan qirralarda sikl bo'lsa, o'sha sikl ichidagi eng og'ir qirrani olib tashlasak ham barcha tugunlar bog'langanicha qoladi.",
          ru: "Если в остове возник цикл, удаление самого тяжёлого ребра этого цикла сохранит связность и уменьшит стоимость.",
          en: "If a cycle existed, deleting the cycle's heaviest edge keeps all vertices connected while strictly decreasing (or tying) total weight.",
        },
        rightSide: {
          uz: "Kruskal algoritmida siklni tekshirish uchun Disjoint Set Union (DSU) ishlatiladi: `find(u) == find(v)` bo'lsa, qirra rad etiladi!",
          ru: "В алгоритме Крускала проверка `find(u) == find(v)` в DSU мгновенно выявляет и отбрасывает ребро, создающее цикл.",
          en: "Kruskal uses DSU `find(u) == find(v)` to reject cycle-forming edges; Prim avoids cycles by only accepting edges reaching an unvisited vertex.",
        },
      },
      {
        id: "equal-weights",
        title: {
          uz: "Teng vaznlar va bir nechta to'g'ri MST",
          ru: "Равные веса и несколько валидных MST",
          en: "Equal-Weight Ties Allow Multiple Valid MSTs",
        },
        leftSide: {
          uz: "Agar siklda ikkita bir xil minimal vaznli qirra bo'lsa (masalan `3` va `3`), Prim yoki Kruskal har xil qirralar to'plamini tanlashi mumkin.",
          ru: "Если в графе есть рёбра с одинаковым весом, Прим и Крускал (или разный порядок перебора) могут выбрать разные деревья.",
          en: "When edges share weights (e.g., two `3`-weight links across a cycle), tie-breaking can select different edge sets.",
        },
        rightSide: {
          uz: "Ikkala daraxt ham butunlay to'g'ri! Umumiy minimal vazn HAR DOIM yagona va bir xil bo'ladi, lekin daraxtning o'zi yagona bo'lishi shart emas.",
          ru: "Оба результата корректны: минимальная СУММА весов всегда уникальна, а конкретный набор рёбер — не обязательно.",
          en: "Both trees are 100% valid MSTs! While edges may vary on ties, the minimum TOTAL weight is always mathematically unique.",
        },
      },
      {
        id: "forests",
        title: {
          uz: "Bog'lanmagan graflar: Minimal qamrovchi o'rmon",
          ru: "Несвязные графы и минимальный остовный лес",
          en: "Disconnected Graphs & Minimum Spanning Forests",
        },
        leftSide: {
          uz: "Agar grafda `C > 1` ta bog'lanmagan orol (komponenta) bo'lsa, yagona MST mavjud emas — har bir orol uchun alohida MST yasaladi.",
          ru: "Если граф состоит из `C > 1` компонент связности, мы получаем минимальный остовный лес (MSF) из `C` деревьев.",
          en: "When a graph has `C > 1` disconnected components, no single tree spans everything; we obtain a Minimum Spanning Forest.",
        },
        rightSide: {
          uz: "O'rmonda jami `V - C` ta qirra bo'ladi (yakka tugun `F` uchun `0` ta qirra). Kruskal buni avtomatik bajaradi; Prim esa barcha ko'rilmagan tugunlardan qayta ishga tushiriladi.",
          ru: "В лесу ровно `V - C` рёбер. Крускал строит его автоматически; алгоритм Прима нужно запускать в цикле от каждой непосещённой вершины.",
          en: "A spanning forest contains `V - C` edges (`0` for isolated nodes). Kruskal handles forests naturally; Prim handles them with an outer unvisited loop.",
        },
      },
    ],
    mstVsSptTitle: {
      uz: "Muhim ogohlantirish: MST != Eng qisqa yo'l daraxti (Dijkstra)!",
      ru: "Важное отличие: MST != Дерево кратчайших путей (Дейкстры)!",
      en: "Crucial Distinction: An MST Is NOT a Shortest-Path Tree (Dijkstra)",
    },
    mstVsSptBody: {
      uz: "`A -- B (4)`, `A -- C (4)`, `B -- C (1)` uchburchagini oling. `A` dan Dijkstra `A-B (4)` va `A-C (4)` ni tanlaydi (jami kabel `8`, chunki har bir nuqtaga `A` dan masofa `4`). MST esa `A-B (4)` va `B-C (1)` ni tanlaydi (jami kabel `5 < 8`, lekin `A -> C` yurish masofasi `5 > 4` bo'ladi)!",
      ru: "Треугольник `A--B (4)`, `A--C (4)`, `B--C (1)`: Дейкстра от `A` возьмёт два ребра от корня (`4 + 4 = 8`), минимизируя путь до каждого узла от `A`. MST возьмёт `A--B (4)` и `B--C (1)` с суммой всего `5`, экономя общий кабель!",
      en: "Take triangle `A--B (4)`, `A--C (4)`, `B--C (1)`. Dijkstra from `A` picks `A-B (4)` + `A-C (4)` (total `8`) to keep distance from `A` to `C` at `4`. The MST picks `A-B (4)` + `B-C (1)` (total `5`!) — cheapest global wiring even though path `A->C` grows to `5`.",
    },
    applicationsHeading: {
      uz: "Amaliy qo'llanilishi",
      ru: "Практические применения",
      en: "Real-World Applications",
    },
    applications: [
      {
        title: { uz: "Optik tolali va elektr kabellari", ru: "Прокладка кабелей и электросетей", en: "Fiber, Telecom & Power Grid Wiring" },
        modelNote: {
          uz: "Barcha uylarni yoki data-markazlarni minimal umumiy kabel uzunligi (`O(E log V)`) bilan ulash.",
          ru: "Соединение всех узлов и кварталов при минимальном расходе кабеля и трасс.",
          en: "Connect every town or server rack with minimum total copper/fiber cost.",
        },
      },
      {
        title: { uz: "Yo'llar va temir yo'l tarmog'i", ru: "Проектирование дорожных и ж/д сетей", en: "Road, Rail & Bridge Paving" },
        modelNote: {
          uz: "Barcha shaharlarni o'zaro bog'laydigan asfalt/ko'priklar qurilish xarajatini minimallashtirish.",
          ru: "Минимизация общей стоимости строительства магистралей между городами.",
          en: "Select which highways or bridges to pave first so every city is reachable at minimum construction cost.",
        },
      },
      {
        title: { uz: "Quvur va suv tarmoqlari", ru: "Трубопроводы и водоснабжение", en: "Water Pipelines & Infrastructure" },
        modelNote: {
          uz: "Qishloqlar orasida ortiqcha halqasiz (siklsiz) eng tejamkor quvur sxemasini loyihalash.",
          ru: "Прокладка коммуникаций без избыточных замкнутых петель с минимальной общей длиной.",
          en: "Connect reservoirs to districts with zero redundant pipe loops and minimum trenching cost.",
        },
      },
      {
        title: { uz: "Ma'lumotlarni klasterlash (Clustering)", ru: "Иерархическая кластеризация", en: "Single-Linkage Clustering" },
        modelNote: {
          uz: "Kruskal MST ni qurib, eng uzun `k - 1` qirrani kesish ma'lumotlarni tabiiy `k` ta klasterga ajratadi.",
          ru: "Удаление `k - 1` самых длинных рёбер из MST делит точки на `k` естественных кластеров.",
          en: "Build an MST on pairwise distances and drop the `k - 1` heaviest edges to separate `k` clusters.",
        },
      },
    ],
  },
  algorithms: {
    heading: {
      uz: "B. Prim vs Kruskal va Disjoint Set Union (Union-Find)",
      ru: "B. Алгоритм Прима против Крускала и DSU",
      en: "B. Prim's vs Kruskal's & Disjoint Set Union (Union-Find)",
    },
    subtitle: {
      uz: "Prim bitta daraxtni chekkadan o'stirib boradi (`heapq`); Kruskal esa barcha qirralarni saralab DSU orqali komponentalarni birlashtiradi.",
      ru: "Прим выращивает одно дерево из стартовой вершины (`heapq`); Крускал сортирует все рёбра и объединяет компоненты через DSU.",
      en: "Prim expands one tree outward via greedy frontier edges; Kruskal sorts all edges globally and merges disjoint components via Union-Find.",
    },
    primTitle: {
      uz: "1. Prim algoritmi — eng arzon chiqish qirralari (`heapq`)",
      ru: "1. Алгоритм Прима — рост дерева через `heapq`",
      en: "1. Prim's Algorithm — Grow One Tree via Cheapest Frontier Edge",
    },
    primSummary: {
      uz: "Boshlang'ich tugun `start` ni daraxtga qo'shib, uning barcha qirralarini `(w, u, v)` min-heapga soling. Har qadamda eng kichik `(w, u, v)` ni oling: agar `v` allaqachon daraxtda bo'lsa SIKL (tashlab yuboring), aks holda `v` ni daraxtga qo'shib uning qo'shnilarini heapga soling!",
      ru: "Стартуем с вершины `start`, помещая её рёбра `(w, u, v)` в min-кучу. На каждом шаге извлекаем минимальное ребро: если `v` уже в дереве — пропускаем (цикл!), иначе добавляем `(u, v)` в MST и кладём рёбра `v` в кучу.",
      en: "Start at `source` and push its edges `(w, source, neighbor)` into a min-heap. Repeatedly pop the lightest `(w, u, v)`: if `v` is already inside the MST, discard it (cycle!); otherwise add edge `(u, v)` to the MST and push `v`'s neighbors.",
    },
    kruskalTitle: {
      uz: "2. Kruskal algoritmi — barcha qirralarni saralash + DSU",
      ru: "2. Алгоритм Крускала — сортировка рёбер + DSU",
      en: "2. Kruskal's Algorithm — Global Edge Sort + Union-Find (DSU)",
    },
    kruskalSummary: {
      uz: "Barcha `E` qirralarni vazni bo'yicha o'sish tartibida saralang. Eng yengil `(w, u, v)` dan boshlab tekshiring: agar `dsu.find(u) != dsu.find(v)` bo'lsa, ular har xil komponentada -> qirrani qabul qiling va `union(u, v)` qiling; teng bo'lsa SIKL -> rad eting!",
      ru: "Отсортируйте все `E` рёбер по возрастанию веса. Идя по очереди: если `find(u) != find(v)` — объединяем компоненты и берём ребро в MST; если равны — ребро замыкает цикл, отклоняем его!",
      en: "Sort all `E` edges from lightest to heaviest. Scan each `(w, u, v)`: if `find(u) != find(v)`, they belong to different components so accept `(u, v)` and `union(u, v)`; otherwise reject it as a cycle-forming edge.",
    },
    dsuTitle: {
      uz: "DSU (Union-Find): Path Compression + Union by Rank/Size",
      ru: "DSU (СНМ): Сжатие путей + Объединение по размеру/рангу",
      en: "Disjoint Set Union: `find` Path Compression + `union` by Rank/Size",
    },
    dsuBody: {
      uz: "`find(x)` yo'ldagi tugunlarni to'g'ridan-to'g'ri ildizga ulaydi (`parent[x] = find(parent[x])` — path compression). `union(a, b)` esa doim kichik daraxtni kattasiga ulaydi (union by size/rank). Natijada har bir DSU amali amalda `O(α(V)) ≈ O(1)` (teskari Akkerman funksiyasi) da ishlaydi!",
      ru: "`find(x)` со сжатием путей переподвешивает узлы напрямую к корню (`parent[x] = find(parent[x])`), а объединение по размеру/рангу присоединяет меньшее дерево к большему. Амортизированное время `O(α(V)) ≈ O(1)`.",
      en: "Path compression (`parent[x] = find(parent[x])`) flattens lookup chains during `find`, while union by size/rank attaches the smaller tree under the larger root so chains stay shallow — yielding `O(α(V)) ≈ O(1)` amortized per call.",
    },
    comparisonRows: [
      {
        criterion: { uz: "Asosiy g'oya", ru: "Основной принцип", en: "Core Strategy" },
        prim: { uz: "Tugun-markazli: bitta daraxtni chekkadan o'stirish", ru: "Вершинно-ориентированный: рост дерева от старта", en: "Vertex-centric: grow tree outward from a source" },
        kruskal: { uz: "Qirra-markazli: eng arzon qirralarni global saralash", ru: "Рёберно-ориентированный: сортировка всех рёбер", en: "Edge-centric: process all edges in weight order" },
      },
      {
        criterion: { uz: "Sikl aniqlash usuli", ru: "Защита от циклов", en: "Cycle Prevention" },
        prim: { uz: "`v in visited` tekshiruvi (daraxt ichiga qaytsa rad etiladi)", ru: "Множество `visited`: переход в посещённую вершину отбрасывается", en: "`v in in_mst` check discards edges into already-added nodes" },
        kruskal: { uz: "DSU `find(u) == find(v)`", ru: "DSU: `find(u) == find(v)`", en: "DSU `find(u) == find(v)` proves same component cycle" },
      },
      {
        criterion: { uz: "Bog'lanmagan graf", ru: "Несвязный граф", en: "Disconnected Forests" },
        prim: { uz: "Har ko'rilmagan tugundan qayta boshlash kerak", ru: "Требуется внешний цикл по непосещённым вершинам", en: "Needs outer loop over unvisited nodes per component" },
        kruskal: { uz: "Hech qanday o'zgarishsiz tabiiy ravishda o'rmon quradi", ru: "Автоматически строит минимальный остовный лес", en: "Produces the Minimum Spanning Forest naturally in one pass" },
      },
      {
        criterion: { uz: "Qachon afzal?", ru: "Когда лучше выбрать?", en: "When Preferable?" },
        prim: { uz: "Zich graflar (`E ≈ V²`), qo'shnilik matritsasi, bitta komponentadan o'sish", ru: "Плотные графы (`E ≈ V²`), матрица смежности, старт из одной точки", en: "Dense graphs (`E ≈ V²`), adjacency lists/matrices from one hub" },
        kruskal: { uz: "Siyrak graflar (`E ≈ V`), qirralar ro'yxati tayyor yoki pre-sorted bo'lganda", ru: "Разреженные графы (`E ≈ V`), готовый список рёбер, остовный лес", en: "Sparse graphs, edge-list inputs, pre-sorted edges, or multi-component forests" },
      },
    ],
    commonMistakesTitle: {
      uz: "Ko'p uchraydigan 4 ta xato",
      ru: "4 частые ошибки",
      en: "4 Common MST Implementation Mistakes",
    },
    commonMistakes: [
      {
        title: {
          uz: "1. Prim da `d + w` yozib Dijkstra bilan adashtirish",
          ru: "1. Использовать `dist + w` вместо `w` в алгоритме Прима",
          en: "1. Pushing cumulative `dist + w` instead of raw edge weight `w` in Prim",
        },
        fix: {
          uz: "Dijkstra ildizdan masofa `d + w` ni qo'yadi; Prim esa faqat daraxtdan tashqariga chiquvchi QIRRA VAZNI `w` ni heapga soladi!",
          ru: "Прим минимизирует вес каждого отдельного ребра подключения `w`, а не накопленный путь `d + w` от источника!",
          en: "Prim pops minimum connecting edge cost `w` directly — summing `d + w` turns it into Dijkstra's shortest-path tree instead!",
        },
      },
      {
        title: {
          uz: "2. Kruskal da DSU o'rniga oddiy `visited` to'plami ishlatish",
          ru: "2. Проверять циклы в Крускале обычным `visited` вместо DSU",
          en: "2. Using a `visited` set instead of DSU in Kruskal's",
        },
        fix: {
          uz: "Kruskal ikki alohida komponentani (`A-B` va `C-D`) quradi, keyin `B-C` ikkalasini ulaganda `B` ham `C` ham allaqachon ko'rilgan bo'ladi — lekin ular boshqa komponentada! Faqat DSU komponentalarni ajrata oladi.",
          ru: "В Крускале растут разные острова: ребро между уже посещёнными `B` и `C` может соединять разные компоненты! Отличить мост от цикла может только DSU.",
          en: "Kruskal grows separate islands simultaneously — linking visited node `B` to visited node `C` merges islands rather than cycling, so only DSU distinguishes cycles!",
        },
      },
      {
        title: {
          uz: "3. Bog'lanmagan grafda Prim ni faqat `0` dan chaqirib to'xtash",
          ru: "3. Запускать Прима только от вершины `0` на несвязном графе",
          en: "3. Running Prim from only `start = 0` when the graph is disconnected",
        },
        fix: {
          uz: "Agar ikkinchi orol bo'lsa u tashlab ketiladi. Hamma komponentalar uchun o'rmon kerak bo'lsa `for start in vertices: if start not in in_mst:` yozing.",
          ru: "Без внешнего цикла по всем непосещённым вершинам Прим обработает лишь первую компоненту связности.",
          en: "Wrap Prim inside `for s in vertices: if s not in in_mst:` if your graph may be disconnected and needs a spanning forest.",
        },
      },
      {
        title: {
          uz: "4. DSU `find` da path compression va `rank/size` ni unutish",
          ru: "4. Забыть сжатие путей и ранг в DSU",
          en: "4. Skipping path compression or union-by-rank in DSU",
        },
        fix: {
          uz: "Ularsiz DSU daraxti zanjirga aylanib `find()` `O(V)` gacha, Kruskal esa `O(E · V)` gacha sekinlashib qolishi mumkin.",
          ru: "Без обеих эвристик дерево DSU вырождается в цепочку длиной `V`, ухудшая сложность до `O(E · V)`.",
          en: "Without both optimizations, DSU trees can skew into chains of height `V`, degrading `find` from `O(α(V))` to `O(V)`.",
        },
      },
    ],
    snippets: [
      {
        id: "mst-prim-snippet",
        title: {
          uz: "Prim algoritmi (`heapq` + bog'lanmagan o'rmon qo'llab-quvvatlashi)",
          ru: "Алгоритм Прима на Python (`heapq` + остовный лес)",
          en: "Prim's Algorithm in Python (`heapq` + Spanning Forest Support)",
        },
        caption: {
          uz: "`O(E log V)` — har doim eng arzon chekka qirrani tanlaydi.",
          ru: "`O(E log V)` — выбор минимального выходящего ребра из кучи.",
          en: "`O(E log V)` expanding one tree at a time via min-heap.",
        },
        code: `import heapq

def prim_mst(vertices: list[str], adj: dict[str, list[tuple[str, int]]]):
    in_mst = set()
    mst_edges = []
    total_weight = 0

    for start in vertices:
        if start in in_mst:
            continue
        in_mst.add(start)
        pq = [(w, start, nxt) for nxt, w in adj[start]]
        heapq.heapify(pq)

        while pq:
            w, u, v = heapq.heappop(pq)
            if v in in_mst:
                continue  # Both endpoints already in MST -> cycle!
            in_mst.add(v)
            mst_edges.append((u, v, w))
            total_weight += w
            for nxt, nw in adj[v]:
                if nxt not in in_mst:
                    heapq.heappush(pq, (nw, v, nxt))

    return total_weight, mst_edges`,
      },
      {
        id: "mst-kruskal-snippet",
        title: {
          uz: "Kruskal algoritmi + Disjoint Set Union (`find`, `union`)",
          ru: "Алгоритм Крускала + DSU (сжатие путей и размер)",
          en: "Kruskal's Algorithm + Path-Compressed DSU in Python",
        },
        caption: {
          uz: "`O(E log E)` saralash + deyarli `O(1)` amortizatsiyalashgan DSU.",
          ru: "Сортировка `O(E log E)` + почти константные операции DSU.",
          en: "`O(E log E)` edge sort + nearly constant-time amortized DSU.",
        },
        code: `class DSU:
    def __init__(self, nodes: list[str]):
        self.parent = {x: x for x in nodes}
        self.size = {x: 1 for x in nodes}

    def find(self, x: str) -> str:
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]

    def union(self, a: str, b: str) -> bool:
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False  # Same component -> cycle!
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True

def kruskal_mst(nodes: list[str], edges: list[tuple[str, str, int]]):
    dsu = DSU(nodes)
    mst_edges = []
    total_weight = 0
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        if dsu.union(u, v):
            mst_edges.append((u, v, w))
            total_weight += w
            if len(mst_edges) == len(nodes) - 1:
                break
    return total_weight, mst_edges`,
      },
    ],
  },
  complexity: {
    heading: {
      uz: "C. Murakkablik tahlili — `O(E log V)` vs `O(E log E)`",
      ru: "C. Анализ сложности — `O(E log V)` и `O(E log E)`",
      en: "C. Time & Space Complexity — `O(E log V)` vs `O(E log E)`",
    },
    subtitle: {
      uz: "Siyrak va zich graflar uchun qaysi algoritm tezroq va nima uchun `O(E log E)` asimptotik jihatdan `O(E log V)` bilan teng ekanini biling.",
      ru: "Почему на связных графах `O(E log E)` асимптотически эквивалентна `O(E log V)`, и когда выигрывает каждый метод.",
      en: "Why both algorithms share the `O(E log V)` asymptotic bound on simple graphs and how graph density tilts constant factors.",
    },
    proofNote: {
      uz: "Oddiy grafda ko'pi bilan `E <= V(V - 1)/2 < V²` ta qirra bo'ladi, shu bois `log E <= log(V²) = 2 log V`. Demak Kruskal saralashi `O(E log E)` asimptotik jihatdan `O(E log V)` bilan bir xil! DSU esa path compression + union by rank bilan `O(E · α(V))` — amalda chiziqli `O(E)` vaqt oladi.",
      ru: "В простом графе `E <= V²`, поэтому `log E <= 2 log V`. Следовательно, сортировка Крускала `O(E log E)` эквивалентна `O(E log V)`, а все операции DSU суммарно выполняются за `O(E · α(V)) ≈ O(E)`.",
      en: "Because simple graphs obey `E <= V²`, `log E <= 2 log V = O(log V)`, making `O(E log E)` and `O(E log V)` asymptotically identical! With path compression and union by rank/size, all DSU merges cost just `O(E · α(V))` — effectively `O(E)` amortized.",
    },
    rows: [
      {
        algorithm: { uz: "Prim algoritmi (binary min-heap `heapq`)", ru: "Прим (двоичная куча `heapq`)", en: "Prim's Algorithm (Binary Min-Heap)" },
        time: "O(E log V)",
        space: "O(V + E)",
        note: { uz: "Har bir qirra ko'pi bilan 1 marta heapga kiradi (`V` ta pop)", ru: "До `E` вставок в кучу и `V` извлечений", en: "Up to `E` heap pushes + `V` tree additions" },
      },
      {
        algorithm: { uz: "Kruskal algoritmi (Sort + DSU)", ru: "Крускал (Сортировка + DSU)", en: "Kruskal's Algorithm (Sort + DSU)" },
        time: "O(E log E)",
        space: "O(V + E)",
        note: { uz: "Saralash `E log E` ustun; DSU esa `O(E · α(V))`", ru: "Сортировка доминирует; DSU работает за `O(E · α(V))`", en: "Sorting edges dominates; DSU adds nearly linear `O(E · α(V))`" },
      },
      {
        algorithm: { uz: "Zich Prim (heap yo'q, `O(V²)` matritsa)", ru: "Плотный Прим (матрица без кучи)", en: "Dense Prim (Unheaped `O(V²)` Array)" },
        time: "O(V²)",
        space: "O(V²)",
        note: { uz: "`E ≈ V²` bo'lganda `log V` omilisiz eng tezkor", ru: "При `E ≈ V²` быстрее кучи без логарифма", en: "Beats `O(E log V)` on near-complete graphs (`E ≈ V²`)" },
      },
      {
        algorithm: { uz: "Kruskal (qirralar oldindan saralangan bo'lsa)", ru: "Крускал (уже отсортированные рёбра)", en: "Kruskal (Pre-Sorted Edges)" },
        time: "O(E · α(V))",
        space: "O(V)",
        note: { uz: "Saralash shart bo'lmasa deyarli `O(E)` chiziqli!", ru: "Почти линейно за `O(E)` без сортировки", en: "Nearly linear `O(E)` once edge weights are pre-sorted" },
      },
    ],
  },
  hints: [
    {
      uz: "1-maslahat: Qamrovchi daraxt har doim `V - 1` qirraga ega (`C` komponentali o'rmon esa `V - C`). Agar algoritm oxirida qirralar soni `V - 1` dan kam bo'lsa — graf bog'lanmagan!",
      ru: "Подсказка 1: Связное остовное дерево из `V` вершин всегда содержит ровно `V - 1` рёбер; несвязный граф даёт лес с `V - C` рёбрами.",
      en: "Hint 1: A connected `V`-node spanning tree always has `V - 1` edges; fewer edges cleanly means a disconnected spanning forest (`V - C` edges).",
    },
    {
      uz: "2-maslahat: Prim da faqat QIRRA vazni `w` heapga solinadi (Dijkstra dagi `d + w` emas!), Kruskal da esa DSU `find(u) == find(v)` siklni darhol tutadi.",
      ru: "Подсказка 2: В Приме в кучу кладётся только вес ребра `w` (не `dist + w`), а в Крускале `find(u) == find(v)` сразу отсекает цикл.",
      en: "Hint 2: Push raw edge weight `w` (never `dist + w`) in Prim's heap, and reject `find(u) == find(v)` in Kruskal's DSU.",
    },
    {
      uz: "3-maslahat: DSU tez ishlashi uchun ikkalasini yozing: `find` ichida `parent[x] = find(parent[x])` (path compression) va `union` da kichik to'plamni kattasiga qo'shish (union by size/rank).",
      ru: "Подсказка 3: Для `O(α(V))` в DSU комбинируйте сжатие путей в `find` и объединение меньшего дерева с большим в `union`.",
      en: "Hint 3: Always pair `find` path compression with `union` by size or rank so DSU operations remain nearly constant amortized.",
    },
  ],
  exercises: [
    {
      id: "mst-ex-1",
      title: {
        uz: "1-mashq: MST vs Dijkstra eng qisqa yo'l daraxti tuzog'i",
        ru: "Упражнение 1: MST против дерева кратчайших путей",
        en: "Exercise 1: Why MST Total Cost Differs from Shortest-Path Tree",
      },
      code: `# Undirected weighted graph (start = 'A'):
# Edges: A--B (4), A--C (4), B--C (1)`,
      reasoningSteps: {
        uz: [
          "Dijkstra `A` dan boshlab: `A -> B = 4` va `A -> C = 4` yo'llarini oladi (chunki `A -> B -> C` esa `4 + 1 = 5 > 4` qimmatroq).",
          "Natijada Dijkstra daraxti `A--B (4)` va `A--C (4)` ni saqlaydi -> umumiy qirralar yig'indisi = `4 + 4 = 8`.",
          "MST (Prim yoki Kruskal) eng yengil `B--C (1)` ni albatta oladi va bitta `4` ni (`A--B`) qo'shadi -> umumiy MST vazni = `1 + 4 = 5`!",
        ],
        ru: [
          "Дейкстра от `A` выбирает рёбра `A--B (4)` и `A--C (4)` (`A -> B -> C = 5 > 4`), сумма его дерева равна `8`.",
          "Прим и Крускал в первую очередь берут ребро веса `1` (`B--C`) и одно ребро веса `4`.",
          "Итоговая сумма MST равна `1 + 4 = 5` (дешевле `8`, даже если путь `A -> C` стал равен `5`).",
        ],
        en: [
          "Dijkstra from `A` picks `A--B (4)` and `A--C (4)` because `4 < 4 + 1` individually — total edge sum = `8`.",
          "MST (Prim or Kruskal) takes cheapest edge `B--C (1)` plus one `4`-edge (`A--B` or `A--C`).",
          "MST total weight is `1 + 4 = 5`, proving MST minimizes global edge sum rather than distance from `A`.",
        ],
      },
      options: [
        { uz: "MST ham `8` beradi, chunki har doim Dijkstra daraxtiga teng", ru: "MST тоже даст `8` — они совпадают", en: "MST also sums to `8` (same as Dijkstra's tree)" },
        { uz: "MST umumiy vazni `5` (`B--C (1)` + `A--B (4)`), Dijkstra daraxti esa `8`", ru: "Сумма MST равна `5`, а дерева Дейкстры — `8`", en: "MST sums to `5` (`B--C:1` + `A--B:4`), whereas Dijkstra's tree sums to `8`" },
        { uz: "Graf uchburchak bo'lgani uchun MST mavjud emas", ru: "Из-за цикла MST не существует", en: "No MST exists because the graph has a cycle" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Sikl bor grafdan ham `V - 1` qirra tanlab MST quriladi; MST global summani (`5`) kamaytiradi, Dijkstra esa ildizdan masofani.",
        ru: "Цикл не мешает построению MST — мы просто берём `V - 1` самых дешёвых рёбер без цикла (`1 + 4 = 5`).",
        en: "MST minimizes total tree weight (`5`), whereas a shortest-path tree minimizes source distances (`8` total edge weight).",
      },
    },
    {
      id: "mst-ex-2",
      title: {
        uz: "2-mashq: Kruskal + DSU siklni rad etishi va teng vaznlar",
        ru: "Упражнение 2: Крускал, DSU и равные веса рёбер",
        en: "Exercise 2: Kruskal's Cycle Rejection & Tie-Breaking",
      },
      code: `# 4 nodes: A, B, C, D. Sorted edges:
# (B, C, 2), (A, B, 3), (C, D, 3), (A, C, 3), (B, D, 5)`,
      reasoningSteps: {
        uz: [
          "1) `(B, C, 2)` qabul -> `{B, C}` (`total = 2`).",
          "2) `(A, B, 3)` qabul -> `{A, B, C}` (`total = 5`). 3) `(C, D, 3)` qabul -> `{A, B, C, D}` (`len == 3 == V - 1`, `total = 8`).",
          "Agar teng `3` lar orasidan `(A, C, 3)` ham `(A, B)` dan oldin ko'rilsa edi, `A--B--C` uchburchagini yopuvchi keyingisi DSU da `find(u) == find(v)` sababli RAD etilardi!",
        ],
        ru: [
          "1) Берём `(B, C, 2)` -> компоненты `{B, C}` (`sum = 2`).",
          "2) Берём `(A, B, 3)` (`sum = 5`) и `(C, D, 3)` (`sum = 8`, итого `3 = V - 1` ребра).",
          "Если бы перебирали `(A, C, 3)` раньше `(A, B, 3)`, всё равно оба дали бы один и тот же минимальный вес `8`, а третье ребро треугольника отклонил бы DSU!",
        ],
        en: [
          "1) Accept `(B, C, 2)` -> component `{B, C}` (`weight = 2`).",
          "2) Accept `(A, B, 3)` -> `{A, B, C}` (`weight = 5`); next `(C, D, 3)` -> `{A, B, C, D}` (`3 = V - 1` edges, `weight = 8`).",
          "Notice any edge `(A, C, 3)` left inside `{A, B, C}` is rejected because `find(A) == find(C)`; swapping `(A, B)` vs `(A, C)` gives two valid MSTs of weight `8`.",
        ],
      },
      options: [
        { uz: "Minimal vazn `8` (`3` ta qirra); teng vaznli `(A, B, 3)` vs `(A, C, 3)` tufayli bir nechta to'g'ri MST bor", ru: "Вес `8` (`3` ребра); из-за равных весов `3` возможно несколько MST", en: "Min weight `8` (`3` edges), with multiple valid MSTs due to tie-weight `3`" },
        { uz: "Minimal vazn `11`, chunki `(A, C, 3)` ham qo'shilishi shart", ru: "Вес `11`, так как нужно добавить и `(A, C, 3)`", en: "Min weight `11` because all `3`-weight edges must be included" },
        { uz: "Algoritm `B--C` va `A--B` ni rad etadi", ru: "Алгоритм отклонит `B--C` и `A--B`", en: "Both `B--C` and `A--B` are rejected as cycles" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`V = 4` uchun MST da faqat `3` ta qirra bo'ladi; bir xil `8` vaznli turli tanlovlar teng darajada to'g'ri.",
        ru: "Для `V = 4` в MST ровно `3` ребра, а равные веса допускают разные наборы рёбер с одинаковой суммой `8`.",
        en: "Only `V - 1 = 3` edges fit in a 4-vertex MST; swapping tied `3`-weight links yields another valid MST summing to `8`.",
      },
    },
    {
      id: "mst-ex-3",
      title: {
        uz: "3-mashq: Bog'lanmagan graf va qamrovchi o'rmon qirralari soni",
        ru: "Упражнение 3: Число рёбер в минимальном остовном лесе",
        en: "Exercise 3: Forest Edge Count on Disconnected Components",
      },
      code: `# V = 6 vertices: {A, B, C} connected triangle, {D, E} single edge, {F} isolated
# Run Kruskal across all sorted edges`,
      reasoningSteps: {
        uz: [
          "Grafda `C = 3` ta alohida komponenta bor: `{A, B, C}`, `{D, E}` va yakka `{F}`.",
          "`{A, B, C}` uchun `3 - 1 = 2` qirra, `{D, E}` uchun `2 - 1 = 1` qirra, `{F}` uchun `0` qirra olinadi.",
          "Jami tanlangan qirralar soni = `V - C = 6 - 3 = 3` (< `V - 1 = 5`), bu bog'lanmagan o'rmon ekanini ko'rsatadi.",
        ],
        ru: [
          "В графе `C = 3` компоненты связности: `{A, B, C}`, `{D, E}` и изолированная `{F}`.",
          "Итого рёбер в остовном лесе: `2 + 1 + 0 = 3 = V - C` (меньше `V - 1 = 5`).",
          "Так как `len(mst_edges) < V - 1`, граф несвязен и результат является минимальным остовным лесом.",
        ],
        en: [
          "The graph splits into `C = 3` components: `{A, B, C}` (`2` edges), `{D, E}` (`1` edge), and isolated `{F}` (`0` edges).",
          "Total selected edges = `V - C = 6 - 3 = 3` (strictly less than `V - 1 = 5`).",
          "Checking `len(mst_edges) == V - 1` tells us immediately whether the graph was fully connected or yielded a forest.",
        ],
      },
      options: [
        { uz: "`5` ta qirra — Kruskal komponentalarni havodan ulaydi", ru: "`5` рёбер — Крускал свяжет острова сам", en: "`5` edges — Kruskal invents bridge links" },
        { uz: "`3` ta qirra (`V - C = 6 - 3`), `len < V - 1` esa Minimal Qamrovchi O'rmon ekanini bildiradi", ru: "`3` ребра (`V - C = 6 - 3`) — минимальный остовный лес из 3 компонент", en: "`3` edges (`V - C = 6 - 3`), producing a Minimum Spanning Forest across 3 components" },
        { uz: "Kruskal cheksiz siklga tushadi", ru: "Крускал зациклится", en: "Kruskal hangs in an infinite loop" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Har bir `s` ta tugunli komponenta o'zining `s - 1` qirrali MST sini oladi; yig'indi doim `V - C` ga teng!",
        ru: "Каждая компонента размера `s` даёт `s - 1` рёбер, поэтому сумма по `C` компонентам всегда равна `V - C`.",
        en: "Each component of size `s` spans `s - 1` edges, summing cleanly across `C` components to `V - C = 3` forest edges.",
      },
    },
  ],
  quiz: [
    {
      id: "mstq1",
      prompt: {
        uz: "`V = 12` ta tugundan iborat bog'langan grafning istalgan qamrovchi daraxtida nechta qirra bo'ladi?",
        ru: "Сколько рёбер содержится в любом остовном дереве связного графа из `V = 12` вершин?",
        en: "How many edges does ANY spanning tree of a connected graph with `V = 12` vertices contain?",
      },
      options: [
        { uz: "`12`", ru: "`12`", en: "`12`" },
        { uz: "`11` (`V - 1`)", ru: "`11` (`V - 1`)", en: "`11` (`V - 1`)" },
        { uz: "`24`", ru: "`24`", en: "`24`" },
        { uz: "Qirra vaznlariga bog'liq", ru: "Зависит от весов рёбер", en: "Depends on the edge weights" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Qamrovchi daraxt barcha `V` ta tugunni siklsiz ulaydi va buning uchun doim roppa-rosa `V - 1 = 11` ta qirra zarur.",
        ru: "Любое дерево с `V` вершинами имеет ровно `V - 1` ребро — независимо от весов.",
        en: "Any acyclic connected graph on `V` vertices has strictly `V - 1` edges, regardless of edge weights.",
      },
    },
    {
      id: "mstq2",
      prompt: {
        uz: "Kruskal algoritmida nomzod qirra `(u, v)` ning sikl hosil qilishini DSU qanday tekshiradi?",
        ru: "Как алгоритм Крускала с помощью DSU проверяет, создаст ли ребро `(u, v)` цикл?",
        en: "In Kruskal's algorithm, how does Disjoint Set Union (DSU) detect that adding edge `(u, v)` would create a cycle?",
      },
      options: [
        { uz: "`find(u) == find(v)` (ikkala uchi ham bitta komponentada)", ru: "`find(u) == find(v)` (обе вершины уже в одной компоненте)", en: "`find(u) == find(v)` (`u` and `v` already share the same root)" },
        { uz: "`weight(u, v) < 0`", ru: "`weight(u, v) < 0`", en: "`weight(u, v) < 0`" },
        { uz: "`u` ning darajasi `> 2` bo'lsa", ru: "Если степень `u > 2`", en: "Whenever vertex `u` already has degree `>= 2`" },
        { uz: "`len(edges) > V` bo'lsa", ru: "Если `len(edges) > V`", en: "Whenever `len(edges) > V`" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Agar `u` va `v` allaqachon bitta DSU ildiziga ega bo'lsa, ular orasida daraxt yo'li allaqachon bor — `(u, v)` ni qo'shish sikl yaratadi.",
        ru: "Если `find(u) == find(v)`, между `u` и `v` уже существует путь, и добавление ребра замкнёт цикл.",
        en: "Sharing the same DSU root means a path already connects `u` and `v`; adding `(u, v)` closes a cycle.",
      },
    },
    {
      id: "mstq3",
      prompt: {
        uz: "Path compression va Union by rank/size ishlatilgan DSU ning amaliy amortizatsiyalashgan murakkabligi qanday?",
        ru: "Какова амортизированная сложность операций `find`/`union` в DSU со сжатием путей и объединением по рангу?",
        en: "What is the amortized time complexity per `find`/`union` in DSU with path compression AND union by rank/size?",
      },
      options: [
        { uz: "`O(V)`", ru: "`O(V)`", en: "`O(V)`" },
        { uz: "`O(log² V)`", ru: "`O(log² V)`", en: "`O(log² V)`" },
        { uz: "`O(α(V))` — amalda deyarli `O(1)` o'zgarmas", ru: "`O(α(V))` — практически константа `O(1)`", en: "`O(α(V))` — inverse Ackermann, nearly constant `O(1)`" },
        { uz: "`O(E log V)` har bir chaqiruv uchun", ru: "`O(E log V)` на каждый вызов", en: "`O(E log V)` per single call" },
      ],
      correctIndex: 2,
      explanation: {
        uz: "Teskari Akkerman funksiyasi `α(V)` koinotdagi barcha zarralar sonidan katta `V` uchun ham `<= 5` bo'lib qoladi.",
        ru: "Обратная функция Аккермана `α(V)` растёт настолько медленно, что не превышает `5` для любых реальных размеров графа.",
        en: "Inverse Ackermann `α(V)` stays `<= 5` even for astronomical `V`, making DSU operations effectively constant time.",
      },
    },
    {
      id: "mstq4",
      prompt: {
        uz: "Dijkstra eng qisqa yo'l daraxti va Minimum Spanning Tree (MST) haqidagi qaysi fikr TO'G'RI?",
        ru: "Какое утверждение об отличии MST и дерева кратчайших путей Дейкстры ВЕРНО?",
        en: "Which statement correctly compares a Minimum Spanning Tree (MST) and Dijkstra's Shortest-Path Tree?",
      },
      options: [
        { uz: "Ikkalasi har doim aynan bir xil qirralarni tanlaydi", ru: "Они всегда дают одинаковый набор рёбер", en: "They always select the exact same set of edges" },
        { uz: "MST barcha tugunlarni ulashning minimal UMUMIY xarajatini topadi; Dijkstra esa manbadan har bir tugungacha minimal individual yo'lni", ru: "MST минимизирует СУММАРНЫЙ вес всех рёбер дерева, а Дейкстра — длину пути от старта до каждой отдельной вершины", en: "An MST minimizes the TOTAL sum of tree edges, whereas Dijkstra minimizes individual path distance from a chosen source" },
        { uz: "MST yo'naltirilmagan graflarda ishlamaydi", ru: "MST не работает в неориентированных графах", en: "MSTs only apply to directed graphs" },
        { uz: "Dijkstra kamroq qirra (`V - 2`) ishlatadi", ru: "В дереве Дейкстры `V - 2` ребра", en: "Dijkstra's tree contains `V - 2` edges" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Uchburchak `A--B(4), A--C(4), B--C(1)` da MST umumiy vazni `5` (`A-B`, `B-C`), `A` dan Dijkstra daraxti esa `8` (`A-B`, `A-C`).",
        ru: "В треугольнике `(4, 4, 1)` сумма MST = `5`, а сумма дерева Дейкстры = `8` — критерии оптимизации разные.",
        en: "Optimizing global wire sum (`5`) differs from optimizing per-node distance from `A` (`8` total weight in our triangle example).",
      },
    },
    {
      id: "mstq5",
      prompt: {
        uz: "Siyrak grafda (`E ≈ V`) hamda qirralar ro'yxati tayyor berilganda (yoki bog'lanmagan o'rmon kerak bo'lganda) ko'pincha qaysi algoritm qulayroq?",
        ru: "Какой алгоритм удобнее для разреженного графа по списку рёбер или при построении минимального остовного леса?",
        en: "When edges are sparse (`E ≈ V`), given as an edge list, or disconnected into multiple islands, which MST algorithm is typically cleanest?",
      },
      options: [
        { uz: "Kruskal (saralash + DSU)", ru: "Алгоритм Крускала (сортировка + DSU)", en: "Kruskal's algorithm (sort edges + DSU)" },
        { uz: "Kahn topologik saralash", ru: "Алгоритм Кана", en: "Kahn's topological sort" },
        { uz: "Bellman-Ford", ru: "Беллман — Форд", en: "Bellman-Ford" },
        { uz: "Sekin `O(V³)` Floyd-Warshall", ru: "Флойд — Уоршелл", en: "Floyd-Warshall" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Kruskal qo'shnilik ro'yxati qurmasdan to'g'ridan-to'g'ri saralangan qirralar bo'ylab yuradi va bog'lanmagan komponentalar uchun o'rmonni avtomatik beradi.",
        ru: "Крускал работает напрямую со списком рёбер, сортирует за `O(E log E)` и естественно строит лес при наличии несвязных компонент.",
        en: "Kruskal runs straight over the sorted edge list and naturally yields a Minimum Spanning Forest on disconnected graphs.",
      },
    },
  ],
};
