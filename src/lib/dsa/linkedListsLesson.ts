import type { LocalizedText } from "../practice/types";

export interface LinkedListConceptSection {
  id: string;
  heading: LocalizedText;
  summary: LocalizedText;
  paragraphs: { uz: string[]; ru: string[]; en: string[] };
  bullets?: { uz: string[]; ru: string[]; en: string[] };
  pythonCode?: {
    title: LocalizedText;
    code: string;
    caption: LocalizedText;
  };
}

export interface LinkedListVariantInfo {
  id: "singly" | "doubly" | "circular";
  title: LocalizedText;
  structureNote: LocalizedText;
  useCase: LocalizedText;
}

export interface LinkedListComplexityRow {
  operation: LocalizedText;
  singlyLinked: string;
  dynamicArray: string;
  note: LocalizedText;
}

export interface LinkedListQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface LinkedListsLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  intro: {
    heading: LocalizedText;
    lead: LocalizedText;
    arrayVsListTitle: LocalizedText;
    arrayVsListPoints: Array<{
      aspect: LocalizedText;
      arrayText: LocalizedText;
      linkedListText: LocalizedText;
    }>;
    variantsTitle: LocalizedText;
    variants: LinkedListVariantInfo[];
    nodeCodeTitle: LocalizedText;
    nodeCode: string;
    nodeCodeCaption: LocalizedText;
  };
  operations: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    safetyRuleTitle: LocalizedText;
    safetyRuleBody: LocalizedText;
    items: LinkedListConceptSection[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    caveatTitle: LocalizedText;
    caveatBody: LocalizedText;
    spaceSummary: LocalizedText;
    rows: LinkedListComplexityRow[];
  };
  tradeoffs: {
    heading: LocalizedText;
    whenLinkedListTitle: LocalizedText;
    whenLinkedList: { uz: string[]; ru: string[]; en: string[] };
    whenArrayTitle: LocalizedText;
    whenArray: { uz: string[]; ru: string[]; en: string[] };
  };
  quiz: LinkedListQuizQuestion[];
}

