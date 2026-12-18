import type { LocalizedText } from "../practice/types";

export interface QueueVariantCard {
  id: "simple" | "circular" | "deque" | "priority";
  title: LocalizedText;
  rule: LocalizedText;
  whenToUse: LocalizedText;
  badge: string;
}

export interface QueueComplexityRow {
  operation: LocalizedText;
  dequeOrCircular: string;
  pythonList: string;
  why: LocalizedText;
}

export interface QueueCodeExample {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface QueueExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface QueueQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface QueuesLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    fifoSummary: LocalizedText;
    coreOps: Array<{
      name: LocalizedText;
      behavior: LocalizedText;
      complexity: string;
    }>;
    realWorldExamples: { uz: string[]; ru: string[]; en: string[] };
    listTrapTitle: LocalizedText;
    listTrapBody: LocalizedText;
    implComparison: {
      listCode: QueueCodeExample;
      dequeCode: QueueCodeExample;
    };
  };
  variants: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    cards: QueueVariantCard[];
    circularTitle: LocalizedText;
    circularBody: LocalizedText;
    circularCode: QueueCodeExample;
    priorityComparisonNote: LocalizedText;
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    rows: QueueComplexityRow[];
  };
  applications: {
    heading: LocalizedText;
    items: Array<{ title: LocalizedText; whyQueue: LocalizedText }>;
    mistakesHeading: LocalizedText;
    mistakes: { uz: string[]; ru: string[]; en: string[] };
    runnableExamples: QueueCodeExample[];
  };
  hints: LocalizedText[];
  exercises: QueueExercise[];
  quiz: QueueQuizQuestion[];
}

