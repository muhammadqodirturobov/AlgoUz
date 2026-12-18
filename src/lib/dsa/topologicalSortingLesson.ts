import type { LocalizedText } from "../practice/types";

export interface DagConceptCard {
  id: string;
  title: LocalizedText;
  leftSide: LocalizedText;
  rightSide: LocalizedText;
}

export interface DagComparisonRow {
  criterion: LocalizedText;
  kahn: LocalizedText;
  dfs: LocalizedText;
}

export interface DagCodeSnippet {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface DagExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface DagQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface TopologicalSortingLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    concepts: DagConceptCard[];
    workedExampleTitle: LocalizedText;
    workedExampleSteps: { uz: string[]; ru: string[]; en: string[] };
    applicationsHeading: LocalizedText;
    applications: Array<{ title: LocalizedText; modelNote: LocalizedText }>;
  };
  algorithms: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    kahnTitle: LocalizedText;
    kahnSummary: LocalizedText;
    dfsTitle: LocalizedText;
    dfsSummary: LocalizedText;
    cycleWarningTitle: LocalizedText;
    cycleWarningBody: LocalizedText;
    comparisonRows: DagComparisonRow[];
    commonMistakesTitle: LocalizedText;
    commonMistakes: Array<{ title: LocalizedText; fix: LocalizedText }>;
    snippets: DagCodeSnippet[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    proofNote: LocalizedText;
    rows: Array<{
      variant: LocalizedText;
      time: string;
      space: string;
      note: LocalizedText;
    }>;
  };
  hints: LocalizedText[];
  exercises: DagExercise[];
  quiz: DagQuizQuestion[];
}