export const LINKED_LISTS_LESSON: LinkedListsLessonContent = {
  slug: "linked-lists",
  estimatedMinutes: 40,
  title: {
    uz: "Bog'langan ro'yxatlar asoslari",
    ru: "Основы связных списков",
    en: "Linked Lists Foundations",
  },
  subtitle: {
    uz: "Tugunlar, `next` ko'rsatkichlari, xavfsiz havola yangilash va massivlar bilan amaliy taqqoslash.",
    ru: "Узлы, ссылки `next`, безопасное перенаправление указателей и сравнение с массивами.",
    en: "Understand nodes, `next` references, safe pointer rewiring, and practical trade-offs against arrays.",
  },
  objectives: {
    uz: [
      "Tugun (`Node`) tuzilmasini (`val` va `next`), `head` bosh ko'rsatkichini hamda `None` yakunini tushunish",
      "Bir yo'nalishli, ikki yo'nalishli va halqali bog'langan ro'yxatlar farqini ajrata olish",
      "Yurish (traversal), qidirish, boshga/oxirga/tugundan keyin qo'shish va tugun o'chirishni Python da yozish",
      "Ko'rsatkichlarni xavfsiz yangilash tartibi va vaqt/xotira murakkabligi murosalari (trade-offs) ni baholash",
    ],
    ru: [
      "Понимать устройство узла (`val` и `next`), указателя `head` и терминатора `None`",
      "Различать односвязный, двусвязный и кольцевой списки",
      "Реализовывать обход, поиск, вставку в начало/конец/после узла и удаление на Python",
      "Соблюдать порядок обновления ссылок и оценивать сложность по времени и памяти",
    ],
    en: [
      "Understand node structure (`val` and `next`), the `head` reference, and the `None` terminator",
      "Distinguish singly linked, doubly linked, and circular linked lists",
      "Implement traversal, search, head/tail/after-node insertion, and node deletion in Python",
      "Apply safe pointer-rewiring order and evaluate time/space complexity trade-offs",
    ],
  },
  whyItMatters: {
    uz: "Steklar, navbatlar, LRU kesh, graflarning qo'shnilik ro'yxatlari va xotira boshqaruvchilari tugunlar orasidagi ko'rsatkichlarni uzmasdan qayta ulash tamoyiliga tayanadi.",
    ru: "Стеки, очереди, LRU-кеш, списки смежности графов и аллокаторы памяти опираются на умение безопасно перенаправлять ссылки между узлами.",
    en: "Stacks, queues, LRU caches, graph adjacency lists, and memory allocators all rely on rewiring references between nodes without losing the rest of the chain.",
  },
  intro: {
    heading: {
      uz: "A. Kirish: Bog'langan ro'yxat nima?",
      ru: "A. Введение: Что такое связный список?",
      en: "A. Introduction: What Is a Linked List?",
    },
    lead: {
      uz: "Bog'langan ro'yxat (Linked List) — elementlari xotirada ketma-ket joylashishi shart bo'lmagan chiziqli ma'lumotlar tuzilmasi. Har bir element alohida tugun (`Node`) ko'rinishida saqlanadi: unda ma'lumot (`val`) va keyingi tugunga ishora qiluvchi havola (`next`) bo'ladi. Birinchi tugunga `head` ko'rsatadi, oxirgi tugunning `.next` maydoni esa `None` ga teng bo'ladi.",
      ru: "Связный список (Linked List) — линейная структура данных, элементы которой не обязаны лежать в памяти подряд. Каждый элемент хранится в отдельном узле (`Node`): внутри есть значение (`val`) и ссылка на следующий узел (`next`). На первый узел указывает `head`, а у последнего поле `.next` равно `None`.",
      en: "A linked list is a linear data structure whose elements do not need to sit next to each other in memory. Each item lives inside a `Node` holding a value (`val`) and a reference (`next`) to the following node. A `head` variable points to the first node, and the last node's `.next` points to `None`.",
    },
    arrayVsListTitle: {
      uz: "Massiv (`list`) va Bog'langan ro'yxat farqi",
      ru: "Отличие массива (`list`) от связного списка",
      en: "How Linked Lists Differ from Arrays",
    },
    arrayVsListPoints: [
      {
        aspect: {
          uz: "Xotira joylashuvi",
          ru: "Расположение в памяти",
          en: "Memory layout",
        },
        arrayText: {
          uz: "Uzluksiz (contiguous) bitta xotira bloki. Kattalashganda ko'chirish talab qilinishi mumkin.",
          ru: "Единый непрерывный блок памяти. При переполнении требуется перевыделение и копирование.",
          en: "One contiguous block of memory. Resizing may require allocating and copying to a larger block.",
        },
        linkedListText: {
          uz: "Tugunlar xotiraning turli joylarida bo'ladi va `next` havolalari orqali bog'lanadi.",
          ru: "Узлы разбросаны в памяти и связаны между собой ссылками `next`.",
          en: "Nodes live anywhere in memory and stay connected through `next` references.",
        },
      },
      {
        aspect: {
          uz: "Indeks bo'yicha murojaat",
          ru: "Доступ по индексу",
          en: "Access by index",
        },
        arrayText: {
          uz: "O(1): manzil formulasidan darhol hisoblanadi (`arr[k]`).",
          ru: "O(1): адрес вычисляется напрямую по смещению (`arr[k]`).",
          en: "O(1): direct address arithmetic computes `arr[k]` immediately.",
        },
        linkedListText: {
          uz: "O(n): `head` dan boshlab `k` qadam oldinga yurish shart.",
          ru: "O(n): нужно пройти от `head` шаг за шагом до `k`-го узла.",
          en: "O(n): you must walk node by node from `head` for `k` steps.",
        },
      },
      {
        aspect: {
          uz: "Boshiga qo'shish / o'chirish",
          ru: "Вставка / удаление в начале",
          en: "Insert / delete at head",
        },
        arrayText: {
          uz: "O(n): qolgan barcha elementlarni o'ngga yoki chapga surish kerak.",
          ru: "O(n): приходится сдвигать все остальные элементы.",
          en: "O(n): every remaining element must shift right or left.",
        },
        linkedListText: {
          uz: "O(1): faqat `new_node.next` va `head` ko'rsatkichlari yangilanadi.",
          ru: "O(1): обновляются только `new_node.next` и `head`.",
          en: "O(1): only `new_node.next` and `head` need to be updated.",
        },
      },
      {
        aspect: {
          uz: "Qo'shimcha xotira",
          ru: "Накладные расходы памяти",
          en: "Memory overhead",
        },
        arrayText: {
          uz: "Har element uchun ko'rsatkich saqlanmaydi (faqat o'sish uchun zaxira bo'lishi mumkin).",
          ru: "Нет указателей на соседа в каждом элементе (есть только запас ёмкости).",
          en: "No per-element pointer field (only occasional spare resize capacity).",
        },
        linkedListText: {
          uz: "Har bir tugun qiymatdan tashqari kamida bitta `next` havolasini ham saqlaydi.",
          ru: "Каждый узел помимо данных хранит как минимум одну ссылку `next`.",
          en: "Every node stores at least one extra `next` reference alongside its value.",
        },
      },
    ],
    variantsTitle: {
      uz: "Bog'langan ro'yxat turlari",
      ru: "Основные виды связных списков",
      en: "Singly vs Doubly vs Circular Linked Lists",
    },
    variants: [
      {
        id: "singly",
        title: {
          uz: "1. Bir yo'nalishli (Singly Linked List)",
          ru: "1. Односвязный (Singly Linked List)",
          en: "1. Singly Linked List",
        },
        structureNote: {
          uz: "Har bir tugunda `val` va faqat oldinga qaragan `next` bor. Oxirgi tugun `None` ga ishora qiladi.",
          ru: "Каждый узел хранит `val` и одну ссылку `next` вперёд. Последний узел указывает на `None`.",
          en: "Each node stores `val` and a single forward `next` pointer. The tail points to `None`.",
        },
        useCase: {
          uz: "Steklar, oddiy navbatlar va xotirani tejash muhim bo'lgan zanjirlar.",
          ru: "Стеки, простые очереди и цепочки, где важна экономия памяти.",
          en: "Stacks, simple queues, and lightweight chains where backward traversal is unnecessary.",
        },
      },
      {
        id: "doubly",
        title: {
          uz: "2. Ikki yo'nalishli (Doubly Linked List)",
          ru: "2. Двусвязный (Doubly Linked List)",
          en: "2. Doubly Linked List",
        },
        structureNote: {
          uz: "Har bir tugunda `val`, `prev` (oldingi) va `next` (keyingi) ko'rsatkichlari bor.",
          ru: "Каждый узел содержит `val`, `prev` (предыдущий) и `next` (следующий).",
          en: "Each node holds `val`, `prev`, and `next` pointers so traversal works in both directions.",
        },
        useCase: {
          uz: "Brauzer Oldinga/Orqaga tarixi, ikki tomonlama navbat (deque) va LRU kesh.",
          ru: "История браузера Назад/Вперёд, двусторонняя очередь (deque) и LRU-кеш.",
          en: "Browser Back/Forward history, deques, and LRU caches (O(1) removal given a node reference).",
        },
      },
      {
        id: "circular",
        title: {
          uz: "3. Halqali (Circular Linked List)",
          ru: "3. Кольцевой (Circular Linked List)",
          en: "3. Circular Linked List",
        },
        structureNote: {
          uz: "Oxirgi tugunning `.next` ko'rsatkichi `None` emas, balki yana `head` ga ulanadi.",
          ru: "Поле `.next` последнего узла указывает не на `None`, а обратно на `head`.",
          en: "The tail node's `.next` points back to `head` instead of `None`, forming a loop.",
        },
        useCase: {
          uz: "Navbat bilan resurs taqsimlash (round-robin), o'yinchi navbati va halqali buferlar.",
          ru: "Циклическое планирование (round-robin), очередь ходов и кольцевые буферы.",
          en: "Round-robin CPU scheduling, multiplayer turn loops, and repeating playlists.",
        },
      },
    ],
    nodeCodeTitle: {
      uz: "Python da tugun va 3 tugunli zanjir yaratish",
      ru: "Создание узла и цепочки из 3 узлов на Python",
      en: "Defining a Node and Building a 3-Node Chain in Python",
    },
    nodeCode: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

# Build 10 -> 20 -> 30 -> None
head = ListNode(10)
head.next = ListNode(20)
head.next.next = ListNode(30)`,
    nodeCodeCaption: {
      uz: "Har bir `ListNode` obyektida `val` qiymati va keyingi tugunga havola (`next`, sukut bo'yicha `None`) saqlanadi.",
      ru: "Каждый объект `ListNode` хранит значение `val` и ссылку `next` (по умолчанию `None`).",
      en: "Each `ListNode` object holds a `val` payload and a `next` reference defaulting to `None`.",
    },
  },
  operations: {
    heading: {
      uz: "B. Asosiy amallar va ko'rsatkichlarni xavfsiz yangilash",
      ru: "B. Базовые операции и безопасное обновление ссылок",
      en: "B. Core Operations & Safe Reference Updates",
    },
    subtitle: {
      uz: "Har bir amal `head`, `curr`, `prev` va `new_node` ko'rsatkichlarini to'g'ri tartibda yangilashga asoslanadi.",
      ru: "Каждая операция строится на строгом порядке обновления `head`, `curr`, `prev` и `new_node`.",
      en: "Every operation depends on updating `head`, `curr`, `prev`, and `new_node` in the right order.",
    },
    safetyRuleTitle: {
      uz: "Oltin qoida: Avval davomini saqlang, keyin zanjirni ulang",
      ru: "Золотое правило: сначала сохраните хвост, затем перенаправляйте ссылку",
      en: "Golden Rule: Preserve the Remaining Chain Before Rewiring",
    },
    safetyRuleBody: {
      uz: "Biror tugunning `.next` maydonini qayta yozishdan oldin, undan keyingi tugunga murojaatingiz borligiga ishonch hosil qiling (`new_node.next = prev_node.next` ni `prev_node.next = new_node` dan OLDIN yozing). Aks holda zanjirning qolgan qismi xotirada yo'qoladi!",
      ru: "Прежде чем перезаписать `.next` существующего узла, обязательно привяжите или сохраните следующий узел (сначала `new_node.next = prev_node.next`, и только потом `prev_node.next = new_node`). Иначе хвост списка будет потерян!",
      en: "Before overwriting an existing node's `.next`, make sure the rest of the list is still reachable (write `new_node.next = prev_node.next` BEFORE `prev_node.next = new_node`). Reversing those two lines creates a self-loop and loses the tail!",
    },
    items: [
      {
        id: "traversal",
        heading: {
          uz: "1. Yurish (Traversal)",
          ru: "1. Обход списка (Traversal)",
          en: "1. Traversal",
        },
        summary: {
          uz: "`head` o'zgaruvchisini buzmaslik uchun alohida `curr = head` ko'rsatkichidan foydalanamiz va `curr is not None` bo'lguncha oldinga siljiymiz.",
          ru: "Чтобы не потерять начало списка `head`, заводим временный указатель `curr = head` и двигаемся по `.next` до `None`.",
          en: "Use a temporary pointer `curr = head` so `head` stays anchored, and step forward with `curr = curr.next` until `curr` becomes `None`.",
        },
        paragraphs: {
          uz: [
            "Agar bevosita `head = head.next` qilsangiz, sikl tugagach ro'yxat boshini yo'qotasiz.",
            "Har bir qadamda joriy tugun qiymatini o'qiymiz va `curr = curr.next` bilan keyingi tugunga o'tamiz.",
          ],
          ru: [
            "Если сдвигать сам `head`, после завершения цикла начало списка будет утеряно.",
            "На каждом шаге считываем `curr.val` и переходим дальше через `curr = curr.next`.",
          ],
          en: [
            "Moving `head` directly would throw away your entry point into the list.",
            "Read `curr.val` at each node, then advance `curr = curr.next` until reaching `None`.",
          ],
        },
        pythonCode: {
          title: {
            uz: "Ro'yxat bo'ylab yurish — O(n)",
            ru: "Обход всех узлов — O(n)",
            en: "Traverse all nodes — O(n)",
          },
          code: `def traverse(head):
    values = []
    curr = head
    while curr is not None:
        values.append(curr.val)
        curr = curr.next
    return values`,
          caption: {
            uz: "Sikl `curr` oxirgi tugundan keyingi `None` ga yetganda to'xtaydi.",
            ru: "Цикл завершается, когда `curr` доходит до `None` после последнего узла.",
            en: "The loop stops cleanly when `curr` reaches `None` past the tail.",
          },
        },
      },
      {
        id: "searching",
        heading: {
          uz: "2. Qidirish (Searching)",
          ru: "2. Поиск значения (Searching)",
          en: "2. Searching",
        },
        summary: {
          uz: "`head` dan boshlab har bir tugunda `curr.val == target` shartini tekshiramiz. Indeks hisoblagichi bilan birinchi uchragan o'rinni qaytarish mumkin.",
          ru: "Начиная с `head`, проверяем `curr.val == target` на каждом узле и возвращаем индекс или `True` при первом совпадении.",
          en: "Start at `head` and compare `curr.val == target` step by step. Return the position as soon as a match is found, or `-1` if `curr` reaches `None`.",
        },
        paragraphs: {
          uz: [
            "Bog'langan ro'yxatda tasodifiy kirish (random access) yo'q, shuning uchun saralangan bo'lsa ham ikkilik qidiruvni O(log n) da ishlatib bo'lmaydi.",
            "Eng yaxshi holatda `target` boshida bo'ladi — O(1), eng yomon holatda esa oxirida yoki umuman yo'q — O(n).",
          ],
          ru: [
            "Из-за отсутствия прямого доступа по индексу даже в отсортированном списке нельзя применить бинарный поиск за O(log n).",
            "В лучшем случае цель находится в `head` за O(1), в худшем — приходится пройти все `n` узлов за O(n).",
          ],
          en: [
            "Without O(1) index access, even a sorted linked list cannot be binary-searched in O(log n) time.",
            "Best case is O(1) at `head`; worst case scans all `n` nodes in O(n) time.",
          ],
        },
        pythonCode: {
          title: {
            uz: "Qiymat bo'yicha qidirish — O(n)",
            ru: "Линейный поиск — O(n)",
            en: "Linear search by value — O(n)",
          },
          code: `def search(head, target):
    curr = head
    idx = 0
    while curr is not None:
        if curr.val == target:
            return idx
        curr = curr.next
        idx += 1
    return -1`,
          caption: {
            uz: "Topilmasa sikl tugab `-1` qaytariladi.",
            ru: "Если элемент не найден, цикл завершается и возвращает `-1`.",
            en: "If `target` is absent, traversal reaches `None` and returns `-1`.",
          },
        },
      },
      {
        id: "insert-head",
        heading: {
          uz: "3. Boshiga qo'shish (Insert at Head)",
          ru: "3. Вставка в начало (Insert at Head)",
          en: "3. Insertion at the Head",
        },
        summary: {
          uz: "Yangi tugun yaratamiz, uning `.next` ini eski `head` ga ulaymiz, so'ng `head` ni yangi tugunga ko'chiramiz. Bu har doim O(1) vaqt oladi.",
          ru: "Создаём новый узел, связываем `new_node.next = head`, затем обновляем `head = new_node`. Операция всегда занимает O(1).",
          en: "Create `new_node`, point `new_node.next = head`, and then reassign `head = new_node`. This works even when the list is empty (`head is None`) in O(1) time.",
        },
        paragraphs: {
          uz: [
            "Agar avval `head = new_node` qilib qo'ysangiz, eski ro'yxat boshiga havola uziladi.",
            "Bo'sh ro'yxatda (`head = None`) ham xuddi shu 2 qator kod `new_node -> None` zanjirini hosil qiladi.",
          ],
          ru: [
            "Если сначала выполнить `head = new_node`, ссылка на старый список пропадёт.",
            "Даже для пустого списка (`head = None`) те же 2 строки корректно создадут `new_node -> None`.",
          ],
          en: [
            "If you reassign `head = new_node` first, you overwrite the only reference to the existing list.",
            "Even for an empty list (`head = None`), the exact same two assignments create `new_node -> None`.",
          ],
        },
        pythonCode: {
          title: {
            uz: "Boshiga qo'shish — O(1)",
            ru: "Вставка в голову — O(1)",
            en: "Insert at head — O(1)",
          },
          code: `def insert_head(head, val):
    new_node = ListNode(val)
    new_node.next = head
    head = new_node
    return head`,
          caption: {
            uz: "Hech qanday elementni surish kerak emas — O(1).",
            ru: "Никакие элементы не сдвигаются — чистое O(1).",
            en: "No elements are shifted — pure O(1) pointer update.",
          },
        },
      },
      {
        id: "insert-tail",
        heading: {
          uz: "4. Oxiriga qo'shish (Insert at Tail)",
          ru: "4. Вставка в конец (Insert at Tail)",
          en: "4. Insertion at the Tail",
        },
        summary: {
          uz: "Agar `tail` ko'rsatkichi saqlanmagan bo'lsa, `curr.next is not None` bo'lguncha oxirgi tugungacha yurib, so'ng `curr.next = new_node` ulaymiz.",
          ru: "Без отдельного указателя `tail` идём до узла, где `curr.next is None`, и присваиваем `curr.next = new_node`.",
          en: "Without a stored `tail` pointer, walk `curr` until `curr.next is None` (the last node), then set `curr.next = new_node`. Handle the empty list (`head is None`) separately.",
        },
        paragraphs: {
          uz: [
            "E'tibor bering: shart `while curr:` emas, balki `while curr.next:` bo'lishi kerak! Chunki biz oxirgi tugunning o'zida to'xtashimiz lozim.",
            "Agar ro'yxat boshida bo'sh (`head is None`) bo'lsa, yangi tugunning o'zi yangi `head` ga aylanadi.",
          ],
          ru: [
            "Обратите внимание: условие цикла `while curr.next is not None`, а не `while curr`, чтобы остановиться именно на последнем узле.",
            "Если список пуст (`head is None`), новый узел сразу становится `head`.",
          ],
          en: [
            "Notice the loop condition is `while curr.next is not None`, not `while curr is not None`, so `curr` stops ON the tail node instead of walking past it into `None`.",
            "If `head is None`, `new_node` becomes the new `head` immediately.",
          ],
        },
        pythonCode: {
          title: {
            uz: "Oxiriga qo'shish — O(n) (`tail` siz)",
            ru: "Вставка в хвост — O(n) без `tail`",
            en: "Insert at tail — O(n) without a tail pointer",
          },
          code: `def insert_tail(head, val):
    new_node = ListNode(val)
    if head is None:
        return new_node
    curr = head
    while curr.next is not None:
        curr = curr.next
    curr.next = new_node
    return head`,
          caption: {
            uz: "Agar ro'yxatda doimiy `tail` ko'rsatkichi yuritilsa, oxiriga qo'shish O(1) bo'ladi.",
            ru: "Если поддерживать указатель `tail`, вставка в конец становится O(1).",
            en: "Maintaining a `tail` reference turns tail insertion into O(1).",
          },
        },
      },
      {
        id: "insert-after",
        heading: {
          uz: "5. Berilgan tugundan keyin qo'shish",
          ru: "5. Вставка после заданного узла",
          en: "5. Insertion After a Given Node",
        },
        summary: {
          uz: "`prev_node` tuguni ma'lum bo'lsa, O(1) da yangi tugun joylashtiramiz: avval `new_node.next = prev_node.next`, keyin `prev_node.next = new_node`.",
          ru: "Имея ссылку на `prev_node`, вставляем узел за O(1): сначала `new_node.next = prev_node.next`, затем `prev_node.next = new_node`.",
          en: "Given a reference to `prev_node`, splicing in `new_node` takes O(1): first connect `new_node.next = prev_node.next`, then update `prev_node.next = new_node`.",
        },
        paragraphs: {
          uz: [
            "Agar avval `prev_node.next = new_node` yozsangiz, `prev_node.next` endi `new_node` ga teng bo'lib qoladi va keyingi qatorda `new_node.next = new_node` (cheksiz sikl!) hosil bo'ladi.",
            "Shuningdek, `prev_node` oxirgi tugun bo'lsa ham `prev_node.next` (`None`) avtomatik ravishda `new_node.next` ga o'tadi.",
          ],
          ru: [
            "Если поменять строки местами, `prev_node.next` уже будет равен `new_node`, и следующая строка создаст петлю `new_node.next = new_node`, потеряв хвост.",
            "Если `prev_node` был последним узлом, `new_node.next` автоматически получит `None`.",
          ],
          en: [
            "Swapping the two lines makes `new_node.next` point to itself and detaches every node after `prev_node`.",
            "If `prev_node` was the tail, `prev_node.next` is `None`, so `new_node.next` cleanly becomes `None`.",
          ],
        },
        pythonCode: {
          title: {
            uz: "Ma'lum tugundan keyin qo'shish — O(1) qayta ulash",
            ru: "Вставка после известного узла — O(1)",
            en: "Insert after a known node — O(1) splice",
          },
          code: `def insert_after(prev_node, val):
    if prev_node is None:
        return
    new_node = ListNode(val)
    new_node.next = prev_node.next
    prev_node.next = new_node`,
          caption: {
            uz: "Agar `prev_node` ni qiymat bo'yicha topish kerak bo'lsa, oldin O(n) qidiruv bajariladi.",
            ru: "Если `prev_node` нужно сначала найти по значению, поиск займёт O(n).",
            en: "Note: if you must first search for `prev_node`, finding it takes O(n).",
          },
        },
      },
      {
        id: "deletion",
        heading: {
          uz: "6. Tugunni o'chirish (Deletion)",
          ru: "6. Удаление узла (Deletion)",
          en: "6. Deletion of a Node",
        },
        summary: {
          uz: "O'chiriladigan tugunning oldingi tuguni (`prev`) ni topib, `prev.next = curr.next` orqali uni zanjirdan chetlab o'tamiz. Bosh tugun (`head`) uchun `return head.next` ishlatiladi.",
          ru: "Находим предшественника `prev` и перешагиваем через удаляемый узел: `prev.next = curr.next`. Для головы списка возвращаем `head.next`.",
          en: "Locate the predecessor `prev` of the target node `curr`, then bypass `curr` with `prev.next = curr.next`. If deleting the head node, simply advance `head = head.next`.",
        },
        paragraphs: {
          uz: [
            "Nega `prev` kerak? Chunki bir yo'nalishli ro'yxatda tugun orqaga (`prev` ga) qaray olmaydi.",
            "3 ta chegara holatini doimo tekshiring: (1) ro'yxat bo'sh (`head is None`), (2) birinchi tugun o'chirilmoqda (`head.val == target`), (3) qiymat topilmadi (`curr is None`).",
          ],
          ru: [
            "Почему нужен `prev`? В односвязном списке узел не знает своего предшественника.",
            "Всегда проверяйте 3 граничных случая: (1) пустой список, (2) удаление первого узла (`head.val == target`), (3) значение не найдено.",
          ],
          en: [
            "Why do we track `prev`? Because a singly linked node has no backward pointer to its predecessor.",
            "Always guard 3 edge cases: (1) empty list (`head is None`), (2) deleting `head` itself (`head.val == target`), and (3) `target` not present.",
          ],
        },
        pythonCode: {
          title: {
            uz: "Qiymat bo'yicha birinchi uchragan tugunni o'chirish",
            ru: "Удаление первого узла с заданным значением",
            en: "Delete first node matching target",
          },
          code: `def delete_value(head, target):
    if head is None:
        return None
    if head.val == target:
        return head.next

    prev = head
    curr = head.next
    while curr is not None:
        if curr.val == target:
            prev.next = curr.next
            return head
        prev = curr
        curr = curr.next
    return head`,
          caption: {
            uz: "`prev.next = curr.next` bajarilganda `curr` ga boshqa havola qolmaydi va Python uni xotiradan tozalaydi.",
            ru: "После `prev.next = curr.next` узел `curr` выпадает из цепочки и освобождается сборщиком мусора.",
            en: "Once `prev.next = curr.next` runs, `curr` is bypassed and Python's garbage collector reclaims it.",
          },
        },
      },
    ],
  },
  complexity: {
    heading: {
      uz: "C. Vaqt va xotira murakkabligi tahlili",
      ru: "C. Анализ сложности по времени и памяти",
      en: "C. Time & Space Complexity Analysis",
    },
    subtitle: {
      uz: "Bog'langan ro'yxatning kuchli va zaif tomonlari ko'rsatkich orqali ulash vs tugunni qidirib topish farqidan kelib chiqadi.",
      ru: "Сильные и слабые стороны связного списка объясняются разницей между переключением ссылки и поиском нужного узла.",
      en: "Linked list performance comes down to separating pointer rewiring from node discovery.",
    },
    caveatTitle: {
      uz: "Muhim aniqlik: tugunni topishning o'zi O(n) vaqt olishi mumkin",
      ru: "Важное уточнение: поиск самого узла часто требует O(n)",
      en: "Key Clarification: Finding the Node May Itself Require O(n)",
    },
    caveatBody: {
      uz: "Intervyularda tez-tez chalg'ituvchi savol beriladi: «O'rtada qo'shish/o'chirish O(1) mi?» Javob: ko'rsatkichni ulash/uzishning o'zi O(1), lekin agar sizda o'sha tugunga (yoki o'chirish uchun uning oldingi `prev` tuguniga) tayyor havola bo'lmasa, ungacha yetib borish O(n) vaqt oladi.",
      ru: "Частая ошибка на собеседованиях: считать вставку/удаление в середине всегда O(1). Само переключение ссылки занимает O(1), но если у вас нет готового указателя на нужный узел (или на предшественника `prev` при удалении), поиск позиции займёт O(n).",
      en: "A classic misconception is calling mid-list insert or delete 'always O(1)'. The pointer splice itself is O(1), but if you are given only a value or index instead of a node reference (or its predecessor `prev` for deletion), walking to that position first takes O(n) time.",
    },
    spaceSummary: {
      uz: "Xotira murakkabligi: `n` ta elementni saqlash O(n) xotira egallaydi (qo'shimcha ravishda har tugunda `next` havolasi uchun joy). Yurish, qo'shish va o'chirish amallarining qo'shimcha ishchi xotirasi esa O(1) — faqat `curr`, `prev`, `new_node` kabi sanoqli ko'rsatkichlar ishlatiladi.",
      ru: "Память: хранение `n` узлов занимает O(n) (плюс место под ссылки `next` в каждом узле). Дополнительная рабочая память для обхода, вставки и удаления — O(1), так как используются лишь несколько указателей (`curr`, `prev`, `new_node`).",
      en: "Space complexity: storing `n` nodes takes O(n) space (including one `next` pointer per node, or two for doubly linked). Auxiliary working space for traversal, insertion, and deletion is O(1) — just a fixed handful of pointer variables.",
    },
    rows: [
      {
        operation: {
          uz: "Indeks bo'yicha murojaat (`k`-element)",
          ru: "Доступ по индексу (`k`-й элемент)",
          en: "Access by index (`k`-th node)",
        },
        singlyLinked: "O(n)",
        dynamicArray: "O(1)",
        note: {
          uz: "`head` dan boshlab `k` qadam yurish shart",
          ru: "Нужно пройти `k` шагов от `head`",
          en: "Must walk `k` hops from `head`",
        },
      },
      {
        operation: {
          uz: "Qiymat bo'yicha qidirish",
          ru: "Поиск по значению",
          en: "Search by value",
        },
        singlyLinked: "O(n)",
        dynamicArray: "O(n)",
        note: {
          uz: "Chiziqli tekshiruv (saralangan ro'yxatda ham ikkilik qidiruv ishlamaydi)",
          ru: "Линейный проход (бинарный поиск недоступен)",
          en: "Linear scan (no O(log n) binary search)",
        },
      },
      {
        operation: {
          uz: "Boshiga qo'shish (`head`)",
          ru: "Вставка в начало (`head`)",
          en: "Insert at head",
        },
        singlyLinked: "O(1)",
        dynamicArray: "O(n)",
        note: {
          uz: "Faqat `new_node.next` va `head` yangilanadi",
          ru: "Обновляются только `new_node.next` и `head`",
          en: "Only updates `new_node.next` and `head`",
        },
      },
      {
        operation: {
          uz: "Oxiriga qo'shish (`tail` ko'rsatkichi bilan)",
          ru: "Вставка в конец (с указателем `tail`)",
          en: "Insert at tail (with `tail` pointer)",
        },
        singlyLinked: "O(1)",
        dynamicArray: "O(1)*",
        note: {
          uz: "Massivda amortizatsiyalangan O(1); `tail` siz ro'yxatda esa O(n)",
          ru: "В массиве амортизировано O(1); в списке без `tail` — O(n)",
          en: "Array is amortized O(1); linked list without `tail` is O(n)",
        },
      },
      {
        operation: {
          uz: "Ma'lum tugundan keyin qo'shish",
          ru: "Вставка после известного узла",
          en: "Insert after known node",
        },
        singlyLinked: "O(1)",
        dynamicArray: "O(n)",
        note: {
          uz: "Tugun havolasi tayyor bo'lsa O(1); avval topish kerak bo'lsa O(n)",
          ru: "O(1) при наличии ссылки на узел; иначе O(n) на поиск",
          en: "O(1) given node reference; O(n) if searching first",
        },
      },
      {
        operation: {
          uz: "Bosh tugunni o'chirish (`head`)",
          ru: "Удаление первого узла (`head`)",
          en: "Delete at head",
        },
        singlyLinked: "O(1)",
        dynamicArray: "O(n)",
        note: {
          uz: "`head = head.next` — elementlar surilmaydi",
          ru: "`head = head.next` — без сдвига элементов",
          en: "`head = head.next` with zero element shifts",
        },
      },
      {
        operation: {
          uz: "Oldingi tuguni (`prev`) ma'lum bo'lgan tugunni o'chirish",
          ru: "Удаление при известном предшественнике (`prev`)",
          en: "Delete when predecessor (`prev`) is known",
        },
        singlyLinked: "O(1)",
        dynamicArray: "O(n)",
        note: {
          uz: "`prev.next = curr.next` (agar faqat `curr` berilgan bo'lsa bir yo'nalishli ro'yxatda `prev` ni topish O(n))",
          ru: "`prev.next = curr.next` (если известен только `curr`, поиск `prev` в односвязном списке — O(n))",
          en: "`prev.next = curr.next` (finding `prev` in a singly linked list still takes O(n) if only a value is given; doubly linked lists delete a known node in O(1))",
        },
      },
    ],
  },
  tradeoffs: {
    heading: {
      uz: "D. Amaliy murosalar: qachon qaysi birini tanlash kerak?",
      ru: "D. Практические компромиссы: что и когда выбирать?",
      en: "D. Practical Trade-Offs: Linked Lists vs Arrays",
    },
    whenLinkedListTitle: {
      uz: "Bog'langan ro'yxat foydali bo'ladigan holatlar",
      ru: "Когда полезен связный список",
      en: "When Linked Lists Are Useful",
    },
    whenLinkedList: {
      uz: [
        "Ro'yxat boshidan tez-tez qo'shish va o'chirish kerak bo'lganda (O(1), siljitishsiz).",
        "Stek, navbat (FIFO) yoki ikki tomonlama navbat (`collections.deque` kabi) qurilayotganda.",
        "LRU kesh (Hash Map + Doubly Linked List): tugunni O(1) da o'chirib boshiga ko'chirish uchun.",
        "Oldindan o'lcham noma'lum bo'lib, elementlar orasiga ma'lum havolalar bo'yicha ko'p ulash/ajratish bajarilganda.",
      ],
      ru: [
        "Частые вставки и удаления в начале списка за O(1) без сдвига остальных элементов.",
        "Реализация очередей (FIFO), стеков и двусторонних очередей.",
        "LRU-кеш (Хеш-таблица + Двусвязный список) для удаления и перемещения узла в начало за O(1).",
        "Сценарии, где нужно соединять или разрезать цепочки по готовым ссылкам на узлы.",
      ],
      en: [
        "Frequent insertions or deletions at the front of the sequence in O(1) without shifting.",
        "Implementing stacks, FIFO queues, or custom pointer-based structures.",
        "Building an LRU cache (Hash Map + Doubly Linked List) to promote or evict known nodes in O(1).",
        "Splitting or splicing chains when you already hold references to the affected nodes.",
      ],
    },
    whenArrayTitle: {
      uz: "Massiv / Python `list` afzal bo'ladigan holatlar",
      ru: "Когда лучше массив / Python `list`",
      en: "When Arrays or Dynamic Arrays Are Better",
    },
    whenArray: {
      uz: [
        "Indeks orqali tezkor murojaat (`nums[i]`) va ikkilik qidiruv kerak bo'lganda.",
        "CPU keshi samaradorligi (cache locality): ketma-ket xotira iteratsiyada odatda ancha tezroq ishlaydi.",
        "Xotirani tejash muhim bo'lganda (har bir tugunda `next` ko'rsatkichi uchun ortiqcha bayt sarflanmaydi).",
        "Kundalik Python kodlarining 90% ida standart `list` (yoki oxir/bosh uchun `deque`) oddiyroq va tezroq.",
      ],
      ru: [
        "Когда нужен быстрый доступ по индексу `nums[i]` или бинарный поиск.",
        "Высокая локальность кеша процессора (cache locality): обход непрерывной памяти на практике заметно быстрее.",
        "Когда важно экономить память и не тратить место на указатели `next` в каждом элементе.",
        "В большинстве повседневных задач на Python встроенный `list` (или `deque` для очереди) быстрее и проще.",
      ],
      en: [
        "When you need O(1) random indexing (`nums[i]`) or binary search over sorted elements.",
        "CPU cache locality: scanning contiguous memory is dramatically faster in hardware than chasing pointers.",
        "Lower memory overhead since no per-node `next` pointer is stored.",
        "In everyday Python code, built-in `list` (or `collections.deque` for queues) is simpler and faster.",
      ],
    },
  },
  quiz: [
    {
      id: "q-insert-order",
      prompt: {
        uz: "`prev_node` dan keyin `new_node` ni qo'shishda nima uchun avval `new_node.next = prev_node.next` yozish shart?",
        ru: "Почему при вставке `new_node` после `prev_node` сначала нужно выполнить `new_node.next = prev_node.next`?",
        en: "Why must `new_node.next = prev_node.next` run BEFORE `prev_node.next = new_node` when inserting after `prev_node`?",
      },
      options: [
        {
          uz: "Aks holda `prev_node.next` ustiga yozilib, ro'yxatning qolgan qismiga havola yo'qoladi.",
          ru: "Иначе ссылка `prev_node.next` перезапишется и остаток списка будет потерян.",
          en: "Otherwise `prev_node.next` is overwritten first, losing the reference to the rest of the chain.",
        },
        {
          uz: "Python sintaksisi `new_node.next` ni birinchi qatorda talab qiladi.",
          ru: "Синтаксис Python требует задавать `new_node.next` первой строкой.",
          en: "Python syntax requires `new_node.next` to be assigned on the first line.",
        },
        {
          uz: "Bu amalni O(n) dan O(log n) ga tezlashtiradi.",
          ru: "Это ускоряет операцию с O(n) до O(log n).",
          en: "It speeds up the splice from O(n) to O(log n).",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`prev_node.next` — keyingi tugunlarga olib boruvchi yagona ko'prik. Avval `new_node.next` ga saqlanmasa, keyingi qatorda `new_node.next = new_node` sikli yuzaga keladi.",
        ru: "`prev_node.next` — единственный мостик к остатку списка. Без предварительного сохранения вы потеряете хвост и получите цикл.",
        en: "`prev_node.next` is your only link to the remaining nodes. Overwriting it first detaches the tail and creates a self-loop.",
      },
    },
    {
      id: "q-index-vs-head",
      prompt: {
        uz: "`n` ta tugunli bir yo'nalishli ro'yxatda boshiga qo'shish va `k`-indeksni o'qish vaqt murakkabligi qanday?",
        ru: "Какова временная сложность вставки в голову и чтения `k`-го элемента в односвязном списке из `n` узлов?",
        en: "In a singly linked list of `n` nodes, what are the time complexities of inserting at `head` vs accessing index `k`?",
      },
      options: [
        {
          uz: "Ikkalasi ham O(1)",
          ru: "Обе операции за O(1)",
          en: "Both are O(1)",
        },
        {
          uz: "Boshiga qo'shish O(1), `k`-indeksni o'qish O(n)",
          ru: "Вставка в голову O(1), чтение `k`-го элемента O(n)",
          en: "Insert at head is O(1); access by index `k` is O(n)",
        },
        {
          uz: "Boshiga qo'shish O(n), `k`-indeksni o'qish O(1)",
          ru: "Вставка в голову O(n), чтение `k`-го элемента O(1)",
          en: "Insert at head is O(n); access by index `k` is O(1)",
        },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Boshiga qo'shishda faqat `new_node.next = head` va `head = new_node` bajariladi (O(1)). Indeks `k` ga yetish uchun esa `head` dan `k` qadam yurish shart (O(n)).",
        ru: "Вставка в голову меняет только два указателя за O(1), а до `k`-го индекса нужно дойти от `head` за O(n).",
        en: "Inserting at `head` updates only two pointers in O(1), while reaching index `k` requires walking from `head` in O(n).",
      },
    },
    {
      id: "q-delete-prev",
      prompt: {
        uz: "O'rtadagi ma'lum qiymatli tugunni bir yo'nalishli ro'yxatdan o'chirish uchun nima kerak?",
        ru: "Что нужно знать, чтобы удалить узел с заданным значением из середины односвязного списка?",
        en: "What do you need in order to delete a middle node with a given value from a singly linked list?",
      },
      options: [
        {
          uz: "Oldingi tugun (`prev`) havolasini topib, `prev.next = curr.next` qilish.",
          ru: "Найти предыдущий узел `prev` и выполнить `prev.next = curr.next`.",
          en: "Find its predecessor `prev` and update `prev.next = curr.next`.",
        },
        {
          uz: "Faqat `curr.val = None` deb belgilash kifoya.",
          ru: "Достаточно просто присвоить `curr.val = None`.",
          en: "Simply setting `curr.val = None` removes the node from the chain.",
        },
        {
          uz: "Oxirgi tugunni o'chirib, boshiga ko'chirish.",
          ru: "Удалить последний узел и перенести его в начало.",
          en: "Delete the tail node and move it to the front.",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Tugunni zanjirdan chiqarish uchun unga ko'rsatib turgan oldingi tugunning `.next` maydonini `curr.next` ga yo'naltirish kerak. Oldingi tugunni topish O(n) vaqt oladi.",
        ru: "Чтобы исключить узел из цепочки, нужно перенаправить `.next` его предшественника на `curr.next`. Поиск предшественника занимает O(n).",
        en: "You must update the predecessor's `.next` to skip over `curr` (`prev.next = curr.next`). Finding `prev` by value takes O(n) traversal.",
      },
    },
    {
      id: "q-tail-stop",
      prompt: {
        uz: "Oxiriga tugun qo'shayotganda sikl sharti `while curr.next is not None:` bo'lishining sababi nima?",
        ru: "Почему при вставке в конец цикл пишется как `while curr.next is not None:`, а не `while curr is not None:`?",
        en: "When inserting at the tail, why is the loop written `while curr.next is not None:` instead of `while curr is not None:`?",
      },
      options: [
        {
          uz: "Chunki `curr` oxirgi tugunning o'zida to'xtashi kerak, shunda `curr.next = new_node` qila olamiz.",
          ru: "Потому что `curr` должен остановиться на последнем узле, чтобы изменить его `curr.next = new_node`.",
          en: "So `curr` stops ON the last node itself, allowing us to set `curr.next = new_node`.",
        },
        {
          uz: "Chunki oxirgi tugun har doim `head` ga teng bo'ladi.",
          ru: "Потому что последний узел всегда совпадает с `head`.",
          en: "Because the last node is always equal to `head`.",
        },
        {
          uz: "Aks holda birinchi tugun o'tib ketiladi.",
          ru: "Иначе первый узел будет пропущен.",
          en: "Otherwise the first node gets skipped.",
        },
      ],
      correctIndex: 0,
      explanation: {
        uz: "Agar `while curr is not None:` ishlatilsa, sikl tugaganda `curr` `None` ga teng bo'lib qoladi va `None.next` ga yozib bo'lmaydi (`AttributeError`).",
        ru: "При `while curr is not None:` после цикла `curr` станет `None`, и попытка обратиться к `curr.next` вызовет `AttributeError`.",
        en: "With `while curr is not None:`, `curr` becomes `None` when the loop finishes, and accessing `None.next` raises an `AttributeError`.",
      },
    },
  ],
};
