import type { LocalizedText } from "../practice/types";

export interface HeapCodeSnippet {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface HeapOperationSection {
  id: "peek" | "insert" | "extract" | "build";
  title: LocalizedText;
  complexityBadge: string;
  summary: LocalizedText;
  steps: { uz: string[]; ru: string[]; en: string[] };
  code: string;
}

export interface HeapComparisonRow {
  criterion: LocalizedText;
  heapText: LocalizedText;
  bstText: LocalizedText;
}

export interface HeapComplexityRow {
  operation: LocalizedText;
  time: string;
  space: string;
  why: LocalizedText;
}

export interface HeapExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface HeapQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface HeapsLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    minVsMaxHeading: LocalizedText;
    minHeapCard: { title: LocalizedText; rule: LocalizedText; rootNote: LocalizedText };
    maxHeapCard: { title: LocalizedText; rule: LocalizedText; rootNote: LocalizedText };
    formulasHeading: LocalizedText;
    formulas: Array<{ formula: string; meaning: LocalizedText }>;
    completePropertyNote: LocalizedText;
    heapVsBstHeading: LocalizedText;
    heapVsBstRows: HeapComparisonRow[];
  };
  operations: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    items: HeapOperationSection[];
    bottomUpHeading: LocalizedText;
    bottomUpBody: LocalizedText;
    bottomUpBreakdown: { uz: string[]; ru: string[]; en: string[] };
  };
  priorityQueues: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    pqVsQueueNote: LocalizedText;
    methods: Array<{
      method: string;
      heapOp: LocalizedText;
      behavior: LocalizedText;
    }>;
    tieBreakNote: LocalizedText;
    applicationsHeading: LocalizedText;
    applications: Array<{ title: LocalizedText; description: LocalizedText }>;
    runnableExamples: HeapCodeSnippet[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    heightInsightTitle: LocalizedText;
    heightInsightBody: LocalizedText;
    rows: HeapComplexityRow[];
  };
  hints: LocalizedText[];
  exercises: HeapExercise[];
  quiz: HeapQuizQuestion[];
}