export const TOPOLOGICAL_SORTING_LESSON: TopologicalSortingLessonContent = {
  slug: "topological-sorting",
  estimatedMinutes: 55,
  title: {
    uz: "Topologik saralash va DAGlar",
    ru: "Топологическая сортировка и DAG",
    en: "Topological Sorting & DAGs",
  },
  subtitle: {
    uz: "Yo'naltirilgan siklsiz graflar (DAG), kirish/chiqish darajasi, Kan (Kahn) BFS navbati, DFS postorder va sikllarni aniqlash.",
    ru: "Ориентированные ациклические графы (DAG), полустепени, алгоритм Кана (BFS), DFS postorder и обнаружение циклов.",
    en: "Master Directed Acyclic Graphs (DAGs), indegree & outdegree, Kahn's BFS algorithm, 3-state DFS topological sort, and cycle detection in O(V + E).",
  },
  objectives: {
    uz: [
      "DAG (Directed Acyclic Graph) bilan oddiy yo'naltirilgan graf orasidagi farqni va nima uchun tartiblash faqat DAGlarda mumkinligini tushunish.",
      "Har bir tugun uchun kirish darajasi (`indegree`) va chiqish darajasi (`outdegree`) ni hisoblash.",
      "Kan (Kahn) algoritmi (navbat + `indegree == 0`) va 3-holatli DFS (`visiting`/`visited`) usullarini Python da yozish va taqqoslash.",
      "Sikl mavjudligini `len(order) < V` yoki `visiting` holatiga qaytish orqali `O(V + E)` vaqtda aniq tutish.",
    ],
    ru: [
      "Понимать разницу между DAG и произвольным ориентированным графом и почему топологический порядок существует только в DAG.",
      "Вычислять полустепень захода (`indegree`) и полустепень исхода (`outdegree`) для каждой вершины.",
      "Реализовать на Python и сравнить алгоритм Кана (`indegree == 0` + очередь) и 3-цветный DFS (reverse postorder).",
      "Обнаруживать циклы за `O(V + E)` через `len(order) < V` в алгоритме Кана или возврат в состояние `visiting` в DFS.",
    ],
    en: [
      "Distinguish a Directed Acyclic Graph (DAG) from a general directed graph and prove why cycles forbid valid topological orderings.",
      "Compute indegree and outdegree to identify independent source tasks (`indegree == 0`).",
      "Implement and compare Kahn's BFS queue algorithm and 3-state DFS reverse-postorder topological sorting in Python.",
      "Detect dependency cycles reliably in `O(V + E)` time and apply topological sorting to schedules, builds, and course graphs.",
    ],
  },
  whyItMatters: {
    uz: "Har safar paket menejeri (`npm`, `pip`), kompilyator (`Makefile`, `Vite`) yoki universitet fanlar jadvali qaysi ishni oldin bajarishni hal qilganda, aslida DAG ustida topologik saralash ishlaydi.",
    ru: "Каждый раз, когда пакетный менеджер (`npm`, `pip`), сборщик (`Makefile`, `Vite`) или учебный план определяет порядок шагов с зависимостями, под капотом работает топологическая сортировка DAG.",
    en: "Whenever a package manager (`npm`, `pip`), build pipeline (`Make`, `Turbopack`), or course planner resolves prerequisites without deadlocks, it computes a topological sort on a DAG.",
  },
  fundamentals: {
    heading: {
      uz: "A. DAGlar, darajalar va topologik tartib",
      ru: "A. DAG, полустепени и топологический порядок",
      en: "A. DAGs, Indegree/Outdegree & Topological Ordering",
    },
    lead: {
      uz: "Topologik tartib — barcha bog'liqliklarni buzmaydigan chiziqli ketma-ketlik: agar `u -> v` yo'naltirilgan qirrasi bo'lsa (`v` tuguni `u` ga bog'liq), natijada `u` albatta `v` dan oldin kelishi shart.",
      ru: "Топологическая сортировка — это линейный порядок вершин графа, при котором для любого ориентированного ребра `u -> v` вершина `u` стоит строго раньше `v`.",
      en: "A topological ordering arranges vertices in a straight line so every directed edge `u -> v` points forward: prerequisite `u` always appears before dependent `v`.",
    },
    concepts: [
      {
        id: "dag-vs-general",
        title: {
          uz: "DAG vs Oddiy Yo'naltirilgan Graf",
          ru: "DAG против произвольного орграфа",
          en: "DAG vs General Directed Graph",
        },
        leftSide: {
          uz: "Oddiy yo'naltirilgan grafda sikllar (`A -> B -> A` yoki `u -> u`) bo'lishi mumkin: `A` dan boshlab yana `A` ga qaytish mumkin.",
          ru: "Обычный ориентированный граф допускает циклы (`A -> B -> A` или петли `u -> u`): зависимость может замкнуться сама на себя.",
          en: "A general directed graph allows directed cycles (`A -> B -> A` or self-loops `u -> u`) where dependencies trap execution.",
        },
        rightSide: {
          uz: "DAG (Directed Acyclic Graph) — yo'naltirilgan, lekin birorta ham sikli yo'q graf. Har bir bo'sh bo'lmagan DAGda kamida bitta `indegree == 0` bosh tugun mavjud.",
          ru: "DAG (ориентированный ациклический граф) полностью лишён направленных циклов. В любом непустом DAG всегда есть хотя бы один исток с `indegree == 0`.",
          en: "A DAG has directed edges and zero cycles. Every non-empty DAG guarantees at least one source vertex with `indegree == 0` and one sink with `outdegree == 0`.",
        },
      },
      {
        id: "indegree-outdegree",
        title: {
          uz: "Kirish darajasi (`indegree`) va Chiqish darajasi (`outdegree`)",
          ru: "Полустепень захода (`indegree`) и исхода (`outdegree`)",
          en: "Indegree & Outdegree",
        },
        leftSide: {
          uz: "`indegree(v)` — `v` ga kirib kelayotgan qirralar soni (nechta shart bajarilishi kerak). `indegree == 0` bo'lsa, vazifa darhol boshlashga tayyor!",
          ru: "`indegree(v)` — число рёбер, входящих в `v` (сколько зависимостей ещё не выполнено). Если `indegree == 0`, задачу можно запускать сразу.",
          en: "`indegree(v)` counts incoming edges into `v` (unresolved prerequisites). When `indegree(v) == 0`, `v` is immediately ready to run.",
        },
        rightSide: {
          uz: "`outdegree(u)` — `u` dan chiquvchi qirralar soni (`u` tugagach qaysi tugunlar ochiladi). Istalgan grafda `sum(indegree) == sum(outdegree) == E`.",
          ru: "`outdegree(u)` — число исходящих рёбер из `u` (`len(adj[u])`). В любом орграфе всегда выполняется `sum(indegree) == sum(outdegree) == E`.",
          en: "`outdegree(u)` counts outgoing edges leaving `u` (`len(adj[u])`). Across the entire graph, `sum(indegree) == sum(outdegree) == E`.",
        },
      },
      {
        id: "why-only-dag",
        title: {
          uz: "Nima uchun siklda topologik tartib imkonsiz?",
          ru: "Почему цикл делает сортировку невозможной?",
          en: "Why Cycles Block Topological Ordering",
        },
        leftSide: {
          uz: "`A -> B -> C -> A` siklida `A` `B` dan oldin, `B` `C` dan oldin va `C` `A` dan oldin turishi kerak — bu matematik ziddiyat (`t(A) < t(B) < t(C) < t(A)`).",
          ru: "В цикле `A -> B -> C -> A` требуется одновременно `t(A) < t(B) < t(C) < t(A)`, что математически невозможно.",
          en: "A cycle `A -> B -> C -> A` demands `pos(A) < pos(B) < pos(C) < pos(A)` simultaneously — a strict contradiction.",
        },
        rightSide: {
          uz: "Sikl ichidagi tugunlarning `indegree` qiymati hech qachon `0` ga tushmaydi; tashqi tugunlar tugagach ham ular qolib ketadi.",
          ru: "У вершин внутри цикла `indegree` никогда не опускается до `0`: после обработки ациклической части цикл остаётся заблокированным.",
          en: "Every cycle member always receives an incoming edge from inside the cycle, so its `indegree` never reaches `0`.",
        },
      },
      {
        id: "uniqueness",
        title: {
          uz: "Topologik tartib yagona emas!",
          ru: "Топологический порядок не обязан быть единственным!",
          en: "Multiple Valid Orderings Can Exist",
        },
        leftSide: {
          uz: "Agar ikki mustaqil vazifaning (`B` va `C`) kirish darajasi bir vaqtda `0` bo'lsa, navbatdan qaysi birini oldin olishimizdan qat'i nazar ikkala natija ham to'g'ri.",
          ru: "Если у нескольких независимых вершин (например, `B` и `C`) одновременно `indegree == 0`, их можно поставить в любом взаимном порядке.",
          en: "Whenever multiple vertices have `indegree == 0` simultaneously (say `B` and `C`), either relative placement satisfies all edge constraints.",
        },
        rightSide: {
          uz: "Agar leksikografik eng kichik tartib kerak bo'lsa, oddiy `deque` o'rniga `heapq` (min-heap) ishlatib eng kichik ID ni tanlash mumkin (`O(V log V + E)`).",
          ru: "Если нужен лексикографически наименьший порядок, вместо обычной очереди `deque` используют `heapq` (`min-heap`) за `O(V log V + E)`.",
          en: "If a problem requires the lexicographically smallest topological order, replace Kahn's FIFO `deque` with a min-heap `heapq` (`O(V log V + E)`).",
        },
      },
    ],
    workedExampleTitle: {
      uz: "Jonli misol: `A -> B`, `A -> C`, `B -> D`, `C -> D`, `D -> E` (Olmos DAG)",
      ru: "Пошаговый пример: `A -> B`, `A -> C`, `B -> D`, `C -> D`, `D -> E` (Ромбовидный DAG)",
      en: "Worked Trace: Diamond Prerequisites `A -> B, A -> C, B -> D, C -> D, D -> E`",
    },
    workedExampleSteps: {
      uz: [
        "1-qadam: Boshlang'ich `indegree`lar: `A: 0`, `B: 1`, `C: 1`, `D: 2`, `E: 1`. Faqat `A` tayyor -> `q = [A]`.",
        "2-qadam: `A` ni chiqaramiz (`order = [A]`). Qo'shnilar `B` va `C` dan `1` ayiramiz -> `B: 0`, `C: 0` -> `q = [B, C]`.",
        "3-qadam: `B` va `C` endi bir vaqtda tayyor! Navbat tartibida `[A, B, C, D, E]` ham to'g'ri, `[A, C, B, D, E]` ham to'g'ri.",
        "4-qadam: `B` chiqqanda `D` ni `2 -> 1` ga tushiradi (hali tayyor emas, chunki `C` tugamagan!). `C` chiqqandagina `D: 1 -> 0` bo'ladi.",
        "5-qadam: `D` -> `E: 0` ni ochadi. `len(order) == 5 == V`, demak graf toza DAG!",
      ],
      ru: [
        "Шаг 1: Считаем `indegree`: `A: 0`, `B: 1`, `C: 1`, `D: 2`, `E: 1`. Готова только вершина `A` -> `q = [A]`.",
        "Шаг 2: Извлекаем `A` (`order = [A]`). Уменьшаем `B` и `C` до `0` -> `q = [B, C]`.",
        "Шаг 3: Обе вершины `B` и `C` независимы! Валидны и `[A, B, C, D, E]`, и `[A, C, B, D, E]`.",
        "Шаг 4: После `B` счётчик `D` падает с `2` до `1` (ждать `C`!). Только после `C` счётчик `D` становится `0` и `D` попадает в очередь.",
        "Шаг 5: После `D` открывается `E`. Так как `len(order) == 5 == V`, граф корректен и не содержит циклов.",
      ],
      en: [
        "Step 1: Compute initial `indegree`: `A: 0`, `B: 1`, `C: 1`, `D: 2`, `E: 1`. Only `A` has `0` prerequisites -> `q = [A]`.",
        "Step 2: Pop `A` (`order = [A]`), decrement `B` and `C` to `0`, and enqueue both -> `q = [B, C]`.",
        "Step 3: Notice branching! Both `[A, B, C, D, E]` and `[A, C, B, D, E]` are valid because `B` and `C` do not depend on each other.",
        "Step 4: Popping `B` drops `D` from `2` to `1` (`D` still waits for `C`). Popping `C` drops `D` from `1` to `0`, finally enqueuing `D`.",
        "Step 5: Popping `D` unlocks `E`. `len(order) == 5 == V` confirms zero cycles.",
      ],
    },
    applicationsHeading: {
      uz: "Amaliy qo'llanilishi",
      ru: "Где применяется в реальных системах",
      en: "Real-World Applications",
    },
    applications: [
      {
        title: { uz: "Universitet fanlari jadvali (Prerequisites)", ru: "Учебный план и пререквизиты", en: "Course Prerequisites" },
        modelNote: {
          uz: "Tugun = fan, `Intro -> Algo -> Compilers` qirrasi o'rganish tartibini belgilaydi. Sikl bo'lsa talaba hech qachon bitira olmaydi.",
          ru: "Вершина — предмет, ребро `Intro -> Algo` задаёт требование сдать базовый курс до продвинутого.",
          en: "Vertices = courses, edge `CS101 -> Algorithms` enforces passing prerequisites before advanced seminars.",
        },
      },
      {
        title: { uz: "Yig'ish tizimlari (Build Systems & Compilers)", ru: "Системы сборки (Make / Vite / Webpack)", en: "Build Systems & Module Bundlers" },
        modelNote: {
          uz: "Agar `moduleA` `types.ts` ni import qilsa, `types -> moduleA` qirrasi oldin kompilyatsiya qilinadigan fayllarni belgilaydi.",
          ru: "Модуль `types` должен быть скомпилирован до импортирующего его `moduleA`. Циклический import вызывает ошибку сборки.",
          en: "If `app.tsx` imports `utils.ts`, edge `utils -> app` dictates compile order and flags circular imports.",
        },
      },
      {
        title: { uz: "Vazifalarni rejalashtirish (CI/CD & Airflow DAGs)", ru: "Оркестрация задач (Airflow / CI-CD)", en: "Task Scheduling & Data Pipelines" },
        modelNote: {
          uz: "`indegree == 0` bo'lgan barcha vazifalar (masalan `lint` va `unit-tests`) bir bosqichda parallel ishga tushirilishi mumkin.",
          ru: "Все вершины текущего слоя `indegree == 0` (например `lint` и `test`) можно запускать параллельно перед `deploy`.",
          en: "All zero-indegree nodes in the current Kahn frontier (e.g. `lint` and `unit-test`) can execute in parallel before `deploy`.",
        },
      },
      {
        title: { uz: "Paket menejerlari (`pip`, `npm`, `apt`)", ru: "Пакетные менеджеры (`pip`, `npm`, `apt`)", en: "Package & Dependency Resolution" },
        modelNote: {
          uz: "Kutubxonalar bog'liqlik grafi orqali o'rnatiladi; siklik bog'liqlik topilsa foydalanuvchiga aniq xato chiqariladi.",
          ru: "Граф зависимостей определяет порядок установки и инициализации библиотек без циклических конфликтов.",
          en: "Package resolvers flatten dependency trees bottom-up so every library initializes after its required libraries.",
        },
      },
    ],
  },
  algorithms: {
    heading: {
      uz: "B. Kan (Kahn) algoritmi vs DFS topologik saralash",
      ru: "B. Алгоритм Кана (BFS) против DFS-сортировки",
      en: "B. Kahn's Algorithm vs DFS Postorder",
    },
    subtitle: {
      uz: "Ikkalasi ham `O(V + E)` vaqtda ishlaydi, lekin qachon qaysi birini tanlash vazifaning shartiga bog'liq.",
      ru: "Оба подхода работают за `O(V + E)`, но используют разные механизмы и удобны в разных сценариях.",
      en: "Both run in `O(V + E)` time, yet Kahn's works top-down from ready sources while DFS works bottom-up from completed dependencies.",
    },
    kahnTitle: {
      uz: "1. Kan (Kahn) algoritmi — `indegree` va `deque` (Yuqoridan pastga)",
      ru: "1. Алгоритм Кана — `indegree` и очередь `deque` (Сверху вниз)",
      en: "1. Kahn's Algorithm — Live Indegrees + BFS Queue (Top-Down)",
    },
    kahnSummary: {
      uz: "Boshida `indegree[v] == 0` bo'lgan barcha tugunlarni navbatga soling. Har safar `u` ni chiqarib natijaga yozing va barcha chiqish qirralari `u -> v` uchun `indegree[v] -= 1` qiling; agar `0` ga tushsa, `v` ni navbatga qo'shing.",
      ru: "Добавьте в очередь все вершины с `indegree == 0`. Извлекайте `u`, записывайте в ответ и уменьшайте `indegree[v]` у всех соседей `v`; если стало `0`, ставьте `v` в очередь.",
      en: "Enqueue all vertices with `indegree == 0`. Repeatedly pop `u`, append it to `order`, decrement `indegree[v]` for each outgoing edge `u -> v`, and enqueue `v` the moment its `indegree` hits `0`.",
    },
    dfsTitle: {
      uz: "2. DFS topologik saralash — 3-holat + teskari postorder (Pastdan yuqoriga)",
      ru: "2. DFS-сортировка — 3 состояния + обратный postorder (Снизу вверх)",
      en: "2. DFS Topological Sort — 3-State Cycle Guard + Reverse Postorder (Bottom-Up)",
    },
    dfsSummary: {
      uz: "Agar `u -> v` bo'lsa, `dfs(u)` tugashidan oldin `dfs(v)` albatta tugaydi (`v` postorderga oldin tushadi). Oxirida postorder ro'yxatini teskari aylantirsak (`reversed(post)`), har bir `u` o'zining barcha `v` laridan oldinga o'tadi.",
      ru: "Для каждого ребра `u -> v` рекурсия `dfs(v)` завершится раньше `dfs(u)`, значит в `postorder` потомок `v` окажется раньше `u`. Переворот `reversed(postorder)` гарантирует `u` раньше `v`.",
      en: "For every edge `u -> v`, `dfs(v)` finishes before `dfs(u)`, placing `v` before `u` in `postorder`. Reversing `postorder` guarantees `u` lands strictly before every reachable `v`.",
    },
    cycleWarningTitle: {
      uz: "Ikkala usulda ham siklni aniqlash shart!",
      ru: "Как обнаруживается цикл в обоих подходах",
      en: "How Each Algorithm Detects a Cycle",
    },
    cycleWarningBody: {
      uz: "Kan algoritmida navbat bo'shagach `len(order) != V` bo'lsa — grafda sikl bor (sikl tugunlari hech qachon `indegree == 0` bo'la olmaydi). DFS da esa `state[v] == 1` (hozirgina rekursiya stekida turgan tugunga orqa-qirra) uchrasa darhol sikl topiladi!",
      ru: "В алгоритме Кана: если после опустошения очереди `len(order) < V`, оставшиеся вершины заблокированы циклом. В DFS: ребро в вершину со статусом `1` (активно в стеке вызовов) — это обратное ребро цикла!",
      en: "In Kahn's algorithm, if the queue empties while `len(order) < V`, the remaining nodes with `indegree > 0` contain a cycle. In DFS, encountering an edge to a vertex in state `1` (`visiting` — currently on the call stack) immediately proves a cycle!",
    },
    comparisonRows: [
      {
        criterion: { uz: "Asosiy tuzilma", ru: "Структура данных", en: "Core Structure" },
        kahn: { uz: "BFS `deque` + `indegree[]` massivi", ru: "Очередь `deque` + массив `indegree[]`", en: "FIFO `deque` (or `heapq`) + `indegree[]`" },
        dfs: { uz: "Rekursiya steki + `state` (`0/1/2`) + `postorder`", ru: "Стек вызовов + `state` (`0/1/2`) + `postorder`", en: "Call stack + 3-color `state` (`0/1/2`) + `postorder`" },
      },
      {
        criterion: { uz: "Sikl signali", ru: "Признак цикла", en: "Cycle Detection" },
        kahn: { uz: "`len(order) != V` oxirida tekshiriladi", ru: "`len(order) != V` в конце цикла", en: "`len(order) != V` when queue empties" },
        dfs: { uz: "`state[v] == 1` (`visiting`) ga orqa qirra darhol aniqlanadi", ru: "Обратное ребро в `state[v] == 1` (`visiting`) сразу в моменте", en: "Back-edge to `state[v] == 1` (currently on call stack)" },
      },
      {
        criterion: { uz: "Leksikografik eng kichik tartib", ru: "Лексикографически мин. порядок", en: "Lexicographical Order / Parallel Layers" },
        kahn: { uz: "Juda oson (`heapq` + daraja bo'yicha `len(q)` bosqich)", ru: "Легко (`heapq` и подсчёт слоёв)", en: "Natural (`heapq` for smallest order; queue size for level count)" },
        dfs: { uz: "Kafolatlamaydi (postorder rekursiyaga bog'liq)", ru: "Неудобно (зависит от глубины ветвей)", en: "Awkward (order depends on deep subtree exit order)" },
      },
      {
        criterion: { uz: "Qachon afzal?", ru: "Когда лучше выбрать?", en: "When Preferred?" },
        kahn: { uz: "Parallel bosqichlar (semestrlar soni), leksikografik tartib, iterativ yechim", ru: "Подсчёт параллельных уровней/семестров, минимальный порядок, без рекурсии", en: "Semester/parallel level counting, smallest lexicographical order, iterative loop" },
        dfs: { uz: "Postorder DP (DAGdagi eng uzun yo'l), kompilyator dependency daraxtlari", ru: "DP по postorder (длиннейший путь в DAG), рекурсивный обход зависимостей", en: "Postorder DAG DP (longest path), recursive dependency visitors, simple `O(V)` stack" },
      },
    ],
    commonMistakesTitle: {
      uz: "Ko'p uchraydigan 4 ta xato",
      ru: "4 частые ошибки при реализации",
      en: "4 Common Implementation Pitfalls",
    },
    commonMistakes: [
      {
        title: {
          uz: "1. Kan algoritmida `len(order) != V` ni tekshirmaslik",
          ru: "1. Забыть проверку `len(order) != V` в алгоритме Кана",
          en: "1. Returning Kahn's `order` without checking `len(order) == n`",
        },
        fix: {
          uz: "Grafda sikl bo'lsa, Kan qisman ro'yxat qaytaradi (masalan sikl tashqarisidagi tugunlar). Sikl bo'lganda bo'sh `[]` qaytarishni unutmang!",
          ru: "При наличии цикла алгоритм Кана вернёт частичный список без вершин цикла. Обязательно проверяйте `return order if len(order) == n else []`.",
          en: "On a cyclic graph, Kahn's still outputs acyclic prefix nodes before stalling! Always return `order if len(order) == n else []`.",
        },
      },
      {
        title: {
          uz: "2. Yo'naltirilgan DFS da faqat `visited` (2 holat) ishlatish",
          ru: "2. Использовать 2 состояния вместо 3 в ориентированном DFS",
          en: "2. Using a 2-state `visited` set instead of 3 states in Directed DFS",
        },
        fix: {
          uz: "Olmos DAG (`A -> B -> D`, `A -> C -> D`) sikl emas! Ikkinchi yo'l `D` ga borganda `D` allaqachon tugagan (`2`), stekda (`1`) emas. `2` holatni sikl deb o'ylamang.",
          ru: "Ромб `A -> B -> D`, `A -> C -> D` — не цикл! Когда вторая ветка приходит в `D`, она уже в состоянии `2` (готова), а не `1` (в стеке).",
          en: "A diamond `A -> B -> D`, `A -> C -> D` is NOT a cycle! When DFS reaches `D` a second time, `D` is `done (2)`, not `visiting (1)`.",
        },
      },
      {
        title: {
          uz: "3. DFS da natijani `postorder` o'rniga kirishda (preorder) yozish",
          ru: "3. Добавлять вершину при входе в DFS вместо выхода (preorder)",
          en: "3. Appending in DFS Preorder instead of Reversing Postorder",
        },
        fix: {
          uz: "Agar `A -> C` va `B -> C` bo'lsa va `B` `A` dan keyin boshlansa, preorder `C` ni `B` dan oldin qo'yib qo'yadi! Faqat barcha bolalar tugagach (`post.append(u)`) yozib oxirida `.reverse()` qiling.",
          ru: "Если есть `A -> C` и `B -> C`, preorder поставит `C` до `B`! Записывайте только при выходе из рекурсии и в конце переверните список.",
          en: "With `A -> C` and `B -> C`, preorder could place `C` before `B`. Always append upon recursion exit (`postorder`) and reverse once finished.",
        },
      },
      {
        title: {
          uz: "4. Bog'lanmagan DAG komponentalarini tashlab ketish",
          ru: "4. Запустить DFS только из одной стартовой вершины",
          en: "4. Starting DFS from only vertex `0` on a disconnected DAG",
        },
        fix: {
          uz: "Barcha `0..n-1` tugunlar bo'yicha `for u in range(n): if state[u] == 0: dfs(u)` yozing — aks holda kirish darajasi `0` bo'lgan boshqa mustaqil komponentalar qolib ketadi.",
          ru: "Оборачивайте DFS в `for u in range(n): if state[u] == 0: dfs(u)` — иначе изолированные компоненты останутся пропущенными.",
          en: "Always loop `for u in range(n): if state[u] == 0: dfs(u)` so separate islands and sources are included.",
        },
      },
    ],
    snippets: [
      {
        id: "topo-kahn-snippet",
        title: {
          uz: "Kan (Kahn) algoritmi — `deque` + `indegree` (Course Schedule II)",
          ru: "Алгоритм Кана (Python + проверка цикла)",
          en: "Kahn's Algorithm in Python (BFS + Cycle Detection)",
        },
        caption: {
          uz: "`len(order) != n` bo'lsa sikl aniqlanadi va `[]` qaytadi.",
          ru: "Если `len(order) != n`, граф содержит цикл.",
          en: "Returns `[]` if any cycle leaves vertices with positive indegree.",
        },
        code: `from collections import deque

def topo_kahn(n: int, edges: list[tuple[int, int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    indegree = [0] * n
    for u, v in edges:
        adj[u].append(v)
        indegree[v] += 1

    q = deque([i for i in range(n) if indegree[i] == 0])
    order = []

    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return order if len(order) == n else []  # [] => cycle detected

print(topo_kahn(5, [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)]))`,
      },
      {
        id: "topo-dfs-snippet",
        title: {
          uz: "DFS topologik saralash — 3-holatli sikl tekshiruvi + reverse postorder",
          ru: "DFS топологическая сортировка — 3 состояния (0, 1, 2)",
          en: "3-State DFS Topological Sort in Python (Reverse Postorder)",
        },
        caption: {
          uz: "`0 = ko'rilmagan`, `1 = joriy stekda`, `2 = yakunlangan`.",
          ru: "`0 = не посещена`, `1 = в текущем стеке`, `2 = завершена`.",
          en: "`0 = unvisited`, `1 = visiting (on call stack)`, `2 = done`.",
        },
        code: `def topo_dfs(n: int, edges: list[tuple[int, int]]) -> list[int]:
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)

    state = [0] * n  # 0: unvisited, 1: visiting, 2: done
    post = []

    def dfs(u: int) -> bool:
        state[u] = 1
        for v in adj[u]:
            if state[v] == 1:
                return False  # Back-edge -> cycle!
            if state[v] == 0 and not dfs(v):
                return False
        state[u] = 2
        post.append(u)
        return True

    for u in range(n):
        if state[u] == 0 and not dfs(u):
            return []

    post.reverse()
    return post

print(topo_dfs(5, [(0, 1), (0, 2), (1, 3), (2, 3), (3, 4)]))`,
      },
    ],
  },
  complexity: {
    heading: {
      uz: "C. Murakkablik tahlili — Nima uchun O(V + E)?",
      ru: "C. Анализ сложности — Почему O(V + E)?",
      en: "C. Time & Space Complexity — Why `O(V + E)`?",
    },
    subtitle: {
      uz: "Har bir tugun ko'pi bilan bir marta navbatga/stekka kiradi (`O(V)`) va har bir yo'naltirilgan qirra faqat bir marta tekshiriladi (`O(E)`).",
      ru: "Каждая вершина обрабатывается не более одного раза (`O(V)`), а каждое ориентированное ребро просматривается ровно один раз (`O(E)`).",
      en: "Each vertex enters the queue or finishes DFS recursion at most once (`O(V)`), and each directed edge is traversed once (`O(E)`).",
    },
    proofNote: {
      uz: "Amortizatsiyalashgan yig'indi: barcha tugunlarning chiqish darajalari yig'indisi `sum(outdegree(u)) = E` ga teng. Shu sababli tashqi `while`/`for` va ichki qo'shnilar sikli qo'shilganda `O(V * E)` EMAS, aynan `O(V + E)` hosil bo'ladi!",
      ru: "Сумма длин всех списков смежности `sum(outdegree(u)) = E`. Поэтому двойная вложенность циклов не даёт `O(V * E)` — суммарное число итераций внутреннего цикла равно `E`, а итог — `O(V + E)`.",
      en: "Why `V + E` instead of `V * E`? Summing `outdegree(u)` over all vertices equals `E` total outgoing edge checks across the entire run, yielding linear `O(V + E)` total work.",
    },
    rows: [
      {
        variant: { uz: "Kan algoritmi (`deque` + qo'shnilik ro'yxati)", ru: "Алгоритм Кана (`deque` + список смежности)", en: "Kahn's Algorithm (`deque` + Adj List)" },
        time: "O(V + E)",
        space: "O(V + E)",
        note: { uz: "`indegree` va `q` uchun `O(V)`, graf uchun `O(V + E)`", ru: "`O(V)` на `indegree` и очередь, `O(V + E)` на граф", en: "`O(V)` for indegree/queue plus graph storage" },
      },
      {
        variant: { uz: "Leksikografik eng kichik Kan (`heapq`)", ru: "Лексикографический Кан (`heapq`)", en: "Lexicographical Kahn's (`heapq`)" },
        time: "O(V log V + E)",
        space: "O(V + E)",
        note: { uz: "Har bir tugun heapdan `O(log V)` da olinadi", ru: "Извлечение минимума из кучи стоит `O(log V)` на вершину", en: "Each of `V` pops/pushes pays `O(log V)` heap cost" },
      },
      {
        variant: { uz: "DFS 3-holatli saralash (qo'shnilik ro'yxati)", ru: "DFS с 3 состояниями (список смежности)", en: "3-State DFS Reverse Postorder (Adj List)" },
        time: "O(V + E)",
        space: "O(V + E)",
        note: { uz: "`state[]`, `post[]` va rekursiya chuqurligi eng yomon holda `O(V)`", ru: "`state[]`, `post[]` и глубина стека до `O(V)`", en: "Auxiliary `state[]`, `post[]`, and call stack up to depth `V`" },
      },
      {
        variant: { uz: "Qo'shnilik matritsasi (`V x V`) ustida Kan / DFS", ru: "Кан / DFS по матрице смежности (`V x V`)", en: "Kahn's / DFS over Adjacency Matrix" },
        time: "O(V²)",
        space: "O(V²)",
        note: { uz: "Har tugun uchun butun `V` qatorini tekshirish kerak", ru: "Для каждой вершины приходится сканировать всю строку длины `V`", en: "Must scan all `V` matrix entries per popped vertex" },
      },
    ],
  },
  hints: [
    {
      uz: "1-maslahat: Topologik saralash faqat DAG (yo'naltirilgan siklsiz graf) uchungina mavjud. Avval qirralar qaysi tomonga qarab turishini aniqlang: `prereq -> course` tartibida `indegree == 0` bo'lganlar birinchi bajariladi.",
      ru: "Подсказка 1: Топологический порядок существует только для DAG. В модели `prereq -> course` первыми выполняются вершины с `indegree == 0`.",
      en: "Hint 1: Topological ordering only exists on a DAG. Always model dependency direction explicitly (`prereq -> dependent`) so ready tasks start with `indegree == 0`.",
    },
    {
      uz: "2-maslahat: Kan algoritmida tugun chiqqanda barcha `adj[u]` qo'shnilarning `indegree` si `1` ga kamayadi; faqat `0` ga tushgan tugungina navbatga qo'shiladi. Yakunda `len(order) < V` chiqsa — sikl bor!",
      ru: "Подсказка 2: В алгоритме Кана сосед `v` попадает в очередь ровно в тот момент, когда его `indegree` опускается с `1` до `0`. Если к концу `len(order) < V`, в графе есть цикл.",
      en: "Hint 2: In Kahn's algorithm, push neighbor `v` only at the exact moment `indegree[v]` drops from `1` to `0`. After the queue empties, `len(order) < V` guarantees a cycle.",
    },
    {
      uz: "3-maslahat: DFS usulida 3 ta holat ishlating (`0=unvisited`, `1=visiting`, `2=done`). `state[v] == 1` ga tushish — haqiqiy sikl (`back-edge`), `state[v] == 2` esa shunchaki olmos (diamond) yo'l birlashuvi!",
      ru: "Подсказка 3: В DFS используйте 3 цвета (`0=не посещена`, `1=в стеке`, `2=готова`). Только переход в `1` означает цикл, тогда как повторный вход в `2` допустим в ромбовидном DAG.",
      en: "Hint 3: In DFS, track 3 states (`0=unvisited`, `1=visiting`, `2=done`). Only hitting state `1` (currently active on the stack) signals a cycle; hitting `2` is just a convergent DAG path.",
    },
  ],
  exercises: [
    {
      id: "topo-ex-1",
      title: {
        uz: "1-mashq: Kan algoritmi va yashirin sikl qoldig'i",
        ru: "Упражнение 1: Алгоритм Кана и заблокированный цикл",
        en: "Exercise 1: Kahn's Indegree Drop & Residual Cycle",
      },
      code: `edges = [(0, 1), (1, 2), (2, 3), (3, 1)]  # n = 4 vertices: 0, 1, 2, 3
# Initial indegrees: 0 -> 0, 1 -> 2 (from 0 and 3), 2 -> 1, 3 -> 1`,
      reasoningSteps: {
        uz: [
          "Boshlang'ich navbatda faqat `0` bor (`indegree[0] == 0`). Tugun `1` ning ikkita kiruvchi qirrasi bor: `0 -> 1` va `3 -> 1`.",
          "`0` navbatdan chiqariladi (`order = [0]`) va `indegree[1]` ni `2 -> 1` ga tushiradi.",
          "`indegree[1]` hali `1` ga teng bo'lgani uchun navbatga hech kim qo'shilmaydi va navbat bo'shaydi!",
        ],
        ru: [
          "Изначально в очереди только `0` (`indegree[0] == 0`). У вершины `1` два входящих ребра: `0 -> 1` и `3 -> 1`.",
          "Извлекаем `0` (`order = [0]`), уменьшая `indegree[1]` с `2` до `1`.",
          "Так как `indegree[1] != 0`, ни одна новая вершина не попадает в очередь; цикл `1 -> 2 -> 3 -> 1` полностью блокирует продолжение.",
        ],
        en: [
          "Initially only vertex `0` has `indegree == 0` (`indegree[1] = 2` from both `0` and `3`).",
          "Kahn's pops `0` (`order = [0]`) and decrements `indegree[1]` from `2` to `1`.",
          "Now the queue is empty while `{1, 2, 3}` still have `indegree == 1`: `len(order) = 1 < 4` proves cycle `1 -> 2 -> 3 -> 1`.",
        ],
      },
      options: [
        { uz: "`order = [0, 1, 2, 3]` (To'g'ri DAG)", ru: "`order = [0, 1, 2, 3]` (корректный DAG)", en: "`order = [0, 1, 2, 3]` (Valid DAG)" },
        { uz: "Kan `[0]` da to'xtaydi (`len(order) < 4`) — sikl aniqlandi!", ru: "Кан остановится на `[0]` (`len(order) < 4`) — обнаружен цикл!", en: "Kahn stalls at `[0]` (`len < 4`) — cycle detected!" },
        { uz: "Algoritm cheksiz siklga tushib qoladi", ru: "Алгоритм уйдёт в бесконечный цикл", en: "Kahn's enters an infinite loop forever" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Kan algoritmi hech qachon cheksiz siklga tushmaydi — `indegree > 0` tugunlar shunchaki navbatga kirmaydi va `len(order) < n` bo'lgani uchun sikl darhol aniqlanadi.",
        ru: "Алгоритм Кана не зависает: вершины цикла просто не набирают `indegree == 0`, и проверка `len(order) < 4` сразу ловит цикл.",
        en: "Kahn's never loops infinitely on a cycle — cycle vertices stay outside the queue so `len(order) < n` catches the deadlock cleanly.",
      },
    },
    {
      id: "topo-ex-2",
      title: {
        uz: "2-mashq: Olmos DAG va 2-holat vs 3-holat tuzog'i",
        ru: "Упражнение 2: Ромбовидный DAG и ошибка с 2 состояниями DFS",
        en: "Exercise 2: Diamond DAG Trap (`2-State` vs `3-State` DFS)",
      },
      code: `# Graph: A -> B -> D and A -> C -> D (no cycles)
def buggy_cycle_check(u, seen):
    seen.add(u)
    for v in adj[u]:
        if v in seen: return True  # BUG! Is D a cycle?
        if buggy_cycle_check(v, seen): return True
    return False`,
      reasoningSteps: {
        uz: [
          "`dfs(A)` avval `B -> D` yo'lidan borib `D` ni `seen` ga qo'shadi va `dfs(D)` ham, `dfs(B)` ham tugaydi.",
          "Keyin `dfs(A)` ikkinchi shox `C` ga kiradi; `C -> D` tekshirilganda `D` allaqachon `seen` ichida, lekin `D` hozir rekursiya stekida EMAS!",
          "To'g'ri 3-holatli DFS da `D` holati `2 (done)` bo'lgani uchun sikl emas, faqat `state[v] == 1 (visiting)` sikl hisoblanadi.",
        ],
        ru: [
          "`dfs(A)` сначала проходит `A -> B -> D`, добавляя `D` в `seen`, и полностью завершает `dfs(D)` и `dfs(B)`.",
          "Затем `dfs(A)` заходит в ветку `C` и проверяет `C -> D`: вершина `D` уже в `seen`, но она не находится в текущем стеке вызовов!",
          "Только 3 состояния (`0/1/2`) отличают готовый путь (`state == 2`) от активного цикла (`state == 1`).",
        ],
        en: [
          "`dfs(A)` first traverses `A -> B -> D`, adding `D` to `seen`, then `dfs(D)` and `dfs(B)` finish and unwind.",
          "Next `dfs(A)` explores `C -> D`: `buggy_cycle_check` sees `D in seen` and falsely screams CYCLE even though no back-edge exists!",
          "Using 3 states (`0/1/2`) tells us `D` is `done (2)` rather than `visiting (1)`.",
        ],
      },
      options: [
        { uz: "Ha, `buggy_cycle_check` `False` (sikl yo'q) qaytaradi", ru: "Да, функция корректно вернёт `False`", en: "`buggy_cycle_check` correctly returns `False` (acyclic)" },
        { uz: "Xato: `C -> D` da `D` allaqachon `done (2)` bo'lsa ham yolg'on sikl (`True`) qaytaradi", ru: "Баг: вернёт ложный цикл (`True`) на ребре `C -> D`", en: "Bug: falsely reports cycle (`True`) at `C -> D` because it confuses `done` with `on_stack`" },
        { uz: "`RecursionError` beradi", ru: "Вызовет `RecursionError`", en: "Crashes with `RecursionError`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Yo'naltirilgan graflarda ikki xil yo'l bir tugunda uchrashishi (olmos DAG) odatiy hol; faqat aktiv stekdagi (`state == 1`) tugunga qaytishgina sikl bo'ladi.",
        ru: "В DAG две разные ветви могут вести в одну вершину `D`. Цикл означает именно ребро назад в вершину из активного стека (`state == 1`).",
        en: "Convergent branches (`B -> D` and `C -> D`) are completely valid in a DAG. You must distinguish `visiting (1)` from `done (2)`.",
      },
    },
    {
      id: "topo-ex-3",
      title: {
        uz: "3-mashq: Parallel bosqichlar (semestrlar) sonini hisoblash",
        ru: "Упражнение 3: Подсчёт минимального числа параллельных шагов",
        en: "Exercise 3: Computing Minimum Parallel Semesters with Kahn's Layers",
      },
      code: `# Each semester you can take ANY number of courses whose prerequisites are satisfied.
# Graph edges: A -> B, A -> C, B -> D, C -> D, D -> E`,
      reasoningSteps: {
        uz: [
          "1-semestr: boshida `indegree == 0` bo'lgan barcha fanlar — `{A}` (`len(q) = 1`).",
          "2-semestr: `A` tugagach ochilgan barcha fanlar — `{B, C}` bir vaqtda o'qiladi!",
          "3-semestr: `{D}` (ham `B`, ham `C` tugagach ochiladi), 4-semestr: `{E}`. Jami 4 semestr.",
        ],
        ru: [
          "Семестр 1: все предметы с `indegree == 0` -> `{A}`.",
          "Семестр 2: после `A` одновременно разблокируются `{B, C}` — их можно пройти параллельно!",
          "Семестр 3: `{D}` (когда сданы и `B`, и `C`), Семестр 4: `{E}`. Итого 4 семестра.",
        ],
        en: [
          "Layer 1: all initial `indegree == 0` nodes -> `{A}`.",
          "Layer 2: popping layer 1 unlocks `{B, C}` simultaneously (taken in parallel).",
          "Layer 3: popping `{B, C}` drops `D` to `0` -> `{D}`; Layer 4: `{E}`. Total = `4` waves (not `5`!).",
        ],
      },
      options: [
        { uz: "4 semestr (`[A]` -> `[B, C]` -> `[D]` -> `[E]`)", ru: "4 семестра (`[A]` -> `[B, C]` -> `[D]` -> `[E]`)", en: "4 semesters (`{A}` -> `{B, C}` -> `{D}` -> `{E}`)" },
        { uz: "5 semestr (har bir fan alohida)", ru: "5 семестров (по одному предмету)", en: "5 semesters (one per course strictly)" },
        { uz: "2 semestr", ru: "2 семестра", en: "2 semesters" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Kan algoritmida navbatni qatlam-ba-qatlam (`for _ in range(len(q))`) qayta ishlash DAGdagi eng uzun zanjir va minimal parallel bosqichlar sonini beradi!",
        ru: "Обработка очереди по уровням `for _ in range(len(q))` в алгоритме Кана находит длину критического пути (минимум параллельных шагов).",
        en: "Running Kahn's algorithm level-by-level (`for _ in range(len(q))`) measures the DAG's critical path length — 4 waves in `O(V + E)` time.",
      },
    },
  ],
  quiz: [
    {
      id: "tq1",
      prompt: {
        uz: "Quyidagi graflardan qaysi biri topologik saralashga EGA bo'lishi kafolatlanadi?",
        ru: "Для какого класса графов всегда существует хотя бы одна топологическая сортировка?",
        en: "Which class of graphs is guaranteed to have at least one valid topological ordering?",
      },
      options: [
        { uz: "Istalgan bog'langan yo'naltirilmagan graf", ru: "Любой связный неориентированный граф", en: "Any connected undirected graph" },
        { uz: "Har qanday yo'naltirilgan siklsiz graf (DAG)", ru: "Любой ориентированный ациклический граф (DAG)", en: "Any Directed Acyclic Graph (DAG)" },
        { uz: "Faqat daraxtlar (`V - 1` qirrali), olmos DAGlar mumkin emas", ru: "Только деревья без ромбов", en: "Only trees; diamond subgraphs have no topological ordering" },
        { uz: "Har qanday yo'naltirilgan graf, hattoki siklli bo'lsa ham", ru: "Любой ориентированный граф, даже с циклами", en: "Any directed graph, even with directed cycles" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Topologik tartib faqat yo'naltirilgan siklsiz graflarda (DAG) — jumladan bog'lanmagan va olmos DAGlarda ham — mavjud.",
        ru: "Топологическая сортировка существует для всех и только всех DAG (включая несвязные и ромбовидные).",
        en: "A graph admits a topological ordering if and only if it is a Directed Acyclic Graph (DAG), including diamonds and disconnected components.",
      },
    },
    {
      id: "tq2",
      prompt: {
        uz: "Kan (Kahn) algoritmining birinchi qadamida qaysi tugunlar navbatga (`deque`) qo'shiladi?",
        ru: "Какие вершины помещаются в очередь в самом начале алгоритма Кана?",
        en: "Which vertices are pushed into the queue at the start of Kahn's algorithm?",
      },
      options: [
        { uz: "Chiqish darajasi `outdegree == 0` bo'lgan tugunlar", ru: "Вершины с `outdegree == 0`", en: "Vertices with `outdegree == 0` (sinks)" },
        { uz: "Kirish darajasi `indegree == 0` bo'lgan barcha tugunlar", ru: "Все вершины с `indegree == 0`", en: "All vertices with `indegree == 0` (sources)" },
        { uz: "Faqat `0`-raqamli tugun", ru: "Только вершина `0`", en: "Only vertex `0`" },
        { uz: "Eng ko'p qirraga ega tugunlar", ru: "Вершины с максимальной степенью", en: "Vertices with maximum total degree" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`indegree == 0` tugunlarning birorta ham oldindan bajarilishi kerak bo'lgan sharti yo'q, shuning uchun ular birinchi navbatga kiradi.",
        ru: "У вершин с `indegree == 0` нет входящих зависимостей — их можно обработать первыми.",
        en: "`indegree == 0` means zero unmet prerequisites, so those vertices are ready immediately.",
      },
    },
    {
      id: "tq3",
      prompt: {
        uz: "Kan algoritmi yakunida `len(order) < V` chiqsa, bu nimani anglatadi?",
        ru: "Что означает ситуация `len(order) < V` после опустошения очереди в алгоритме Кана?",
        en: "What does `len(order) < V` after Kahn's queue becomes empty prove?",
      },
      options: [
        { uz: "Graf bog'lanmagan, shuning uchun boshqa komponenta qolib ketgan", ru: "Граф несвязен, пропущена вторая компонента", en: "The graph is disconnected so a second component was missed" },
        { uz: "Grafda kamida bitta yo'naltirilgan sikl bor — topologik tartib mavjud emas", ru: "В графе есть хотя бы один ориентированный цикл", en: "The graph contains at least one directed cycle — no topological sort exists" },
        { uz: "Xotira yetishmagan", ru: "Переполнение очереди", en: "The queue ran out of memory" },
        { uz: "`dfs` o'rniga `bfs` ishlatilgani uchun xato chiqqan", ru: "Ошибка выбора BFS вместо DFS", en: "Kahn's only works on balanced trees" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Bog'lanmagan DAG bo'lganda ham hamma bosh tugunlar (`indegree == 0`) boshidanoq navbatga kiradi. Faqat sikl bo'lgandagina `indegree > 0` tugunlar qolib `len(order) < V` bo'ladi.",
        ru: "Даже в несвязном DAG у каждой компоненты есть свой исток с `indegree == 0`. Необработанные вершины остаются только из-за цикла.",
        en: "Even disconnected DAG components have their own `indegree == 0` sources. Remaining nodes strictly indicate a directed cycle deadlock.",
      },
    },
    {
      id: "tq4",
      prompt: {
        uz: "Qo'shnilik ro'yxati (`Adjacency List`) bilan berilgan `V` ta tugun va `E` ta qirrali DAGda Kan va DFS topologik saralashning vaqt murakkabligi qancha?",
        ru: "Какова временная сложность алгоритма Кана и DFS-сортировки на списке смежности для DAG с `V` вершинами и `E` рёбрами?",
        en: "What is the time complexity of Kahn's BFS and 3-state DFS topological sorting on an adjacency list with `V` vertices and `E` edges?",
      },
      options: [
        { uz: "`O(V²)`", ru: "`O(V²)`", en: "`O(V²)`" },
        { uz: "`O(V log V)`", ru: "`O(V log V)`", en: "`O(V log V)`" },
        { uz: "`O(V + E)`", ru: "`O(V + E)`", en: "`O(V + E)`" },
        { uz: "`O(V * E)`", ru: "`O(V * E)`", en: "`O(V * E)`" },
      ],
      correctIndex: 2,
      explanation: {
        uz: "Har bir tugun bir marta qayta ishlanadi (`O(V)`) va har bir yo'naltirilgan qirra jami bir marta aylaniladi (`O(E)`), jami `O(V + E)`.",
        ru: "Каждая вершина входит в очередь/стек не более раза (`O(V)`), а каждое ребро просматривается ровно один раз (`O(E)`).",
        en: "Each vertex is processed once (`O(V)`) and each edge is inspected once across all iterations (`O(E)`), giving `O(V + E)` total.",
      },
    },
    {
      id: "tq5",
      prompt: {
        uz: "Agar masalada bir nechta to'g'ri topologik tartiblar ichidan LEKSIKOGRAFIK ENG KICHIK tartibni topish so'ralsa, qaysi tuzilma eng qulay?",
        ru: "Какой вариант проще всего даёт лексикографически НАИМЕНЬШИЙ топологический порядок при нескольких допустимых решениях?",
        en: "If multiple valid topological orderings exist and you need the lexicographically smallest one, which variation should you choose?",
      },
      options: [
        { uz: "Kan algoritmida oddiy `deque` o'rniga `heapq` (min-heap) ishlatish (`O(V log V + E)`)", ru: "Алгоритм Кана с min-кучей `heapq` вместо обычной очереди `deque`", en: "Kahn's algorithm replacing the FIFO `deque` with a min-heap (`heapq`) in `O(V log V + E)`" },
        { uz: "DFS ni teskari aylantirmasdan qaytarish", ru: "Обычный DFS без разворота ответа", en: "DFS without reversing postorder" },
        { uz: "Qo'shnilik ro'yxatini matritsaga almashtirish", ru: "Переход на матрицу смежности", en: "Switching to an adjacency matrix" },
        { uz: "Barcha qirralarni ikki tomonlama qilish", ru: "Превращение графа в неориентированный", en: "Converting edges to undirected edges" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`heapq` har bir qadamda hozir bajarishga tayyor (`indegree == 0`) barcha tugunlar orasidan eng kichik ID ni tanlab oladi.",
        ru: "Минимальная куча `heapq` на каждом шаге выбирает наименьшую среди всех доступных вершин с `indegree == 0`.",
        en: "Replacing Kahn's queue with a min-heap guarantees that among all currently unlocked `indegree == 0` vertices, the smallest ID is always chosen next.",
      },
    },
  ],
};