export const QUEUES_LESSON: QueuesLessonContent = {
  slug: "queues-deques",
  estimatedMinutes: 45,
  title: {
    uz: "Navbatlar (Queues) va Deque asoslari",
    ru: "Очереди (Queues) и Дек (Deque): основы",
    en: "Queues & Deques Foundations",
  },
  subtitle: {
    uz: "FIFO printsipi, old (front) va orqa (rear) ko'rsatkichlar, aylana navbat (circular queue), `collections.deque` va sliding window.",
    ru: "Принцип FIFO, указатели front/rear, кольцевая очередь (circular queue), `collections.deque` и скользящее окно.",
    en: "Master FIFO queues, circular ring buffers with wraparound, double-ended deques (`collections.deque`), and O(1) vs O(n) Python pitfalls.",
  },
  objectives: {
    uz: [
      "FIFO (`First-In, First-Out`) tartibini hamda `front` va `rear` uchlarini tushunish",
      "`enqueue`, `dequeue` va `peek` amallarini bajarish va nima uchun `list.pop(0)` sekin (`O(n)`) ekanini bilish",
      "Aylana navbat (`Circular Queue`) da `(idx + 1) % capacity` wraparound mexanizmini qo'llash",
      "Ikki uchli navbat (`Deque`) yordamida BFS va sirpanuvchi oyna (sliding window) masalalarini yechish",
    ],
    ru: [
      "Понимать принцип FIFO (`First-In, First-Out`) и роли указателей `front` и `rear`",
      "Выполнять `enqueue`, `dequeue`, `peek` и понимать, почему `list.pop(0)` работает за `O(n)`",
      "Применять кольцевую очередь (`Circular Queue`) с формулой `(idx + 1) % capacity` для переиспользования памяти",
      "Использовать двустороннюю очередь (`collections.deque`) в обходе BFS и задачах на скользящее окно",
    ],
    en: [
      "Understand the FIFO (`First-In, First-Out`) rule along with `front` and `rear` ends",
      "Compare `collections.deque` O(1) operations against slow O(n) `list.pop(0)` shifts",
      "Apply modulo arithmetic `(idx + 1) % capacity` in fixed-capacity Circular Queues",
      "Solve BFS and O(n) sliding-window problems cleanly using double-ended Deques",
    ],
  },
  whyItMatters: {
    uz: "Veb-server so'rovlari, kenglik bo'yicha qidiruv (BFS), xabar navbatlari va printer buferlari elementlarni kelish tartibida `O(1)` da qayta ishlashni talab qiladi — buning asosi navbat (`Queue`) va `deque` dir.",
    ru: "Обработка HTTP-запросов, поиск в ширину (BFS), брокеры сообщений и буферы задач требуют строгого порядка прибытия за `O(1)` — всё это держится на очередях и `deque`.",
    en: "Web request queues, graph/tree BFS traversal, async task brokers, and I/O buffers all depend on servicing elements strictly in arrival order at O(1) speed.",
  },
  fundamentals: {
    heading: {
      uz: "A. Navbat asoslari va FIFO printsipi",
      ru: "A. Основы очереди и принцип FIFO",
      en: "A. Queue Fundamentals & FIFO",
    },
    lead: {
      uz: "Navbat (Queue) — chiziqli ma'lumotlar tuzilmasi bo'lib, unda yangi elementlar orqa uchdan (`rear` / `back`) kiradi va eng eski elementlar old uchdan (`front`) chiqariladi: FIFO (`First-In, First-Out` — birinchi kirgan birinchi chiqadi).",
      ru: "Очередь (Queue) — линейная структура данных, где новые элементы добавляются в конец (`rear`), а извлекаются только с начала (`front`): FIFO (`First-In, First-Out` — первым пришёл, первым ушёл).",
      en: "A Queue is a linear FIFO (`First-In, First-Out`) collection: items join strictly at the `rear` (tail) and leave strictly from the `front` (head) — just like a ticket line.",
    },
    fifoSummary: {
      uz: "Stek (LIFO) oxirgi elementni birinchi qaytarsa, Navbat (FIFO) kelish tartibini halol saqlaydi: `10`, `20`, `30` tartibida kirsa, aynan `10`, `20`, `30` tartibida chiqadi.",
      ru: "В отличие от стека (LIFO), очередь сохраняет порядок поступления: элементы `10`, `20`, `30` выйдут строго в том же порядке `10`, `20`, `30`.",
      en: "Unlike a Stack (LIFO), a Queue strictly preserves arrival order: pushing `10`, `20`, `30` guarantees dequeuing `10`, then `20`, then `30`.",
    },
    coreOps: [
      {
        name: { uz: "Enqueue (Orqaga qo'shish)", ru: "Enqueue (В конец)", en: "Enqueue (Push Back)" },
        behavior: {
          uz: "Yangi elementni navbatning `rear` uchiga qo'shadi.",
          ru: "Добавляет новый элемент в хвост очереди (`rear`).",
          en: "Appends a new item at the `rear` end.",
        },
        complexity: "O(1)",
      },
      {
        name: { uz: "Dequeue (Oldindan olish)", ru: "Dequeue (Из начала)", en: "Dequeue (Pop Front)" },
        behavior: {
          uz: "Navbatning `front` uchidagi eng eski elementni olib tashlaydi va qaytaradi.",
          ru: "Удаляет и возвращает самый старый элемент с начала (`front`).",
          en: "Removes and returns the oldest item from the `front`.",
        },
        complexity: "O(1) with deque",
      },
      {
        name: { uz: "Peek / Front (Ko'zdan kechirish)", ru: "Peek / Front (Просмотр)", en: "Peek Front" },
        behavior: {
          uz: "`front` elementini navbatdan o'chirmasdan o'qiydi.",
          ru: "Читает значение в `front` без удаления элемента.",
          en: "Reads the `front` item without modifying the queue.",
        },
        complexity: "O(1)",
      },
    ],
    realWorldExamples: {
      uz: [
        "Printer navbati: hujjatlar yuborilgan tartibda chop etiladi.",
        "API va veb-server navbati: kiruvchi foydalanuvchi so'rovlarini navbat bilan bajarish.",
        "Call-markaz va qo'llab-quvvatlash chiptalari: birinchi murojaat birinchi javob oladi.",
        "Klaviatura va o'yin kiritish buferi: tugmalar bosilish ketma-ketligini yo'qotmaslik.",
      ],
      ru: [
        "Очередь печати: документы печатаются в порядке отправки.",
        "Очередь HTTP-запросов на сервере и балансировка нагрузки.",
        "Служба поддержки и электронная очередь: кто раньше встал, того раньше обслужили.",
        "Буфер ввода клавиатуры и событий ОС: сохранение точного порядка нажатий.",
      ],
      en: [
        "Printer spooler: print jobs execute in submission order.",
        "Web server request queue: incoming client requests served in turn.",
        "Customer support ticket queues and OS I/O event buffers.",
        "Keyboard keystroke buffer preserving exact typing sequence.",
      ],
    },
    listTrapTitle: {
      uz: "Diqqat: Nima uchun Python `list.pop(0)` samarasiz?",
      ru: "Внимание: почему `list.pop(0)` в Python неэффективен?",
      en: "Critical Pitfall: Why Removing From Index 0 of a Python `list` Is O(n)",
    },
    listTrapBody: {
      uz: "Python `list` xotirada ketma-ket massiv sifatida saqlanadi. `append(x)` oxirida bo'sh joyga `O(1)` da yozadi. Ammo `pop(0)` `0`-indeksni o'chirgach, qolgan BARCHA `n - 1` element bir katak chapga siljitilishi shart (`O(n)`)! `100 000` ta elementni `list.pop(0)` bilan bo'shatish `O(n²)` ya'ni milliardlab siljitishga olib keladi. `collections.deque` esa ichki blok-zanjir (doubly-linked blocks) tuzilmasidan foydalanib ikkala uchdan ham haqiqiy `O(1)` beradi!",
      ru: "Обычный `list` в Python — это непрерывный массив в памяти. `append(x)` работает за `O(1)`, но `pop(0)` удаляет элемент из начала и вынужден сдвинуть ВСЕ оставшиеся `n - 1` элементов влево за `O(n)`. Обработка `n` элементов через `pop(0)` вырождается в `O(n²)`. А `collections.deque` внутри устроен как двусвязный список блоков — поэтому и `append`, и `popleft` работают за честное `O(1)`!",
      en: "A Python `list` stores elements contiguously in memory. `append(x)` drops an item at the end in `O(1)`, but `pop(0)` leaves a hole at index `0` and must shift all remaining `n - 1` items left in `O(n)`! Draining `n` elements with `list.pop(0)` degrades into `O(n²)`. By contrast, `collections.deque` uses linked fixed blocks under the hood so both `append` and `popleft` run in `O(1)`!",
    },
    implComparison: {
      listCode: {
        id: "list-vs-deque-bad",
        title: {
          uz: "Sekin usul: Python `list` (`pop(0)` = O(n))",
          ru: "Медленно: обычный `list` (`pop(0)` = O(n))",
          en: "Inefficient: Python `list` (`pop(0)` = O(n))",
        },
        caption: {
          uz: "Har bir `pop(0)` qolgan barcha elementlarni chapga siljitadi.",
          ru: "Каждый вызов `pop(0)` сдвигает весь оставшийся список.",
          en: "Every `pop(0)` copies remaining elements one slot left.",
        },
        code: `q = []
q.append(10)  # O(1) amortized
q.append(20)
q.append(30)
first = q.pop(0)  # O(n)! Shifts [20, 30] left
print("Popped:", first, "Rest:", q)`,
      },
      dequeCode: {
        id: "list-vs-deque-good",
        title: {
          uz: "Tez va standart usul: `collections.deque` (O(1))",
          ru: "Быстро и стандартно: `collections.deque` (O(1))",
          en: "Fast Standard Queue: `collections.deque` (O(1))",
        },
        caption: {
          uz: "`popleft()` va `append()` ikkalasi ham doimiy `O(1)` vaqtda bajariladi.",
          ru: "И `append()`, и `popleft()` работают за константное время `O(1)`.",
          en: "Both `append()` and `popleft()` run in true constant `O(1)` time.",
        },
        code: `from collections import deque

q = deque()
q.append(10)      # enqueue at rear -> O(1)
q.append(20)
q.append(30)
print("Front peek:", q[0])
first = q.popleft()  # dequeue from front -> O(1)
print("Popped:", first, "Rest:", list(q))`,
      },
    },
  },

  variants: {
    heading: {
      uz: "B. Navbat turlari: Oddiy, Circular va Deque",
      ru: "B. Разновидности очередей: Simple, Circular и Deque",
      en: "B. Queue Variants & Comparisons",
    },
    subtitle: {
      uz: "Oddiy FIFO navbatdan tashqari, xotirani tejovchi aylana halqa (`Circular Queue`), ikki tomonlama `Deque` va ustuvor `Priority Queue` farqlarini bilish muhim.",
      ru: "Помимо обычной очереди, важно знать кольцевой буфер с фиксированной памятью (`Circular Queue`), двусторонний `Deque` и приоритетную очередь.",
      en: "Choose between unbounded FIFO queues, fixed-memory ring buffers (Circular Queues), double-ended Deques, and heap-backed Priority Queues.",
    },
    cards: [
      {
        id: "simple",
        badge: "FIFO",
        title: { uz: "Oddiy Navbat (Simple Queue)", ru: "Обычная очередь (Simple Queue)", en: "Simple FIFO Queue" },
        rule: {
          uz: "Qo'shish faqat `rear` da, olish faqat `front` da (`append` + `popleft`).",
          ru: "Добавление строго в `rear`, удаление строго из `front` (`append` + `popleft`).",
          en: "Insert strictly at `rear`, remove strictly from `front` (`append` + `popleft`).",
        },
        whenToUse: {
          uz: "BFS aylanishlar, ish navbatlari va kiruvchi so'rovlarni tartibli bajarish.",
          ru: "BFS-обходы, потоковая обработка событий и очереди запросов.",
          en: "BFS traversal, print jobs, and arrival-ordered task streams.",
        },
      },
      {
        id: "circular",
        badge: "% cap",
        title: { uz: "Aylana Navbat (Circular Queue)", ru: "Кольцевая очередь (Circular Queue)", en: "Circular Queue (Ring Buffer)" },
        rule: {
          uz: "O'zgarmas `capacity` massivda ko'rsatkichlar oxiriga yetganda `0` ga aylanib qaytadi (`(idx + 1) % capacity`).",
          ru: "Массив фиксированной длины `capacity`, где индексы «заворачиваются» в `0` по модулю `(idx + 1) % capacity`.",
          en: "Fixed-capacity array where indices wrap from `capacity - 1` back to `0` via `(idx + 1) % capacity`.",
        },
        whenToUse: {
          uz: "Audio/video oqim buferlari, tarmoq paketlari va xotira ajratish cheklangan tizimlar.",
          ru: "Аудио/видеобуферы, сетевые сокеты и встроенные системы без лишних аллокаций.",
          en: "Streaming audio/network buffers, bounded worker pools, and fixed-RAM systems.",
        },
      },
      {
        id: "deque",
        badge: "2 ends",
        title: { uz: "Deque (Double-Ended Queue)", ru: "Дек (Double-Ended Queue)", en: "Deque (Double-Ended Queue)" },
        rule: {
          uz: "Ikkala uchdan (`front` va `rear`) ham `O(1)` da qo'shish va o'chirish imkoniyati (`appendleft`, `append`, `popleft`, `pop`).",
          ru: "Добавление и удаление за `O(1)` с обоих концов (`appendleft`, `append`, `popleft`, `pop`).",
          en: "Supports `O(1)` push and pop at BOTH `front` (`appendleft`/`popleft`) and `back` (`append`/`pop`).",
        },
        whenToUse: {
          uz: "Sirpanuvchi oyna maksimumi (Monotonic Deque), palindrom tekshiruvi va undo/redo buferi.",
          ru: "Монотонный дек для скользящего окна, 0-1 BFS и история действий (undo/redo).",
          en: "Monotonic sliding window maximum, 0-1 BFS, work-stealing, and undo history.",
        },
      },
      {
        id: "priority",
        badge: "Heap",
        title: { uz: "Ustuvor Navbat (Priority Queue)", ru: "Очередь с приоритетом", en: "Priority Queue (Contrast With Heap)" },
        rule: {
          uz: "FIFO o'rniga har doim eng muhim/kichik kalitli element birinchi chiqadi (`heapq`, `O(log n)`).",
          ru: "Вместо FIFO всегда извлекает элемент с наивысшим приоритетом (`heapq`, `O(log n)`).",
          en: "Dequeues by priority key rather than arrival order (heap-backed in `O(log n)`).",
        },
        whenToUse: {
          uz: "Kelish vaqti emas, muhimlik darajasi hal qiluvchi bo'lsa (CPU scheduler, Dijkstra) Heap tanlang!",
          ru: "Выбирайте кучу (Heap), когда важен приоритет задачи, а не порядок прибытия!",
          en: "Pick a Heap when urgency/weight beats arrival time (schedulers, Dijkstra).",
        },
      },
    ],
    circularTitle: {
      uz: "Aylana navbatda Wraparound qanday ishlaydi?",
      ru: "Как работает перенос индекса (Wraparound) в Circular Queue?",
      en: "How Wraparound Prevents Wasted Memory in Circular Queues",
    },
    circularBody: {
      uz: "Oddiy massivda boshidan elementlar `dequeue` qilinsa, oldingi `[0], [1]` kataklar bo'shab qoladi. Aylana navbatda `size` va `capacity` saqlanadi: `rear = (front + size) % capacity` yoki `rear = (rear + 1) % capacity` qilinadi! Masalan `capacity = 5` va `rear = 4` bo'lsa, keyingi qo'shish `(4 + 1) % 5 = 0` katakka yozadi — bo'sh joy qayta ishlatiladi!",
      ru: "Если просто сдвигать указатель `front` в обычном массиве, освободившиеся слоты `[0], [1]` пропадают. В кольцевой очереди формула `(idx + 1) % capacity` заворачивает `rear` с конца массива (индекс `4`) обратно в `[0]`, пока `size < capacity`!",
      en: "Advancing `front` in a plain array leaves empty dead slots behind it. With modulo wraparound `(idx + 1) % capacity`, once `rear` reaches `capacity - 1` (`4`), the next enqueue wraps cleanly to slot `0` — reusing freed slots as long as `size < capacity`!",
    },
    circularCode: {
      id: "circular-queue-py",
      title: {
        uz: "O'zgarmas sig'imli `CircularQueue` sinfi (Python)",
        ru: "Класс `CircularQueue` с фиксированной ёмкостью",
        en: "Fixed-Capacity `CircularQueue` in Python",
      },
      caption: {
        uz: "`size` hisoblagichi bo'sh (`size == 0`) va to'la (`size == cap`) holatlarni aniq ajratadi.",
        ru: "Счётчик `size` однозначно разделяет пустую (`size == 0`) и полную (`size == cap`) очередь.",
        en: "Tracking `size` keeps empty (`size == 0`) and full (`size == cap`) states completely unambiguous.",
      },
      code: `class CircularQueue:
    def __init__(self, cap):
        self.slots = [None] * cap
        self.cap = cap
        self.front = 0
        self.size = 0

    def enqueue(self, val):
        if self.size == self.cap:
            return False  # Queue is full
        rear = (self.front + self.size) % self.cap
        self.slots[rear] = val
        self.size += 1
        return True

    def dequeue(self):
        if self.size == 0:
            return None   # Queue is empty
        val = self.slots[self.front]
        self.slots[self.front] = None
        self.front = (self.front + 1) % self.cap
        self.size -= 1
        return val

cq = CircularQueue(3)
cq.enqueue(10); cq.enqueue(20); cq.enqueue(30)
print("Pop front:", cq.dequeue(), "Wrap enqueue 40:", cq.enqueue(40))
print("Slots:", cq.slots, "Front idx:", cq.front)`,
    },
    priorityComparisonNote: {
      uz: "Qachon oddiy Queue va qachon Heap (Priority Queue)? Agar barcha vazifalar bir xil muhimlikda bo'lsa yoki BFS da bir qadamli masofa kerak bo'lsa -> Queue (`O(1)`). Agar elementlar turlicha narx/ustuvorlikka ega bo'lsa -> Binary Heap (`O(log n)`).",
      ru: "Когда обычная очередь, а когда Heap? Если все элементы равнозначны и важен порядок прихода (или кратчайший путь в невзвешенном графе / BFS) -> Queue за `O(1)`. Если нужно доставать минимум/максимум приоритета -> Heap за `O(log n)`.",
      en: "Queue vs Heap rule of thumb: if arrival order or equal-weight BFS distance drives execution, use an `O(1)` Queue; if items compete by custom urgency/weight, use an `O(log n)` Heap.",
    },
  },

  complexity: {
    heading: {
      uz: "C. Vaqt va xotira murakkabligi",
      ru: "C. Временная и пространственная сложность",
      en: "C. Time & Space Complexity Comparison",
    },
    subtitle: {
      uz: "`collections.deque` hamda aylana navbat barcha uch amallarini `O(1)` da bajaradi; Python `list` da esa boshidan qo'shish/o'chirish `O(n)` siljitish talab qiladi.",
      ru: "`collections.deque` и кольцевая очередь выполняют все операции с концами за `O(1)`, тогда как `list` сдвигает элементы при изменении начала за `O(n)`.",
      en: "A `collections.deque` or circular buffer performs end insertions and removals in `O(1)`, whereas Python `list` index-0 operations require `O(n)` shifting.",
    },
    rows: [
      {
        operation: { uz: "Enqueue (orqaga qo'shish)", ru: "Enqueue (добавление в конец)", en: "Enqueue (Back)" },
        dequeOrCircular: "O(1)",
        pythonList: "O(1) amort.",
        why: {
          uz: "Ikkala tuzilma ham oxiriga to'g'ridan-to'g'ri yozadi (Circular da bo'sh joy bo'lsa).",
          ru: "Добавление в конец происходит напрямую (для `list` возможен редкий resize).",
          en: "Writes directly to the tail (`list` resizes occasionally, O(1) amortized).",
        },
      },
      {
        operation: { uz: "Dequeue (oldindan olish)", ru: "Dequeue (удаление из начала)", en: "Dequeue (Front)" },
        dequeOrCircular: "O(1)",
        pythonList: "O(n)",
        why: {
          uz: "`deque.popleft()` va `Circular` `front` indeksni suradi; `list.pop(0)` esa `n - 1` elementni ko'chiradi!",
          ru: "`deque.popleft()` и кольцевая просто двигают указатель; `list.pop(0)` копирует `n - 1` элементов!",
          en: "`deque.popleft()` and circular queues advance a front pointer; `list.pop(0)` shifts `n - 1` elements!",
        },
      },
      {
        operation: { uz: "Peek (old / orqa elementni ko'rish)", ru: "Peek (просмотр front / back)", en: "Peek Front / Back" },
        dequeOrCircular: "O(1)",
        pythonList: "O(1)",
        why: {
          uz: "`q[0]` va `q[-1]` to'g'ridan-to'g'ri o'qiladi.",
          ru: "Прямое чтение первого/последнего элемента.",
          en: "Constant-time read at head or tail reference.",
        },
      },
      {
        operation: { uz: "Deque old uchiga qo'shish (`appendleft`)", ru: "Вставка в начало (`appendleft`)", en: "Deque Push Front (`appendleft`)" },
        dequeOrCircular: "O(1)",
        pythonList: "O(n)",
        why: {
          uz: "`deque` old blokga bog'laydi; `list.insert(0, x)` barcha elementlarni o'ngga siljitadi.",
          ru: "`deque` добавляет в головной блок за `O(1)`; `list.insert(0, x)` сдвигает весь массив.",
          en: "`deque` writes at front block in `O(1)`; `list.insert(0, x)` shifts every item right.",
        },
      },
      {
        operation: { uz: "Ixtiyoriy qiymat qidirish (`x in q`)", ru: "Поиск элемента (`x in q`)", en: "Search Arbitrary Value" },
        dequeOrCircular: "O(n)",
        pythonList: "O(n)",
        why: {
          uz: "Saralash yoki xesh-jadval bo'lmagani uchun elementlarni ketma-ket tekshirish kerak.",
          ru: "Нет сортировки или индекса по значению — приходится просматривать последовательно.",
          en: "Sequential scan from front to rear in linear time.",
        },
      },
    ],
  },

  applications: {
    heading: {
      uz: "D. Amaliy qo'llanilishi va keng tarqalgan xatolar",
      ru: "D. Практическое применение и частые ошибки",
      en: "D. Practical Applications & Common Mistakes",
    },
    items: [
      {
        title: { uz: "Vazifalarni rejalashtirish (Round-Robin)", ru: "Планировщик задач (Round-Robin)", en: "Task & CPU Scheduling (Round-Robin)" },
        whyQueue: {
          uz: "Har bir jarayon navbat boshidan olinib qisqa vaqt bajariladi va tugamasa yana orqa uchga qaytariladi — hech bir jarayon och qolmaydi.",
          ru: "Процесс берётся с `front`, получает квант времени и при незавершении возвращается в `rear` — все задачи получают честный ресурс.",
          en: "Each task pops from `front` for a time slice and re-enqueues at `rear` if unfinished, preventing starvation.",
        },
      },
      {
        title: { uz: "BFS va Level-order aylanish", ru: "BFS и поуровневый обход", en: "BFS & Level-Order Traversal" },
        whyQueue: {
          uz: "Daraxt va graflarda avval `1`-qadam qo'shnilar, so'ng `2`-qadam qo'shnilar qayta ishlanishi uchun FIFO navbat shart.",
          ru: "Очередь FIFO гарантирует, что сначала обработаются вершины на расстоянии `d`, и только потом — на расстоянии `d + 1`.",
          en: "A FIFO queue guarantees distance-`d` nodes finish before any distance-`d+1` neighbors, finding shortest unweighted paths.",
        },
      },
      {
        title: { uz: "Xabar brokerlari (Message Queues)", ru: "Очереди сообщений (Message Queues)", en: "Message & Event Processing" },
        whyQueue: {
          uz: "Producer xabarlarni `enqueue` qiladi, worker esa ularni kelish tartibida ishonchli qabul qilib bajaradi.",
          ru: "Продюсеры отправляют события в хвост, воркеры последовательно обрабатывают их с головы без блокировки.",
          en: "Producers buffer bursts at the rear while workers asynchronously drain messages from the front in order.",
        },
      },
      {
        title: { uz: "Sliding Window va Monotonic Deque", ru: "Скользящее окно и Monotonic Deque", en: "Sliding Window Maximum (`deque`)" },
        whyQueue: {
          uz: "Har yangi element `rear` dan o'zidan kichik nomzodlarni `pop()` qilib chiqaradi va `front` dan eskirgan indeks `popleft()` qilinadi — jami `O(n)`!",
          ru: "Новый элемент удаляет меньшие кандидаты с хвоста (`pop()`), а вышедшие за левую границу удаляются через `popleft()` — всего `O(n)`!",
          en: "Pop smaller stale candidates from `rear` (`pop()`) and drop out-of-window front indices (`popleft()`) in amortized `O(n)` total!",
        },
      },
    ],
    mistakesHeading: {
      uz: "Ko'p uchraydigan xatolar",
      ru: "Типичные ошибки",
      en: "Common Mistakes to Avoid",
    },
    mistakes: {
      uz: [
        "`while q: x = q.pop(0)` — oddiy `list` dan boshidan o'chirish katta testlarda `Time Limit Exceeded` (`O(n²)`) beradi.",
        "Bo'sh navbatdan `q.popleft()` yoki `q[0]` o'qish — avval doim `if not q` (yoki `size == 0`) ni tekshiring.",
        "Aylana navbatda `front` va `rear` tenglashganda bo'sh yoki to'la ekanini adashtirish (`size` saqlash yoki bitta bo'sh katak qoldirish muammoni hal qiladi).",
        "Sliding Window Deque da qiymatning o'zini saqlash — aslida indeksni saqlash oyna chegarasidan chiqqan elementni `dq[0] <= i - k` bilan darhol aniqlash imkonini beradi.",
      ],
      ru: [
        "`while q: x = q.pop(0)` на обычном `list` — приводит к `O(n²)` и превышению лимита времени на длинных входах.",
        "Вызывать `q.popleft()` или `q[0]` без проверки `if q:` — вызовет `IndexError`.",
        "В кольцевой очереди не различать `front == rear` при пустой и полной очереди — используйте отдельный счётчик `size`.",
        "В задаче Sliding Window хранить в `deque` значения вместо индексов — по индексу легко проверить выход элемента за границу окна (`dq[0] <= i - k`).",
      ],
      en: [
        "Calling `q.pop(0)` inside a loop on a Python `list` (`O(n²)`) instead of `collections.deque.popleft()` (`O(1)`).",
        "Reading `q[0]` or calling `q.popleft()` without checking if the queue is empty (`if not q`).",
        "Confusing empty vs full states in circular arrays when `front == rear`; track `size` cleanly.",
        "Storing values instead of indices in Sliding Window Monotonic Deque — indices let you evict expired items via `dq[0] <= i - k`.",
      ],
    },
    runnableExamples: [
      {
        id: "bfs-queue-levels",
        title: {
          uz: "BFS: `deque` bilan qavatma-qavat (Level-order) yig'ish",
          ru: "BFS по уровням с `collections.deque`",
          en: "BFS Level-Order Grouping With `collections.deque`",
        },
        caption: {
          uz: "`len(q)` joriy qavatdagi tugunlar sonini aniq ajratib beradi.",
          ru: "`len(q)` фиксирует размер текущего уровня перед добавлением детей.",
          en: "Capturing `level_size = len(q)` processes exactly one breadth tier per loop.",
        },
        code: `from collections import deque

graph = {
    1: [2, 3],
    2: [4, 5],
    3: [6],
    4: [], 5: [], 6: []
}

def bfs_levels(start):
    q = deque([start])
    levels = []
    while q:
        tier = []
        for _ in range(len(q)):
            node = q.popleft()
            tier.append(node)
            for nxt in graph[node]:
                q.append(nxt)
        levels.append(tier)
    return levels

print("BFS levels:", bfs_levels(1))`,
      },
      {
        id: "sliding-window-deque",
        title: {
          uz: "Monotonic Deque: O(n) Sliding Window Maximum",
          ru: "Монотонный `deque`: максимум в окне длины k за O(n)",
          en: "Monotonic `deque`: O(n) Sliding Window Maximum",
        },
        caption: {
          uz: "Deque indekslari qiymati bo'yicha kamayuvchi tartibda saqlanadi; eng katta element doim `dq[0]` da.",
          ru: "Индексы в `dq` хранятся в порядке убывания значений; максимум текущего окна всегда `nums[dq[0]]`.",
          en: "Indices in `dq` stay strictly decreasing by value, keeping the current window max at `nums[dq[0]]`.",
        },
        code: `from collections import deque

def max_sliding_window(nums, k):
    dq = deque()  # stores indices in decreasing value order
    out = []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()       # expired from front
        while dq and nums[dq[-1]] <= x:
            dq.pop()           # weaker candidates removed from back
        dq.append(i)
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out

print("Window maxes:", max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3))`,
      },
    ],
  },

  hints: [
    {
      uz: "Python da navbat kerak bo'lsa darhol `from collections import deque` yozing — hech qachon `list.pop(0)` ishlatmang!",
      ru: "Для FIFO-очереди в Python всегда импортируйте `from collections import deque` вместо `list.pop(0)`.",
      en: "Whenever a problem needs FIFO behavior in Python, reach for `from collections import deque`, never `list.pop(0)`.",
    },
    {
      uz: "Aylana navbatda massiv oxiridan boshiga qaytish uchun bitta formula yetadi: `(index + 1) % capacity`.",
      ru: "В кольцевой очереди переход по кругу задаётся одной формулой: `(index + 1) % capacity`.",
      en: "Circular ring-buffer wraparound relies on one formula for both `front` and `rear`: `(index + 1) % capacity`.",
    },
    {
      uz: "Agar har ikkala uchdan ham `O(1)` qo'shish yoki o'chirish kerak bo'lsa (masalan Sliding Window), `deque` ning `popleft()` va `pop()` juftligidan foydalaning.",
      ru: "Если нужно удалять и с начала (`popleft`), и с конца (`pop`) за `O(1)` (например, в скользящем окне), используйте `deque` как монотонный дек.",
      en: "When an algorithm must evict expired items from the front AND prune weaker candidates from the back in `O(1)`, use a `deque`.",
    },
  ],

  exercises: [
    {
      id: "ex-list-pop0",
      title: {
        uz: "1-mashq: Oddiy `list.pop(0)` siklining yashirin narxi",
        ru: "Упражнение 1: Скрытая стоимость цикла с `list.pop(0)`",
        en: "Exercise 1: Draining a Queue Implemented With Python `list`",
      },
      code: `q = list(range(n))
processed = 0
while q:
    item = q.pop(0)
    processed += item`,
      reasoningSteps: {
        uz: [
          "1-qadam: `while q` sikli ro'yxat bo'shaguncha `n` marta bajariladi.",
          "2-qadam: Har bir `q.pop(0)` chaqiruvi qolgan `n - 1`, `n - 2`, ..., `1` elementlarni bir katak chapga siljitadi (`O(n)`).",
          "3-qadam: `(n - 1) + (n - 2) + ... + 1 = n(n - 1)/2` -> jami vaqt `O(n²)`, `deque.popleft()` esa buni `O(n)` ga tushiradi!",
        ],
        ru: [
          "Шаг 1: Цикл `while q` выполняется `n` раз до опустошения списка.",
          "Шаг 2: Каждый вызов `q.pop(0)` сдвигает влево `n - 1`, `n - 2`, ..., `1` элементов.",
          "Шаг 3: Сумма сдвигов `n(n - 1)/2` даёт квадратичное время `O(n²)` (с `deque.popleft()` было бы `O(n)`).",
        ],
        en: [
          "Step 1: `while q` executes `n` iterations until `q` becomes empty.",
          "Step 2: Each `q.pop(0)` shifts `n - 1`, then `n - 2`, ..., down to `1` remaining elements left.",
          "Step 3: Summing `(n - 1) + ... + 1` gives quadratic `O(n²)` time — switching to `deque.popleft()` fixes it to `O(n)`!",
        ],
      },
      options: [
        { uz: "Vaqt O(n), Xotira O(1)", ru: "Время O(n), Память O(1)", en: "Time O(n), Space O(1)" },
        { uz: "Vaqt O(n^2), Xotira O(n)", ru: "Время O(n^2), Память O(n)", en: "Time O(n^2), Space O(n)" },
        { uz: "Vaqt O(log n), Xotira O(n)", ru: "Время O(log n), Память O(n)", en: "Time O(log n), Space O(n)" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`list(range(n))` `O(n)` xotira egallaydi, har bir `pop(0)` esa massivni siljitgani uchun umumiy vaqt `O(n²)` bo'ladi.",
        ru: "`list(range(n))` занимает `O(n)` памяти, а каждый `pop(0)` сдвигает хвост списка — суммарно `O(n²)` по времени.",
        en: "Storing `n` elements takes `O(n)` memory, and `n` front-shifts degrade total runtime to `O(n^2)`.",
      },
    },
    {
      id: "ex-circular-mod",
      title: {
        uz: "2-mashq: Circular Queue dagi modulo aylanish",
        ru: "Упражнение 2: Кольцевой буфер с переполнением",
        en: "Exercise 2: Circular Ring Buffer Enqueue/Dequeue",
      },
      code: `def process_events(events, cap):
    slots = [None] * cap
    front = size = 0
    for val in events:
        if size == cap:
            front = (front + 1) % cap
            size -= 1
        rear = (front + size) % cap
        slots[rear] = val
        size += 1
    return slots`,
      reasoningSteps: {
        uz: [
          "1-qadam: Har bir `val` uchun hech qanday ichki siljish (`loop`) yo'q — faqat `O(1)` modulo arifmetika bajariladi.",
          "2-qadam: `slots` massivining o'lchami kirish soni `n` ga emas, o'zgarmas sig'im `cap` ga teng.",
          "3-qadam: Demak `n` ta voqea uchun vaqt `O(n)`, qo'shimcha bufer xotirasi esa `O(cap)`!",
        ],
        ru: [
          "Шаг 1: Для каждого из `n` событий нет внутренних сдвигов — только `O(1)` вычисление по модулю `% cap`.",
          "Шаг 2: Буфер `slots` фиксированной длины `cap`, не растёт с увеличением потока `n`.",
          "Шаг 3: Итоговая сложность — Время `O(n)`, Память `O(cap)`!",
        ],
        en: [
          "Step 1: Every event executes constant-time arithmetic (`% cap`) with zero array shifting.",
          "Step 2: `slots` allocates fixed size `cap` regardless of how large event stream `n` grows.",
          "Step 3: Total cost is `O(n)` time and bounded `O(cap)` ring-buffer space!",
        ],
      },
      options: [
        { uz: "Vaqt O(n), Xotira O(cap)", ru: "Время O(n), Память O(cap)", en: "Time O(n), Space O(cap)" },
        { uz: "Vaqt O(n * cap), Xotira O(n)", ru: "Время O(n * cap), Память O(n)", en: "Time O(n * cap), Space O(n)" },
        { uz: "Vaqt O(n log cap), Xotira O(1)", ru: "Время O(n log cap), Память O(1)", en: "Time O(n log cap), Space O(1)" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Har bir voqea `O(1)` modulo indeksda joylashadi (`O(n)` vaqt), bufer esa faqat `cap` ta katak ishlatadi (`O(cap)` xotira).",
        ru: "Обработка каждого события стоит `O(1)` благодаря `% cap`, а размер памяти жёстко ограничен величиной `cap`.",
        en: "Each incoming event updates in `O(1)` using modulo indexing (`O(n)` total), using fixed `O(cap)` memory.",
      },
    },
    {
      id: "ex-monotonic-deque",
      title: {
        uz: "3-mashq: Nima uchun ichki `while` bilan Sliding Window baribir O(n)?",
        ru: "Упражнение 3: Почему Sliding Window со вложенным `while` работает за O(n)?",
        en: "Exercise 3: Amortized Complexity of Monotonic Deque",
      },
      code: `dq = deque()
for i, x in enumerate(nums):
    if dq and dq[0] <= i - k:
        dq.popleft()
    while dq and nums[dq[-1]] <= x:
        dq.pop()
    dq.append(i)`,
      reasoningSteps: {
        uz: [
          "1-qadam: Tashqi `for` sikli `n` marta ishlaydi — shuning uchun har indeks `dq` ga aynan 1 marta kiritiladi (`append`).",
          "2-qadam: Ichki `while dq` ba'zi qadamlarda bir nechta elementni `pop()` qilishi mumkin, lekin har bir element hayoti davomida ko'pi bilan 1 marta chiqariladi!",
          "3-qadam: Jami `n` ta qo'shish + ko'pi bilan `n` ta chiqarish = `2n` amal -> Amortizatsiyalangan vaqt `O(n)`, `dq` xotirasi ko'pi bilan `O(k)`!",
        ],
        ru: [
          "Шаг 1: Внешний цикл `for` добавляет каждый из `n` индексов в `dq` ровно 1 раз.",
          "Шаг 2: Внутренний `while` может удалить несколько индексов сразу, но каждый индекс может быть удалён максимум 1 раз за весь алгоритм!",
          "Шаг 3: Итого до `n` добавлений и `n` удалений -> Амортизированное время `O(n)`, размер дека ограничен окном `O(k)`.",
        ],
        en: [
          "Step 1: Each of the `n` indices enters `dq` via `append(i)` at most once.",
          "Step 2: Although `while` can pop multiple items in one iteration, each index can only ever be popped at most once across the entire run!",
          "Step 3: At most `n` pushes + `n` pops total = `O(n)` amortized time and `O(k)` deque space.",
        ],
      },
      options: [
        { uz: "Vaqt O(n * k), Xotira O(n)", ru: "Время O(n * k), Память O(n)", en: "Time O(n * k), Space O(n)" },
        { uz: "Vaqt O(n), Xotira O(k)", ru: "Время O(n), Память O(k)", en: "Time O(n), Space O(k)" },
        { uz: "Vaqt O(n log k), Xotira O(k)", ru: "Время O(n log k), Память O(k)", en: "Time O(n log k), Space O(k)" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Har bir element `deque` ga bir marta kiradi va ko'pi bilan bir marta chiqadi — shu bois jami ish `O(n)`, oyna uzunligi `k` bo'lgani uchun xotira `O(k)`.",
        ru: "Каждый элемент попадает в `dq` один раз и удаляется не более одного раза — итого ровно `O(n)` времени при `O(k)` памяти.",
        en: "Because every index is pushed once and popped at most once across the loop, total work stays strictly `O(n)` with `O(k)` space.",
      },
    },
  ],

  quiz: [
    {
      id: "qq1",
      prompt: {
        uz: "Navbat (`Queue`) ga `10`, `20`, `30` ketma-ket `enqueue` qilinib, bir marta `dequeue`, so'ng `40` `enqueue` qilinsa, hozir `peek()` qaysi sonni ko'rsatadi?",
        ru: "В пустую очередь добавили `10`, `20`, `30`, затем выполнили один `dequeue`, а после добавили `40`. Что вернёт `peek()`?",
        en: "After enqueuing `10`, `20`, `30`, dequeuing once, and enqueuing `40`, what does `peek()` return?",
      },
      options: [
        { uz: "`10`", ru: "`10`", en: "`10`" },
        { uz: "`20`", ru: "`20`", en: "`20`" },
        { uz: "`30`", ru: "`30`", en: "`30`" },
        { uz: "`40`", ru: "`40`", en: "`40`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "FIFO qoidasiga ko'ra birinchi `dequeue` eng eski `10` ni chiqaradi; navbatda `[20, 30, 40]` qolib, `front` endi `20` ga o'tadi.",
        ru: "По принципу FIFO первый `dequeue` удаляет `10`; остаётся `[20, 30, 40]`, поэтому в `front` стоит `20`.",
        en: "FIFO removes the oldest item (`10`) on the first `dequeue`, leaving `[20, 30, 40]` with `20` at the front.",
      },
    },
    {
      id: "qq2",
      prompt: {
        uz: "Nima uchun Python da FIFO navbat sifatida oddiy `list` o'rniga `collections.deque` ishlatiladi?",
        ru: "Почему для FIFO-очереди в Python следует использовать `collections.deque` вместо обычного `list`?",
        en: "Why should a Python FIFO queue use `collections.deque` instead of a plain Python `list`?",
      },
      options: [
        { uz: "`list` manfiy sonlarni saqlay olmaydi", ru: "`list` не умеет хранить отрицательные числа", en: "`list` cannot store negative integers" },
        {
          uz: "`list.pop(0)` barcha qolgan elementlarni siljitib `O(n)` oladi, `deque.popleft()` esa `O(1)` da bajariladi",
          ru: "`list.pop(0)` сдвигает оставшиеся элементы за `O(n)`, а `deque.popleft()` выполняется за `O(1)`",
          en: "`list.pop(0)` shifts remaining elements in `O(n)`, whereas `deque.popleft()` runs in `O(1)`",
        },
        { uz: "`deque` har doim elementlarni saralab turadi", ru: "`deque` автоматически сортирует элементы", en: "`deque` keeps items automatically sorted" },
        { uz: "`deque` da `len()` `O(n)` oladi", ru: "`len(q)` быстрее только в `list`", en: "There is no performance difference" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`list.pop(0)` elementlarni xotirada ko'chirishga majbur bo'ladi (`O(n)`), `deque` esa ikkala uchidan ham `O(1)` kirish/chiqish beradi.",
        ru: "Удаление по индексу `0` в `list` требует сдвига `n - 1` элементов (`O(n)`), а `deque.popleft()` работает за `O(1)`.",
        en: "Removing index `0` shifts `n - 1` references in a Python `list` (`O(n)`), while `deque.popleft()` unlinks the front in `O(1)`.",
      },
    },
    {
      id: "qq3",
      prompt: {
        uz: "Sig'imi `cap = 5` bo'lgan Circular Queue da `front = 2` va hozir `size = 3` ta element bor (`[2], [3], [4]` band). Keyingi `enqueue(99)` qaysi indeksga yoziladi?",
        ru: "В `CircularQueue(cap=5)` сейчас `front = 2` и `size = 3` (заняты слоты `2, 3, 4`). В какой индекс запишется следующий `enqueue(99)`?",
        en: "In a `CircularQueue(cap=5)` with `front = 2` and `size = 3` (slots `2, 3, 4` filled), which index receives the next `enqueue(99)`?",
      },
      options: [
        { uz: "Indeks `5` (massiv kengaytiriladi)", ru: "Индекс `5` (массив расширяется)", en: "Index `5` (array grows)" },
        { uz: "Indeks `0` (`(2 + 3) % 5 = 0` wraparound)", ru: "Индекс `0` (`(2 + 3) % 5 = 0`, перенос)", en: "Index `0` (`(2 + 3) % 5 = 0` wraparound)" },
        { uz: "Indeks `1`", ru: "Индекс `1`", en: "Index `1`" },
        { uz: "Queue Full xatosi beradi", ru: "Очередь заполнена", en: "Queue is full" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "`size = 3 < 5` bo'lgani uchun joy bor! `rear = (front + size) % cap = (2 + 3) % 5 = 0` — aylana navbat bo'sh `[0]` katakka wraparound qiladi.",
        ru: "Так как `size = 3 < 5`, место есть: `rear = (2 + 3) % 5 = 0` — элемент записывается в освободившийся слот `[0]`.",
        en: "Since `size = 3 < 5`, space remains: `rear = (2 + 3) % 5 = 0` wraps back to slot `0` cleanly.",
      },
    },
    {
      id: "qq4",
      prompt: {
        uz: "Qaysi vaziyatda oddiy FIFO Queue o'rniga Priority Queue (Heap) ishlatish shart?",
        ru: "В какой задаче вместо обычной FIFO-очереди нужна очередь с приоритетом (Heap)?",
        en: "In which scenario should you replace a FIFO Queue with a Priority Queue (Heap)?",
      },
      options: [
        { uz: "Printerga kelgan hujjatlarni jo'natilgan tartibda chiqarish", ru: "Печать документов строго в порядке их отправки", en: "Printing documents strictly in submission order" },
        { uz: "Daraxtni BFS orqali qavatma-qavat o'qish", ru: "Поуровневый BFS-обход дерева", en: "Level-order BFS traversal of a binary tree" },
        {
          uz: "Eng kichik og'irlik/ustuvorlikka ega vazifani (`Dijkstra` yoki CPU emergency job) birinchi chiqarish",
          ru: "Всегда извлекать задачу с минимальным весом или наивысшим приоритетом (Дейкстра, планировщик CPU)",
          en: "Always servicing the lowest-cost edge (Dijkstra) or highest-urgency CPU interrupt regardless of arrival time",
        },
        { uz: "So'zlarni `appendleft` bilan teskari qo'shish", ru: "Добавление элементов с двух концов за O(1)", en: "Pushing and popping items at both ends of a line" },
      ],
      correctIndex: 2,
      explanation: {
        uz: "FIFO navbat faqat kelish vaqtini biladi; muhimlik/og'irlik bo'yicha birinchi chiqarish uchun Heap (`O(log n)`) zarur.",
        ru: "FIFO учитывает только время прихода; для выбора по весу или срочности нужна куча (`Heap`).",
        en: "A FIFO queue tracks arrival order only; sorting dynamically by weight or urgency calls for a heap-backed Priority Queue.",
      },
    },
    {
      id: "qq5",
      prompt: {
        uz: "`deque` da qaysi juftlik amallarining IKKALASI ham `O(1)` vaqtda ishlaydi?",
        ru: "Какие две операции в `collections.deque` ОБЕ выполняются за `O(1)`?",
        en: "Which pair of operations in `collections.deque` BOTH execute in `O(1)` time?",
      },
      options: [
        { uz: "`appendleft()` va `popleft()` (hamda `append()` / `pop()`)", ru: "`appendleft()` и `popleft()` (и `append()` / `pop()`)", en: "`appendleft()` and `popleft()` (as well as `append()` / `pop()`)" },
        { uz: "Faqat `append()` va `pop()`, chap uchi `O(n)`", ru: "Только `append()` и `pop()`, левый край за `O(n)`", en: "Only `append()` and `pop()`; front operations take `O(n)`" },
        { uz: "O'rtadagi indeksga `insert(n // 2, x)` va `popleft()`", ru: "Вставка в середину `insert(n // 2, x)` и `popleft()`", en: "Middle `insert(n // 2, x)` and `popleft()`" },
        { uz: "`sort()` va `popleft()`", ru: "`sort()` и `popleft()`", en: "`sort()` and `popleft()`" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`deque` (Double-Ended Queue) aynan ikkala uchidan — `front` (`appendleft`/`popleft`) va `rear` (`append`/`pop`) — `O(1)` qo'shish va o'chirish uchun yaratilgan.",
        ru: "Дек (`Double-Ended Queue`) специально спроектирован для операций за `O(1)` с обоих концов (`front` и `rear`).",
        en: "A Deque is specifically built for `O(1)` insertion and removal at both `front` and `rear` ends (middle access/insert remains `O(n)`).",
      },
    },
  ],
};