export const HEAPS_LESSON: HeapsLessonContent = {
  slug: "heaps-priority-queues",
  estimatedMinutes: 50,
  title: {
    uz: "Uyum (Heap) va Ustuvor navbatlar",
    ru: "Кучи (Heaps) и очереди с приоритетом",
    en: "Heaps & Priority Queues Foundations",
  },
  subtitle: {
    uz: "O(1) min/max kirish, sift-up / sift-down, O(n) pastdan yuqoriga build_heap va Python `heapq` asosidagi ustuvor navbatlar.",
    ru: "Доступ к min/max за O(1), просеивание sift-up и sift-down, построение кучи за O(n) и очереди с приоритетом на `heapq`.",
    en: "Master min/max heaps, array index math, O(log n) sift-up/sift-down, O(n) bottom-up heapify, and priority queues in Python.",
  },
  objectives: {
    uz: [
      "Min-heap va max-heap tartib invariantini hamda tugallangan ikkilik daraxt (complete tree) xossasini tushunish",
      "`parent`, `left`, `right` massiv indeksi formulalari bilan heap ni qo'shimcha ko'rsatkichlarsiz saqlash",
      "Insert (`sift-up`), Extract (`sift-down`) va nima uchun `build_heap` `O(n)` ishlashini mantiqan asoslash",
      "CPU rejalashtirish, vazifa navbatlari va Top-K masalalari uchun `Priority Queue` (`heapq`) qurish",
    ],
    ru: [
      "Понимать инвариант min-heap и max-heap, а также роль свойства завершённого дерева (complete binary tree)",
      "Хранить кучу в плотном массиве по формулам `parent`, `left`, `right` без указателей `left`/`right`",
      "Разбирать `insert` (sift-up), `extract` (sift-down) и доказательство линейного времени `O(n)` для `build_heap`",
      "Реализовывать очереди с приоритетом (`heapq`) для планировщиков задач и поиска Top-K элементов",
    ],
    en: [
      "Understand min-heap vs max-heap invariants and why the complete binary tree property prevents skewing",
      "Map tree parents and children directly to array indices using zero pointers",
      "Trace O(log n) sift-up/sift-down and explain why bottom-up heap construction runs in O(n), not O(n log n)",
      "Implement Priority Queues in Python for scheduling, CPU queues, and Top-K selection problems",
    ],
  },
  whyItMatters: {
    uz: "Har safar eng shoshilinch vazifani, eng kichik masofani (Dijkstra) yoki oqimdagi Top-K qiymatlarni darhol topish kerak bo'lganda butun massivni qayta-qayta saralash (`O(n log n)`) sekinlik qiladi — Heap esa eng muhim elementni har doim `heap[0]` da tayyor tutadi!",
    ru: "Когда нужно постоянно выбирать самую срочную задачу, кратчайший путь (Дейкстра) или Top-K элементов потока, полная сортировка (`O(n log n)`) слишком медленна — куча всегда держит оптимум на вершине `heap[0]`.",
    en: "Whenever software must repeatedly pick the most urgent job, shortest graph edge (Dijkstra), or Top-K stream items, re-sorting every time is too slow — a heap keeps the extremum ready at `heap[0]` at all times.",
  },
  fundamentals: {
    heading: {
      uz: "A. Heap asoslari va tuzilishi",
      ru: "A. Основы и устройство бинарной кучи",
      en: "A. Heap Fundamentals & Array Layout",
    },
    lead: {
      uz: "Binary Heap — ikkita qoidaga bo'ysunadigan tugallangan ikkilik daraxt (complete binary tree): birinchidan, barcha darajalar oxirgi qavatdan tashqari to'la (oxirgi qavat chapdan o'ngga bo'shliqsiz to'ldiriladi); ikkinchidan, har bir ota tugun o'z farzandlari bilan qat'iy tartib munosabatida turadi.",
      ru: "Бинарная куча (Binary Heap) — это завершённое бинарное дерево, в котором все уровни заполнены слева направо без пропусков, а каждый родитель удовлетворяет инварианту сравнения со своими прямыми потомками.",
      en: "A Binary Heap is a complete binary tree obeying two guarantees: structurally, every level fills strictly left-to-right with zero holes so it fits inside a Python `list`; logically, every parent satisfies an ordering rule against both children.",
    },
    minVsMaxHeading: {
      uz: "Min-Heap va Max-Heap",
      ru: "Min-Heap и Max-Heap",
      en: "Min-Heap vs Max-Heap",
    },
    minHeapCard: {
      title: { uz: "Min-Heap (Eng kichigi tepada)", ru: "Min-Heap (Минимум наверху)", en: "Min-Heap (Smallest First)" },
      rule: {
        uz: "Har bir ota farzandlaridan kichik yoki teng: `heap[parent] <= heap[child]`.",
        ru: "Каждый родитель меньше или равен своим детям: `heap[parent] <= heap[child]`.",
        en: "Every parent is less than or equal to its children: `heap[parent] <= heap[child]`.",
      },
      rootNote: {
        uz: "Ildiz `heap[0]` doimo eng kichik qiymat (Python `heapq` sukut bo'yicha min-heap).",
        ru: "Корень `heap[0]` всегда хранит минимум (модуль `heapq` в Python реализует min-heap).",
        en: "`heap[0]` is always the global minimum (Python's standard `heapq` builds min-heaps).",
      },
    },
    maxHeapCard: {
      title: { uz: "Max-Heap (Eng kattasi tepada)", ru: "Max-Heap (Максимум наверху)", en: "Max-Heap (Largest First)" },
      rule: {
        uz: "Har bir ota farzandlaridan katta yoki teng: `heap[parent] >= heap[child]`.",
        ru: "Каждый родитель больше или равен своим детям: `heap[parent] >= heap[child]`.",
        en: "Every parent is greater than or equal to its children: `heap[parent] >= heap[child]`.",
      },
      rootNote: {
        uz: "Ildiz `heap[0]` doimo eng katta qiymat (`heapq` da qiymatlarni `-x` qilib simulyatsiya qilish ham mumkin).",
        ru: "Корень `heap[0]` всегда содержит максимум (в `heapq` легко эмулируется через `-x`).",
        en: "`heap[0]` is always the global maximum (simulated in `heapq` by storing negated keys `-x`).",
      },
    },
    formulasHeading: {
      uz: "0-dan boshlangan massiv indeksi formulalari",
      ru: "Формулы индексов для 0-индексированного массива",
      en: "Zero-Indexed Array Mapping Formulas",
    },
    formulas: [
      {
        formula: "parent = (i - 1) // 2",
        meaning: {
          uz: "`i > 0` bo'lgan tugunning ota-ona indeksini `O(1)` da topadi.",
          ru: "Находит индекс родителя для любого узла `i > 0` за `O(1)`.",
          en: "Finds the parent index of any non-root slot `i > 0` in `O(1)`.",
        },
      },
      {
        formula: "left = 2 * i + 1",
        meaning: {
          uz: "`i`-tugunning chap farzandi (`left < len(heap)` bo'lsa mavjud).",
          ru: "Левый потомок узла `i` (существует, если `left < len(heap)`).",
          en: "Maps to `i`'s left child (present whenever `left < len(heap)`).",
        },
      },
      {
        formula: "right = 2 * i + 2",
        meaning: {
          uz: "`i`-tugunning o'ng farzandi (`right < len(heap)` bo'lsa mavjud).",
          ru: "Правый потомок узла `i` (существует, если `right < len(heap)`).",
          en: "Maps to `i`'s right child (present whenever `right < len(heap)`).",
        },
      },
    ],
    completePropertyNote: {
      uz: "Nega `complete binary tree` muhim? Tugunlar darajama-daraja bo'shliqsiz joylashgani uchun: (1) `left`/`right` obyekt havolalari kerak bo'lmaydi (`O(1)` xotira tejaladi), (2) massiv oxiriga qo'shish/o'chirish oson va (3) balandlik doim aniq `floor(log2(n))` bo'lib qoladi — daraxt hech qachon og'ib ketmaydi!",
      ru: "Почему важно свойство завершённого дерева? Плотная укладка слева направо: (1) убирает лишние ссылки `left`/`right`, (2) делает вставку в конец массива элементарной и (3) жёстко ограничивает высоту величиной `floor(log2(n))` — куча никогда не вырождается!",
      en: "Why does completeness matter? Packing levels left-to-right (1) eliminates `left`/`right` node pointers, (2) makes tail append/pop trivial on a dynamic array, and (3) locks height at `floor(log2(n))` — unlike an unbalanced BST, a heap can never skew to `O(n)` height!",
    },
    heapVsBstHeading: {
      uz: "Heap Invarianti va BST Invarianti farqi",
      ru: "Отличие инварианта Heap от инварианта BST",
      en: "Heap Invariant vs BST Invariant",
    },
    heapVsBstRows: [
      {
        criterion: { uz: "Tartib qoidasi", ru: "Правило порядка", en: "Ordering Guarantee" },
        heapText: {
          uz: "Kuchsiz (qisman) tartib: faqat `ota <= farzand` (Min-Heap). Chap va o'ng qardoshlar orasida qoida yo'q.",
          ru: "Частичный порядок: только `родитель <= ребёнок`. Между левым и правым поддеревьями порядка нет.",
          en: "Partial vertical order: `parent <= child` only. Left and right subtrees have NO left-vs-right rule.",
        },
        bstText: {
          uz: "Qat'iy global tartib: chapdagi barcha tugunlar `< ota <` o'ngdagi barcha tugunlar.",
          ru: "Строгий глобальный порядок: всё слева `< родитель <` всё справа.",
          en: "Strict global order: every left descendant `< node <` every right descendant.",
        },
      },
      {
        criterion: { uz: "Min / Max ni ko'rish", ru: "Чтение Min / Max", en: "Peek Extremum" },
        heapText: {
          uz: "`O(1)` — doimo `heap[0]` da tayyor.",
          ru: "`O(1)` — всегда лежит в `heap[0]`.",
          en: "`O(1)` directly at `heap[0]`.",
        },
        bstText: {
          uz: "Muvozanatli BST da eng chap/o'ngga tushish `O(log n)` oladi.",
          ru: "Спуск к самому левому/правому краю занимает `O(log n)`.",
          en: "Requires descending to leftmost/rightmost node in `O(log n)`.",
        },
      },
      {
        criterion: { uz: "Ixtiyoriy qiymatni qidirish", ru: "Поиск произвольного ключа", en: "Arbitrary Search" },
        heapText: {
          uz: "`O(n)` — chap ham, o'ng ham izlangan qiymatni saqlashi mumkin.",
          ru: "`O(n)` — искомый ключ может находиться в любой ветке.",
          en: "`O(n)` linear scan — smaller or larger values can sit in either branch.",
        },
        bstText: {
          uz: "`O(log n)` (muvozanatli BST da) — har taqqoslashda yarmi tashlanadi.",
          ru: "`O(log n)` (в сбалансированном BST) — отбрасываем половину поддерева.",
          en: "`O(log n)` in balanced BST — eliminates half the tree per check.",
        },
      },
      {
        criterion: { uz: "Saralangan ketma-ketlik", ru: "Отсортированный обход", en: "Sorted Traversal" },
        heapText: {
          uz: "`Inorder` saralamaydi; tartibli chiqarish uchun `extract` ni `n` marta chaqirish (`Heapsort`, `O(n log n)`) kerak.",
          ru: "`Inorder` не сортирует; для сортировки извлекаем корень `n` раз (`Heapsort`, `O(n log n)`).",
          en: "`Inorder` does NOT sort a heap; sorting extracts the root `n` times (`Heapsort`, `O(n log n)`).",
        },
        bstText: {
          uz: "`Inorder` aylanishi `O(n)` vaqtda to'g'ridan-to'g'ri saralangan ro'yxat beradi.",
          ru: "Обход `Inorder` выдаёт отсортированную последовательность за `O(n)`.",
          en: "`Inorder` emits ascending sorted order directly in `O(n)`.",
        },
      },
    ],
  },

  operations: {
    heading: {
      uz: "B. Asosiy Heap amallari",
      ru: "B. Основные операции с кучей",
      en: "B. Core Heap Operations",
    },
    subtitle: {
      uz: "Barcha heap mutatsiyalari ikki bosqichga bo'linadi: avval tugallangan daraxt shaklini saqlang, so'ng `sift_up` yoki `sift_down` bilan tartib invariantini tiklang.",
      ru: "Любое изменение кучи сохраняет структуру завершённого дерева, после чего восстанавливает порядок просеиванием вверх (`sift_up`) или вниз (`sift_down`).",
      en: "Every mutation preserves completeness first, then restores the heap ordering invariant via `sift_up` or `sift_down`.",
    },
    items: [
      {
        id: "peek",
        title: { uz: "1. Peek (Eng kichik/katta elementni ko'rish)", ru: "1. Peek (Просмотр вершины)", en: "1. Peek Root Minimum / Maximum" },
        complexityBadge: "O(1)",
        summary: {
          uz: "Heap invariantiga ko'ra eng muhim element har doim `0`-indeksda turadi — daraxtni o'zgartirmasdan `heap[0]` ni o'qiymiz.",
          ru: "По инварианту экстремум всегда расположен в нулевом индексе массива — просто возвращаем `heap[0]` без изменений.",
          en: "By the heap invariant, the extremum always sits at index `0` — return `heap[0]` directly without touching any other node.",
        },
        steps: {
          uz: [
            "Avval `if not heap` bo'sh holatni tekshiring.",
            "`heap[0]` ni qaytaring (`O(1)`).",
          ],
          ru: [
            "Проверьте, что куча не пуста (`if not heap`).",
            "Верните `heap[0]` за `O(1)`.",
          ],
          en: [
            "Guard against empty heap (`if not heap`).",
            "Read `heap[0]` in constant `O(1)` time.",
          ],
        },
        code: `def heap_peek(heap):
    if not heap:
        return None
    return heap[0]

print(heap_peek([4, 7, 10, 12]))`,
      },
      {
        id: "insert",
        title: { uz: "2. Qo'shish va Sift-Up (`bubble-up`)", ru: "2. Вставка и Sift-Up (просеивание вверх)", en: "2. Insert & Sift-Up (Bubble-Up)" },
        complexityBadge: "O(log n)",
        summary: {
          uz: "Yangi qiymatni massiv oxiriga (`append`) qo'shamiz (tugallangan daraxtning keyingi bo'sh bargi), so'ng ota tugun bilan solishtirib yuqoriga ko'taramiz.",
          ru: "Добавляем элемент в конец массива (на следующее свободное место листа), затем поднимаем его вверх через обмены с родителем, пока нарушен порядок.",
          en: "Append the new value at the array tail (keeping the tree complete), then bubble it upward swapping with its parent until the invariant holds.",
        },
        steps: {
          uz: [
            "`heap.append(val)` bilan oxiriga joylashtiring (`i = len(heap) - 1`).",
            "`i > 0` va `heap[i] < heap[parent]` (Min-Heap) bo'lsa, ota bilan almashtiring (`parent = (i - 1) // 2`).",
            "To'g'ri joy topilganda yoki ildiz `0` ga yetganda to'xtang (ko'pi bilan `floor(log2 n)` qadam).",
          ],
          ru: [
            "Добавьте элемент в конец: `heap.append(val)`, `i = len(heap) - 1`.",
            "Пока `i > 0` и `heap[i] < heap[parent]`, меняйте местами с родителем `(i - 1) // 2`.",
            "Остановитесь при выполнении инварианта или достижении корня `0` (максимум `log2 n` подъёмов).",
          ],
          en: [
            "Append `val` to the end (`i = len(heap) - 1`).",
            "While `i > 0` and child beats `parent = (i - 1) // 2`, swap them.",
            "Stop as soon as parent dominates child or `i == 0` (at most `O(log n)` swaps).",
          ],
        },
        code: `def heappush_min(heap, val):
    heap.append(val)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] >= heap[parent]:
            break
        heap[i], heap[parent] = heap[parent], heap[i]
        i = parent

h = [7, 12, 9, 35, 25]
heappush_min(h, 5)
print("After insert 5:", h)`,
      },
      {
        id: "extract",
        title: { uz: "3. Ildizni olish va Sift-Down (`heapify`)", ru: "3. Извлечение корня и Sift-Down", en: "3. Extract Root & Sift-Down" },
        complexityBadge: "O(log n)",
        summary: {
          uz: "`heap[0]` ni to'g'ridan-to'g'ri o'chirib bo'lmaydi (daraxtda teshik qoladi va massiv siljiydi). Shuning uchun ildizni oxirgi barg bilan almashtirib `pop()` qilamiz, so'ng yangi ildizni mos farzand tomonga pastga tushiramiz.",
          ru: "Удалить `heap[0]` сдвигом нельзя — это сломает структуру дерева за `O(n)`. Поэтому переносим последний лист в корень, убираем хвост и опускаем корень вниз к меньшему (в min-heap) ребёнку.",
          en: "You cannot delete index `0` directly without shifting `O(n)` items and breaking completeness. Swap the last leaf into index `0`, `pop()` the tail, then sink the displaced root down toward the winning child.",
        },
        steps: {
          uz: [
            "`heap[0]` ni javob sifatida saqlang va oxirgi elementni `heap[0]` ga qo'ying (`heap.pop()`).",
            "Chap (`2*i + 1`) va o'ng (`2*i + 2`) farzandlardan eng kichigini (Max-Heap da eng kattasini) tanlang.",
            "Agar o'sha farzand `heap[i]` dan ustun bo'lsa, almashtiring va pastga tushing.",
          ],
          ru: [
            "Сохраните `heap[0]`, поместите на его место последний элемент (`heap.pop()`).",
            "Выберите лучшего потомка из `2*i + 1` и `2*i + 2` (меньшего для min-heap, большего для max-heap).",
            "Если потомок строго лучше `heap[i]`, поменяйте местами и продолжайте спуск.",
          ],
          en: [
            "Save `heap[0]`, move the tail item into `heap[0]`, and `pop()` the tail.",
            "Pick the smaller child (`min-heap`) or larger child (`max-heap`) among `2*i + 1` and `2*i + 2`.",
            "If that best child beats `heap[i]`, swap and sink `i` downward until settled.",
          ],
        },
        code: `def sift_down_min(heap, i, n):
    while 2 * i + 1 < n:
        best = 2 * i + 1
        right = 2 * i + 2
        if right < n and heap[right] < heap[best]:
            best = right
        if heap[i] <= heap[best]:
            break
        heap[i], heap[best] = heap[best], heap[i]
        i = best

def heappop_min(heap):
    if not heap:
        return None
    top = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        sift_down_min(heap, 0, len(heap))
    return top

h = [7, 12, 9, 35, 25, 18]
print("Popped:", heappop_min(h), "Rest:", h)`,
      },
      {
        id: "build",
        title: { uz: "4. Massivdan Heap qurish (`build_heap`)", ru: "4. Построение кучи из массива (`build_heap`)", en: "4. Build Heap Bottom-Up" },
        complexityBadge: "O(n)",
        summary: {
          uz: "Barcha `n` elementni birma-bir `insert` qilish o'rniga (`O(n log n)`), barglarni tashlab oxirgi ichki tugun `n // 2 - 1` dan `0` gacha orqaga `sift_down` chaqiramiz.",
          ru: "Вместо `n` вставок сверху вниз (`O(n log n)`) начинаем с последнего родителя `n // 2 - 1` и идём к `0`, вызывая `sift_down`.",
          en: "Instead of pushing `n` items one by one (`O(n log n)`), start from the last parent node `n // 2 - 1` down to `0` and call `sift_down` in place.",
        },
        steps: {
          uz: [
            "`n // 2` dan `n - 1` gacha bo'lgan barcha indekslar barg (farzandi yo'q) — ular allaqachon 1-tugunli to'g'ri heap!",
            "`i = n // 2 - 1` dan `0` gacha teskari yurib har bir qism daraxtga `sift_down` qo'llang.",
            "Natija joyida (`O(1)` qo'shimcha xotira) va `O(n)` vaqtda tayyor bo'ladi.",
          ],
          ru: [
            "Все индексы от `n // 2` до `n - 1` — листья без детей, они уже корректные мини-кучи.",
            "Идём в обратном порядке от `i = n // 2 - 1` до `0` и просеиваем каждый узел вниз.",
            "Алгоритм Флойда перестраивает массив на месте за строго линейное время `O(n)`.",
          ],
          en: [
            "Indices `n // 2` through `n - 1` are leaves with zero children — already valid 1-node heaps!",
            "Loop backward from `i = n // 2 - 1` down to `0`, running `sift_down` to merge valid child heaps.",
            "Completes in-place (`O(1)` extra space) in strictly `O(n)` total work.",
          ],
        },
        code: `def sift_down(arr, i, n):
    while 2 * i + 1 < n:
        best = 2 * i + 1
        right = 2 * i + 2
        if right < n and arr[right] < arr[best]:
            best = right
        if arr[i] <= arr[best]:
            break
        arr[i], arr[best] = arr[best], arr[i]
        i = best

def build_min_heap(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(arr, i, n)
    return arr

print(build_min_heap([35, 12, 48, 7, 25, 18, 9]))`,
      },
    ],
    bottomUpHeading: {
      uz: "Nega pastdan yuqoriga `build_heap` O(n log n) emas, O(n)?",
      ru: "Почему построение кучи снизу вверх работает за O(n), а не O(n log n)?",
      en: "Why Is Bottom-Up `build_heap` O(n), Not O(n log n)?",
    },
    bottomUpBody: {
      uz: "Ko'pchilik `n` ta tugun va har birida `log n` ish bo'lgani uchun `O(n log n)` deb o'ylaydi. Lekin daraxtning keng qismi pastda joylashgan! `sift_down` bilan ko'pchilik tugunlar faqat `0`, `1` yoki `2` qavat tushadi — ildizdagi eng uzun `log n` yo'l esa faqat `1` ta tugun uchundir.",
      ru: "Интуитивно кажется, что `n` раз по `log n` даст `O(n log n)`. Но в бинарном дереве почти все узлы находятся внизу! При `sift_down` большинство узлов делают `0`, `1` или `2` шага, а путь длиной `log n` проходит только один корень.",
      en: "It looks like `n` nodes times `O(log n)` work should equal `O(n log n)`, yet binary trees hold almost all nodes near the bottom! With `sift_down`, distance shrinks toward the leaves: half the nodes do zero work, while only 1 root can fall full height `h`.",
    },
    bottomUpBreakdown: {
      uz: [
        "`n / 2` ta barg (balandlik `0`): `0` ta almashtirish — shunchaki tashlab ketiladi.",
        "`n / 4` ta tugun (balandlik `1`): har biri ko'pi bilan `1` marta tushadi.",
        "`n / 8` ta tugun (balandlik `2`): har biri ko'pi bilan `2` marta tushadi.",
        "Jami ish <= `n * (0/2 + 1/4 + 2/8 + 3/16 + ...)` = `n * 2` = qat'iy `O(n)`!",
      ],
      ru: [
        "`n / 2` листьев (высота `0`): `0` операций просеивания — вообще пропускаются.",
        "`n / 4` узлов (высота `1`): максимум `1` шаг вниз каждый.",
        "`n / 8` узлов (высота `2`): максимум `2` шага вниз каждый.",
        "Сумма ряда <= `n * (0/2 + 1/4 + 2/8 + 3/16 + ...)` = `2n`, то есть строго `O(n)`!",
      ],
      en: [
        "`n / 2` leaves (height `0`): `0` swaps — skipped entirely.",
        "`n / 4` nodes (height `1`): at most `1` swap downward each.",
        "`n / 8` nodes (height `2`): at most `2` swaps downward each.",
        "Geometric series sum <= `n * (1/4 + 2/8 + 3/16 + ...)` = `n * 2` -> strictly `O(n)` total swaps!",
      ],
    },
  },

  priorityQueues: {
    heading: {
      uz: "C. Ustuvor navbatlar (`Priority Queue`)",
      ru: "C. Очереди с приоритетом (`Priority Queue`)",
      en: "C. Priority Queues in Practice",
    },
    subtitle: {
      uz: "Oddiy FIFO navbat birinchi kelganni birinchi chiqaradi (`First-In, First-Out`); Ustuvor navbat esa eng muhim ustuvorlikka ega elementni (`Best-Priority-First`) birinchi xizmat qiladi.",
      ru: "Обычная очередь работает по принципу FIFO (первый пришёл — первый вышел), а очередь с приоритетом всегда извлекает элемент с наивысшим приоритетом независимо от времени добавления.",
      en: "A regular Queue serves items strictly by arrival time (FIFO); a Priority Queue always dequeues the highest-priority item regardless of arrival order — backed by a Binary Heap for O(log n) updates.",
    },
    pqVsQueueNote: {
      uz: "Python standart kutubxonasidagi `heapq` moduli oddiy Python ro'yxati (`list`) ustida ishlaydi va Min-Heap qoidasini qo'llaydi (kichik son = yuqori shoshilinchlik, masalan `priority = 1` -> `priority = 5` dan oldin chiqadi).",
      ru: "Модуль `heapq` в стандартной библиотеке Python работает прямо поверх обычного `list` как min-heap: меньшее число означает более высокий приоритет (например, задача с приоритетом `1` выйдет раньше `5`).",
      en: "Python's built-in `heapq` operates directly on a `list` as a min-heap (smaller priority number = higher urgency, so `(1, task)` pops before `(5, task)`).",
    },
    methods: [
      {
        method: "enqueue(pq, item)",
        heapOp: { uz: "`heapq.heappush(pq, item)`", ru: "`heapq.heappush(pq, item)`", en: "`heapq.heappush(pq, item)`" },
        behavior: {
          uz: "Yangi vazifani qo'shib, `sift-up` orqali `O(log n)` da joylashtiradi.",
          ru: "Добавляет задачу и просеивает вверх за `O(log n)`.",
          en: "Inserts item at tail and restores invariant via `sift-up` (`O(log n)`).",
        },
      },
      {
        method: "peek(pq)",
        heapOp: { uz: "`pq[0]`", ru: "`pq[0]`", en: "`pq[0]`" },
        behavior: {
          uz: "Keyingi bajariladigan eng ustuvor elementni o'chirmasdan `O(1)` da ko'radi.",
          ru: "Показывает следующий наиболее приоритетный элемент за `O(1)` без удаления.",
          en: "Inspects the highest-priority pending item in `O(1)` without mutating the queue.",
        },
      },
      {
        method: "dequeue(pq)",
        heapOp: { uz: "`heapq.heappop(pq)`", ru: "`heapq.heappop(pq)`", en: "`heapq.heappop(pq)`" },
        behavior: {
          uz: "Eng ustuvor elementni chiqaradi va `sift-down` bilan keyingi yetakchini `O(log n)` da tepaga olib chiqadi.",
          ru: "Извлекает вершину и через `sift-down` поднимает следующего лидера за `O(log n)`.",
          en: "Removes the highest-priority root and promotes the next winner via `sift-down` (`O(log n)`).",
        },
      },
    ],
    tieBreakNote: {
      uz: "Muhim amaliy maslahat: agar ustuvorliklar teng kelib qolsa, `heapq` tuple ning keyingi elementini solishtiradi (`dict` yoki `Node` obyektini taqqoslash `TypeError` beradi!). Shuning uchun doim `(priority, seq_id, payload)` uchligidan foydalaning.",
      ru: "Практический совет: при равных приоритетах `heapq` сравнивает второй элемент кортежа (сравнение словарей или объектов вызовет `TypeError`). Всегда используйте тройку `(priority, seq_id, task)` с монотонным счётчиком.",
      en: "Production tip: if two items share the same priority, Python's `heapq` compares the next tuple element — comparing `dict` or custom objects raises `TypeError`! Add a tie-breaker counter: `(priority, seq_id, task)`.",
    },
    applicationsHeading: {
      uz: "Amaliy qo'llanilish sohalari",
      ru: "Реальные области применения",
      en: "Real-World Priority Queue Applications",
    },
    applications: [
      {
        title: { uz: "CPU va OS vazifa rejalashtirish", ru: "Планировщик CPU и ОС", en: "CPU & OS Task Scheduling" },
        description: {
          uz: "Operatsion tizimlar qisqa yoki kritik tizim jarayonlariga yuqori ustuvorlik berib, navbatdan darhol ajratib oladi.",
          ru: "Планировщики выделяют процессорное время срочным системным или интерактивным процессам по приоритету.",
          en: "Kernels dispatch critical interrupts and shortest-remaining jobs first using priority queues.",
        },
      },
      {
        title: { uz: "Voqealar va xabarlar navbati", ru: "Планирование событий и задач", en: "Event Timers & Job Queues" },
        description: {
          uz: "Keyingi ishga tushadigan vaqt (`timestamp`) eng kichik bo'lgan taymer doimo `pq[0]` da kutib turadi.",
          ru: "Таймер с ближайшим временем срабатывания (`timestamp`) всегда находится в вершине min-heap.",
          en: "Delayed workers keep the earliest scheduled `run_at` timestamp ready at `pq[0]`.",
        },
      },
      {
        title: { uz: "Top-K va Oqim statistikasi", ru: "Top-K и потоковые данные", en: "Top-K Selection & Dijkstra" },
        description: {
          uz: "O'lchami `k` bo'lgan min-heap millionlab sonlardan eng katta `k` tasini atigi `O(n log k)` va `O(k)` xotirada topadi.",
          ru: "Min-heap размера `k` находит `k` наибольших элементов потока за `O(n log k)` и `O(k)` памяти.",
          en: "A size-`k` min-heap finds the top `k` largest scores in `O(n log k)` time using only `O(k)` memory; Dijkstra uses heaps for shortest paths.",
        },
      },
    ],
    runnableExamples: [
      {
        id: "pq-scheduler",
        title: {
          uz: "Python `heapq` yordamida ustuvor vazifa rejalashtiruvchi",
          ru: "Планировщик задач на Python `heapq`",
          en: "Task Scheduler With Python `heapq` (Priority + Sequence Tie-Breaker)",
        },
        caption: {
          uz: "Kichik son = yuqori ustuvorlik. Teng ustuvorlikda `seq` tartibi saqlanadi.",
          ru: "Меньше число = выше приоритет. Счётчик `seq` сохраняет порядок при равном приоритете.",
          en: "Lower number means higher priority; `(priority, seq, task)` breaks ties deterministically.",
        },
        code: `import heapq

pq = []
tasks = [
    (3, 1, "send-newsletter"),
    (1, 2, "payment-webhook"),
    (2, 3, "resize-avatar"),
    (1, 4, "auth-otp"),
]

for item in tasks:
    heapq.heappush(pq, item)

print("Next up (peek):", pq[0][2])
order = []
while pq:
    priority, seq, name = heapq.heappop(pq)
    order.append(f"{name}(p={priority})")
print("Execution order:", order)`,
      },
      {
        id: "top-k-heap",
        title: {
          uz: "Size-k Min-Heap orqali Top-3 eng katta sonni topish",
          ru: "Поиск Top-3 наибольших элементов через min-heap размера k",
          en: "Top-K Largest Elements Using a Size-K Min-Heap",
        },
        caption: {
          uz: "Heap hajmi `k` dan oshsa, eng kichik nomzod `heappop` bilan chiqariladi.",
          ru: "Когда размер кучи превышает `k`, наименьший кандидат удаляется через `heappop`.",
          en: "Whenever the min-heap exceeds size `k`, pop the weakest candidate — leaving the top `k` strongest.",
        },
        code: `import heapq

def top_k_largest(nums, k):
    min_heap = []
    for x in nums:
        heapq.heappush(min_heap, x)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
    return sorted(min_heap, reverse=True)

scores = [14, 92, 37, 85, 51, 99, 64]
print("Top 3:", top_k_largest(scores, 3))`,
      },
    ],
  },

  complexity: {
    heading: {
      uz: "D. Vaqt va xotira murakkabligi",
      ru: "D. Временная и пространственная сложность",
      en: "D. Time & Space Complexity",
    },
    subtitle: {
      uz: "Tugallangan daraxt xossasi tufayli balandlik har doim `floor(log2 n)` ga teng — shu bois `insert` va `extract` hatto eng yomon holatda ham `O(log n)` da qoladi.",
      ru: "Свойство завершённого дерева гарантирует высоту `floor(log2 n)` даже в худшем случае, поэтому вставка и извлечение никогда не деградируют до `O(n)`.",
      en: "Because completeness locks tree height at `floor(log2 n)`, heap operations guarantee logarithmic bounds even in the worst case.",
    },
    heightInsightTitle: {
      uz: "Nega `Search` O(n) qoladi?",
      ru: "Почему произвольный поиск в куче занимает O(n)?",
      en: "Why Arbitrary Search Is Still O(n)",
    },
    heightInsightBody: {
      uz: "Heap faqat eng kichik (yoki eng katta) elementni `O(1)` da biladi. Masalan, `[7, 12, 9, 35, 25, 18, 48]` min-heap ida `25` ni qidirayotganingizda `12 < 25` ham, `9 < 25` ham to'g'ri — ya'ni maqsad chap qism daraxtda ham, o'ng qism daraxtda ham bo'lishi mumkin. Shuning uchun barcha `n` ta elementni tekshirishga to'g'ri keladi.",
      ru: "Куча гарантирует порядок только вдоль пути от родителя к ребёнку, но не между левой и правой ветками. Если мы ищем `25` в `[7, 12, 9, ...]`, оба узла `12` и `9` меньше `25`, поэтому ключ может скрываться в любом поддереве — приходится проверять массив целиком за `O(n)`.",
      en: "A heap guarantees `parent <= child`, never `left < right`. Searching `[7, 12, 9, 35, 25, 18, 48]` for `25` sees both `12 < 25` and `9 < 25` — the target could sit under either branch, forcing an `O(n)` scan.",
    },
    rows: [
      {
        operation: { uz: "Peek (min/max o'qish)", ru: "Peek (просмотр вершины)", en: "Peek Min / Max" },
        time: "O(1)",
        space: "O(1)",
        why: {
          uz: "To'g'ridan-to'g'ri `heap[0]` indeksiga murojaat.",
          ru: "Прямое обращение к индексу `heap[0]`.",
          en: "Direct constant-time read at array index `0`.",
        },
      },
      {
        operation: { uz: "Insert (`heappush` + `sift_up`)", ru: "Вставка (`heappush` + `sift_up`)", en: "Insert (`sift_up`)" },
        time: "O(log n)",
        space: "O(1)",
        why: {
          uz: "Yangi barg ko'pi bilan daraxt balandligi `floor(log2 n)` qavat ko'tariladi.",
          ru: "Новый лист поднимается максимум на высоту дерева `floor(log2 n)`.",
          en: "New leaf rises along at most `floor(log2 n)` parent links.",
        },
      },
      {
        operation: { uz: "Extract (`heappop` + `sift_down`)", ru: "Извлечение (`heappop` + `sift_down`)", en: "Extract Root (`sift_down`)" },
        time: "O(log n)",
        space: "O(1)",
        why: {
          uz: "Oxirgi element `heap[0]` dan ko'pi bilan `floor(log2 n)` qavat pastga tushadi.",
          ru: "Последний элемент опускается от корня не глубже `floor(log2 n)` уровней.",
          en: "Promoted tail sinks through at most `floor(log2 n)` levels.",
        },
      },
      {
        operation: { uz: "Build Heap (pastdan yuqoriga)", ru: "Построение кучи (снизу вверх)", en: "Build Heap (Bottom-Up)" },
        time: "O(n)",
        space: "O(1)",
        why: {
          uz: "Ko'pchilik tugunlar barglar yaqinida bo'lib, `0` yoki `1` qadam siljiydi (joyida quriladi).",
          ru: "Большинство узлов близко к листьям и почти не сдвигаются (перестройка на месте).",
          en: "Most nodes sit near the leaves with near-zero downward travel; runs in place.",
        },
      },
      {
        operation: { uz: "Ixtiyoriy elementni qidirish", ru: "Поиск произвольного элемента", en: "Search Arbitrary Element" },
        time: "O(n)",
        space: "O(1)",
        why: {
          uz: "Qardoshlar orasida tartib yo'qligi uchun chiziqli skanerlash kerak.",
          ru: "Отсутствие порядка между поддеревьями требует линейного просмотра.",
          en: "No ordering invariant between siblings requires checking elements linearly.",
        },
      },
    ],
  },

  hints: [
    {
      uz: "Heap daraxtini obyekt havolalari bilan emas, oddiy `list` indekslari `(i - 1) // 2`, `2*i + 1` va `2*i + 2` orqali tasavvur qiling.",
      ru: "Представляйте кучу как обычный массив с формулами `(i - 1) // 2`, `2*i + 1` и `2*i + 2`, а не как узлы со ссылками.",
      en: "Think of a binary heap as an array navigated via `(i - 1) // 2`, `2*i + 1`, and `2*i + 2` rather than linked objects.",
    },
    {
      uz: "Tugallangan daraxt shaklini saqlash uchun qo'shish ham, o'chirishdan oldingi almashtirish ham har doim massivning eng oxirgi elementidan (`-1` indeks) foydalanadi.",
      ru: "Чтобы сохранить форму завершённого дерева, и вставка, и удаление всегда работают через последний элемент массива.",
      en: "To keep the tree complete without holes, both insertion and deletion operate through the array's last element.",
    },
      {
        uz: "Top-K eng katta elementlarni topishda size-`k` Min-Heap ishlating: shunda eng zaif `k`-o'rin doim `heap[0]` da turadi va `O(1)` da chiqarib tashlanadi!",
        ru: "Для поиска Top-K наибольших элементов используйте Min-Heap размера `k`: тогда самый слабый из лучших `k` всегда виден на вершине `heap[0]`!",
        en: "For Top-K largest items, keep a size-`k` Min-Heap: the smallest member of your top-`k` set sits at `heap[0]` ready to be evicted in `O(1)`!",
      },
  ],

  exercises: [
    {
      id: "ex-is-min-heap",
      title: {
        uz: "1-mashq: Massiv to'g'ri Min-Heap ekanini tekshirish",
        ru: "Упражнение 1: Проверка свойства Min-Heap у массива",
        en: "Exercise 1: Validating a Min-Heap Array",
      },
      code: `def is_min_heap(arr):
    n = len(arr)
    for i in range(n // 2):
        left = 2 * i + 1
        right = 2 * i + 2
        if left < n and arr[i] > arr[left]:
            return False
        if right < n and arr[i] > arr[right]:
            return False
    return True`,
      reasoningSteps: {
        uz: [
          "1-qadam: `range(n // 2)` faqat farzandi bor ichki tugunlarni aylanadi (barglar `n // 2 .. n - 1` avtomatik to'g'ri).",
          "2-qadam: Har bir ichki tugunda ko'pi bilan 2 ta solishtirish (`left` va `right`) bajariladi -> iteratsiya `O(1)`.",
          "3-qadam: Jami `n // 2` ta tugun va faqat oddiy indeks o'zgaruvchilari -> Vaqt `O(n)`, Xotira `O(1)`.",
        ],
        ru: [
          "Шаг 1: `range(n // 2)` проверяет только внутренних родителей (у листьев потомков нет).",
          "Шаг 2: Внутри цикла выполняются только `O(1)` индексные сравнения с `left` и `right`.",
          "Шаг 3: Итого ровно один проход по родителям без доп. структур -> Время `O(n)`, Память `O(1)`.",
        ],
        en: [
          "Step 1: `range(n // 2)` inspects only internal parent nodes (leaves after `n // 2` have no children).",
          "Step 2: Each iteration checks at most two child indices in `O(1)`.",
          "Step 3: Total work is linear across parents with constant variables -> Time `O(n)`, Space `O(1)`.",
        ],
      },
      options: [
        {
          uz: "Vaqt O(log n), Xotira O(1)",
          ru: "Время O(log n), Память O(1)",
          en: "Time O(log n), Space O(1)",
        },
        {
          uz: "Vaqt O(n), Xotira O(1)",
          ru: "Время O(n), Память O(1)",
          en: "Time O(n), Space O(1)",
        },
        {
          uz: "Vaqt O(n log n), Xotira O(n)",
          ru: "Время O(n log n), Память O(n)",
          en: "Time O(n log n), Space O(n)",
        },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Har bir ota-bola qirrasi ko'pi bilan bir marta tekshiriladi (`O(n)`), va qo'shimcha massiv ochilmaydi (`O(1)`).",
        ru: "Каждое ребро «родитель-потомок» проверяется один раз за `O(n)` времени при константной памяти `O(1)`.",
        en: "Every parent-child relationship is checked once in `O(n)` time using only `O(1)` index variables.",
      },
    },
    {
      id: "ex-top-k",
      title: {
        uz: "2-mashq: Oqimdan Top-K eng katta elementlar",
        ru: "Упражнение 2: Поиск Top-K наибольших элементов",
        en: "Exercise 2: Streaming Top-K Largest Complexity",
      },
      code: `def top_k(nums, k):
    pq = []
    for x in nums:
        heapq.heappush(pq, x)
        if len(pq) > k:
            heapq.heappop(pq)
    return pq`,
      reasoningSteps: {
        uz: [
          "1-qadam: `pq` ichida hech qachon `k + 1` tadan ko'p element to'planmaydi -> heap balandligi `O(log k)`.",
          "2-qadam: `nums` dagi barcha `n` ta son uchun `heappush` va kerak bo'lsa `heappop` (`O(log k)`) bajariladi.",
          "3-qadam: Demak, umumiy vaqt `O(n log k)`, heap xotirasi esa `O(k)` (to'liq saralash `O(n log n)` dan tezroq!).",
        ],
        ru: [
          "Шаг 1: Размер кучи `pq` ограничен `k + 1`, значит высота кучи равна `O(log k)`.",
          "Шаг 2: Для каждого из `n` чисел выполняются `heappush` и при необходимости `heappop` за `O(log k)`.",
          "Шаг 3: Общая сложность равна `O(n log k)` по времени и `O(k)` по памяти (выгоднее полной сортировки `O(n log n)` при `k << n`).",
        ],
        en: [
          "Step 1: `pq` never holds more than `k + 1` elements, keeping heap height bounded by `O(log k)`.",
          "Step 2: For each of the `n` input numbers, `heappush` and optional `heappop` cost `O(log k)`.",
          "Step 3: Total complexity is `O(n log k)` time and `O(k)` space — far better than sorting all `n` items when `k << n`.",
        ],
      },
      options: [
        {
          uz: "Vaqt O(n log k), Xotira O(k)",
          ru: "Время O(n log k), Память O(k)",
          en: "Time O(n log k), Space O(k)",
        },
        {
          uz: "Vaqt O(n log n), Xotira O(n)",
          ru: "Время O(n log n), Память O(n)",
          en: "Time O(n log n), Space O(n)",
        },
        {
          uz: "Vaqt O(n * k), Xotira O(1)",
          ru: "Время O(n * k), Память O(1)",
          en: "Time O(n * k), Space O(1)",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Heap hajmini `k` da ushlab turish har qadamni `O(log k)` va xotirani atigi `O(k)` qiladi.",
        ru: "Ограничение размера кучи величиной `k` делает каждую операцию `O(log k)` при памяти `O(k)`.",
        en: "Capping the min-heap at size `k` reduces each update to `O(log k)` and memory strictly to `O(k)`.",
      },
    },
    {
      id: "ex-bottom-up-heap",
      title: {
        uz: "3-mashq: Pastdan yuqoriga `build_min_heap` tahlili",
        ru: "Упражнение 3: Сложность `build_min_heap` снизу вверх",
        en: "Exercise 3: Bottom-Up Heapify Complexity",
      },
      code: `def build_min_heap(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        sift_down(arr, i, n)
    return arr`,
      reasoningSteps: {
        uz: [
          "1-qadam: `arr` massivini o'z ichida (in-place) o'zgartiramiz va iterativ `sift_down` ishlatamiz -> qo'shimcha xotira `O(1)`.",
          "2-qadam: Tugunlarning yarmi barg (`0` ish), chorak qismi ko'pi bilan `1` qavat tushadi va hokazo.",
          "3-qadam: Geometriya qatori `n * sum(k / 2^(k+1)) <= 2n` ga yaqinlashadi -> umumiy vaqt `O(n)`!",
        ],
        ru: [
          "Шаг 1: Массив перестраивается на месте (in-place), итеративный `sift_down` тратит `O(1)` доп. памяти.",
          "Шаг 2: Половина узлов — листья (`0` шагов), четверть опускается не более чем на `1` уровень.",
          "Шаг 3: Сумма работы по всем уровням ограничена `2n` -> итоговое время строго `O(n)`!",
        ],
        en: [
          "Step 1: Iterative `sift_down` rearranges `arr` in place with `O(1)` auxiliary space.",
          "Step 2: Leaves (`n/2`) do zero work, height-1 parents (`n/4`) do at most 1 swap, height-2 (`n/8`) at most 2.",
          "Step 3: Summing `(k / 2^(k+1))` converges to `<= 2`, bounding total swaps at `O(n)`.",
        ],
      },
      options: [
        {
          uz: "Vaqt O(n log n), Xotira O(n)",
          ru: "Время O(n log n), Память O(n)",
          en: "Time O(n log n), Space O(n)",
        },
        {
          uz: "Vaqt O(n), Xotira O(1)",
          ru: "Время O(n), Память O(1)",
          en: "Time O(n), Space O(1)",
        },
        {
          uz: "Vaqt O(log n), Xotira O(1)",
          ru: "Время O(log n), Память O(1)",
          en: "Time O(log n), Space O(1)",
        },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Floydning pastdan yuqoriga algoritmi massivni joyida (`O(1)` xotira) chiziqli `O(n)` vaqtda heap ga aylantiradi.",
        ru: "Алгоритм Флойда преобразует массив в кучу на месте (`O(1)` памяти) за линейное время `O(n)`.",
        en: "Floyd's bottom-up algorithm converts any unsorted array into a valid heap in-place (`O(1)` space) in `O(n)` time.",
      },
    },
  ],

  quiz: [
    {
      id: "hq1",
      prompt: {
        uz: "0-indekslanuvchi massivda `i = 5` indeksli tugunning ota-ona va chap farzand indekslari qaysi?",
        ru: "В 0-индексированном массиве кучи чему равны индексы родителя и левого потомка для узла `i = 5`?",
        en: "In a 0-indexed array heap, what are the `parent` and `left child` indices of index `i = 5`?",
      },
      options: [
        { uz: "`parent = 2`, `left = 11`", ru: "`parent = 2`, `left = 11`", en: "`parent = 2`, `left = 11`" },
        { uz: "`parent = 2`, `left = 10`", ru: "`parent = 2`, `left = 10`", en: "`parent = 2`, `left = 10`" },
        { uz: "`parent = 3`, `left = 11`", ru: "`parent = 3`, `left = 11`", en: "`parent = 3`, `left = 11`" },
        { uz: "`parent = 1`, `left = 12`", ru: "`parent = 1`, `left = 12`", en: "`parent = 1`, `left = 12`" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`parent = (5 - 1) // 2 = 2` va `left = 2 * 5 + 1 = 11` (`right = 2 * 5 + 2 = 12`).",
        ru: "`parent = (5 - 1) // 2 = 2` и `left = 2 * 5 + 1 = 11` (правый потомок: `12`).",
        en: "`parent = (5 - 1) // 2 = 2` and `left = 2 * 5 + 1 = 11` (`right` is `2 * 5 + 2 = 12`).",
      },
    },
    {
      id: "hq2",
      prompt: {
        uz: "Nima uchun Python `heapq` (Min-Heap) ichida `25` sonini qidirish `O(n)` vaqt oladi?",
        ru: "Почему поиск произвольного числа `25` внутри Min-Heap занимает `O(n)` времени?",
        en: "Why does searching for an arbitrary value `25` inside a Min-Heap take `O(n)` time?",
      },
      options: [
        {
          uz: "Heap da chap va o'ng farzandlar orasida `<` / `>` tartibi yo'q — `25` ikkala tomonda ham bo'lishi mumkin",
          ru: "Между левым и правым поддеревьями кучи нет порядка `лево < право` — `25` может быть в любой ветке",
          en: "Heap order compares parents with children only — left and right branches have no relative ordering rule",
        },
        {
          uz: "Heap massivda emas, bog'langan ro'yxatda saqlanadi",
          ru: "Потому что куча хранится в связном списке, а не в массиве",
          en: "Because heaps are stored as linked lists without random access",
        },
        {
          uz: "Chunki har bir qidirish `sift_down` chaqiradi",
          ru: "Потому что любой поиск вызывает `sift_down`",
          en: "Because searching requires calling `sift_down` at each step",
        },
        {
          uz: "Aslida `O(log n)` da topadi",
          ru: "На самом деле поиск работает за `O(log n)`",
          en: "Actually it runs in `O(log n)`",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Min-heap faqat `ota <= farzand` ni kafolatlaydi. Agar ildiz `7`, chap `12`, o'ng `9` bo'lsa, `25` ikkala bo'limda ham yashiringan bo'lishi mumkin.",
        ru: "В min-heap левый потомок может быть больше правого или наоборот — в отличие от BST, нельзя отбросить половину дерева одним сравнением.",
        en: "Min-heaps guarantee `parent <= child`, never `left < right`. You cannot prune half the tree at a branch as a BST does.",
      },
    },
    {
      id: "hq3",
      prompt: {
        uz: "Min-Heap dan eng kichik ildiz `heap[0]` ni olish (`extract_min`) da birinchi qadamda uning o'rniga qaysi element qo'yiladi?",
        ru: "При извлечении минимума (`extract_min`) из кучи какой элемент сразу переносится в корень `heap[0]` перед `sift_down`?",
        en: "During `extract_min` on a heap, which element is moved into `heap[0]` immediately before calling `sift_down`?",
      },
      options: [
        { uz: "`heap[1]` (chap farzand)", ru: "`heap[1]` (левый потомок)", en: "`heap[1]` (left child)" },
        { uz: "Massivning eng oxirgi elementi `heap[-1]` (`pop()` qilinadigan barg)", ru: "Последний элемент массива `heap[-1]` (последний лист)", en: "The last element `heap[-1]` (rightmost bottom leaf)" },
        { uz: "`heap[1]` va `heap[2]` dan kattasi", ru: "Максимум из `heap[1]` и `heap[2]`", en: "The larger of `heap[1]` and `heap[2]`" },
        { uz: "`None` qo'yiladi va massiv suriladi", ru: "`None` с последующим сдвигом массива", en: "`None`, shifting the array left" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Eng oxirgi bargni ildizga ko'chirish tugallangan daraxt shaklida bo'shliq qoldirmaydi va massiv oxiridan `pop()` `O(1)` da bajariladi.",
        ru: "Перенос последнего листа сохраняет целостность структуры без дыр в дереве и позволяет удалить хвост за `O(1)`.",
        en: "Promoting the last leaf preserves the complete-tree shape with zero array gaps while allowing `O(1)` tail removal.",
      },
    },
    {
      id: "hq4",
      prompt: {
        uz: "`n` ta elementli tartibsiz massivni Floydning pastdan yuqoriga (`build_heap`) usuli bilan Min-Heap ga aylantirish qancha vaqt oladi?",
        ru: "Какова асимптотика построения кучи снизу вверх (алгоритм Флойда) из неотсортированного массива длины `n`?",
        en: "What is the time complexity of Floyd's bottom-up `build_heap` on an unsorted array of `n` elements?",
      },
      options: [
        { uz: "`O(1)`", ru: "`O(1)`", en: "`O(1)`" },
        { uz: "`O(log n)`", ru: "`O(log n)`", en: "`O(log n)`" },
        { uz: "`O(n)`", ru: "`O(n)`", en: "`O(n)`" },
        { uz: "`O(n log n)`", ru: "`O(n log n)`", en: "`O(n log n)`" },
      ],
      correctIndex: 2,
      explanation: {
        uz: "Yarmi barg (`0` ish), chorak qismi ko'pi bilan `1` almashuv bajaradi — jami geometrik yig'indi `O(n)` bilan chegaralanadi.",
        ru: "Поскольку большинство узлов расположены на нижних уровнях и опускаются всего на 0–1 шаг, суммарная работа ограничена `O(n)`.",
        en: "Leaves do zero work and nearly all nodes are near the bottom with tiny sink depths, bounding total swaps at `O(n)`.",
      },
    },
    {
      id: "hq5",
      prompt: {
        uz: "Python `heapq` dan foydalanib Max-Heap (eng katta son birinchi chiqishi) ni qanday eng oson amalga oshirish mumkin?",
        ru: "Как проще всего эмулировать Max-Heap (извлечение максимума первым) с помощью стандартного `heapq` в Python?",
        en: "What is the cleanest way to emulate a Max-Heap using Python's min-oriented `heapq` module?",
      },
      options: [
        { uz: "Qiymatlarni manfiy `-x` qilib `heappush` qilish va `heappop` dan keyin `-val` qilib qayta tiklash", ru: "Класть в `heapq` числа со знаком `-x`, а при извлечении снова менять знак (`-val`)", en: "Push negated values `-x` into `heapq` and negate back (`-val`) after popping" },
        { uz: "`heapq.maxpush()` funksiyasini chaqirish", ru: "Использовать функцию `heapq.maxpush()`", en: "Call `heapq.maxpush()` directly" },
        { uz: "`heapq.heappop()` ni har safar massiv oxiridan o'qish", ru: "Всегда читать последний индекс `heap[-1]` после `heapify`", en: "Simply pop `heap[-1]` after `heapify`" },
        { uz: "Faqat `reversed()` ishlatish", ru: "Развернуть список через `reversed()` после `heapify`", en: "Reverse the heap array after `heapify`" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Eng katta `x` uchun `-x` eng kichik bo'ladi (masalan `99 -> -99 < -14`), shu sabab min-heap `heappop` birinchi navbatda eng kattasini qaytaradi!",
        ru: "Для наибольшего `x` значение `-x` будет наименьшим (`-99 < -14`), поэтому стандартный min-heap первым извлечёт именно максимум!",
        en: "Negating flips order (`99 > 14` becomes `-99 < -14`), so standard `heapq.heappop` pops the negated maximum first!",
      },
    },
  ],
};
