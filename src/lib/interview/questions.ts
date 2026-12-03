import type { LocalizedText } from "@/lib/practice/types";
import type { InterviewDifficulty, InterviewTrackId } from "@/lib/interview/tracks";

export interface LocalizedList {
  uz: string[];
  ru: string[];
  en: string[];
}

export interface InterviewQuestion {
  id: string;
  track: InterviewTrackId;
  difficulty: InterviewDifficulty;
  title: LocalizedText;
  expectedAnswer: LocalizedText;
  keyConcepts: LocalizedList;
  commonMistakes: LocalizedList;
  followUps: LocalizedList;
  resourceHref?: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  // 1. Programming Fundamentals (3)
  {
    id: "pf-value-vs-reference",
    track: "fundamentals",
    difficulty: "easy",
    title: {
      uz: "Python da o'zgaruvchilar qiymat bo'yicha uzatiladimi yoki havola bo'yichami?",
      ru: "Как передаются аргументы в Python: по значению или по ссылке?",
      en: "Are arguments in Python passed by value or by reference?",
    },
    expectedAnswer: {
      uz: "Python 'pass-by-object-reference' (obyekt havolasi qiymati) modelidan foydalanadi. Funksiya parametriga obyektga havola nusxasi uzatiladi: agar obyekt o'zgaruvchan (list, dict) bo'lsa, ichki mutatsiyalar tashqarida ko'rinadi; qayta bog'lash (=) esa faqat lokal nomni o'zgartiradi.",
      ru: "Python использует модель передачи ссылки на объект (pass-by-object-reference). Изменяемые объекты (list, dict) можно модифицировать внутри функции, но переприсваивание (=) меняет только локальную ссылку.",
      en: "Python uses pass-by-object-reference. Mutating a mutable argument (like list.append) affects the caller's object, while rebinding the parameter (=) only updates the local reference.",
    },
    keyConcepts: {
      uz: ["Mutable vs Immutable obyektlar", "Aliasing va shallow/deep copy"],
      ru: ["Изменяемые и неизменяемые типы", "Алиасинг и копирование"],
      en: ["Mutable vs. immutable types", "Aliasing and shallow vs. deep copies"],
    },
    commonMistakes: {
      uz: ["Default argument sifatida bo'sh ro'yxat `def f(x=[]):` ishlatish"],
      ru: ["Использование изменяемого значения по умолчанию `def f(x=[]):`"],
      en: ["Using mutable default arguments like `def f(x=[]):`"],
    },
    followUps: {
      uz: ["list.copy() va copy.deepcopy() o'rtasidagi farq nima?"],
      ru: ["В чём разница между list.copy() и copy.deepcopy()?"],
      en: ["What is the difference between list.copy() and copy.deepcopy()?"],
    },
    resourceHref: "/code-viz",
  },
  {
    id: "pf-recursion-vs-iteration",
    track: "fundamentals",
    difficulty: "easy",
    title: {
      uz: "Rekursiya va iteratsiya: qachon qaysi birini tanlash kerak?",
      ru: "Рекурсия и итерация: когда что выбирать?",
      en: "Recursion vs. Iteration: when should you choose each?",
    },
    expectedAnswer: {
      uz: "Rekursiya daraxt va graf kabi ierarxik muammolarda kodni soddalashtiradi, lekin har bir chaqiruv chaqiruvlar stekida O(h) xotira egallaydi (Python da standart limit ~1000). Iteratsiya O(1) qo'shimcha stek xotirasi bilan xavfsizroq.",
      ru: "Рекурсия делает код нагляднее для деревьев и графов, но расходует O(h) памяти стека вызовов (в Python лимит ~1000). Итерация экономит стек (O(1)) и не вызывает StackOverflow.",
      en: "Recursion expresses tree/graph traversals cleanly, but consumes O(h) call-stack frames (Python default recursion limit ~1000). Iteration avoids stack overflow and uses O(1) stack space.",
    },
    keyConcepts: {
      uz: ["Base case (bazaviy holat)", "Call stack chuqurligi"],
      ru: ["Базовый случай", "Глубина стека вызовов"],
      en: ["Base case", "Call-stack depth and stack overflow"],
    },
    commonMistakes: {
      uz: ["Bazaviy holatni unutish yoki chuqur kirishlarda stek to'lishini hisobga olmaslik"],
      ru: ["Отсутствие базового случая или игнорирование лимита глубины стека"],
      en: ["Missing base case or ignoring stack-overflow on deep inputs"],
    },
    followUps: {
      uz: ["Python tail-call optimization (TCO) ni qo'llab-quvvatlaydimi?"],
      ru: ["Поддерживает ли Python оптимизацию хвостовой рекурсии (TCO)?"],
      en: ["Does CPython perform tail-call optimization?"],
    },
    resourceHref: "/code-viz",
  },
  {
    id: "pf-closures-scope",
    track: "fundamentals",
    difficulty: "medium",
    title: {
      uz: "Closure (yopiq funksiya) va LEGB ko'rinish sohasi qanday ishlaydi?",
      ru: "Как работают замыкания (closures) и правило LEGB?",
      en: "How do closures and LEGB scoping work?",
    },
    expectedAnswer: {
      uz: "Closure — tashqi funksiyaning lokal o'zgaruvchilarini u tugagandan keyin ham eslab qoladigan ichki funksiya. Python nomlarni Local → Enclosing → Global → Built-in tartibda qidiradi; enclosing o'zgaruvchini o'zgartirish uchun `nonlocal` kerak.",
      ru: "Замыкание — внутренняя функция, сохраняющая доступ к переменным внешней области после её завершения. Поиск имён идёт по LEGB; для изменения внешней локальной переменной требуется `nonlocal`.",
      en: "A closure is an inner function that retains bindings from its enclosing scope after the outer function returns. Python resolves names via Local → Enclosing → Global → Built-in, requiring `nonlocal` to rebind enclosing variables.",
    },
    keyConcepts: {
      uz: ["LEGB tartibi", "`nonlocal` vs `global`"],
      ru: ["Правило LEGB", "`nonlocal` против `global`"],
      en: ["LEGB lookup order", "`nonlocal` vs. `global`"],
    },
    commonMistakes: {
      uz: ["Siklda lambda yaratganda kech bog'lanish (late binding) xatosi"],
      ru: ["Ошибка позднего связывания (late binding) при создании lambda в цикле"],
      en: ["Late-binding closure bug inside loops"],
    },
    followUps: {
      uz: ["Dekoratorlar closure dan qanday foydalanadi?"],
      ru: ["Как декораторы используют замыкания?"],
      en: ["How do Python decorators rely on closures?"],
    },
    resourceHref: "/code-viz",
  },

  // 2. Data Structures & Algorithms (4)
  {
    id: "dsa-hash-table-collisions",
    track: "dsa",
    difficulty: "medium",
    title: {
      uz: "Xesh-jadvalda to'qnashuvlar (collisions) qanday hal qilinadi va eng yomon holat murakkabligi nima?",
      ru: "Как решаются коллизии в хеш-таблицах и какова худшая сложность?",
      en: "How do hash tables resolve collisions, and what is their worst-case complexity?",
    },
    expectedAnswer: {
      uz: "Asosiy usullar: Separate Chaining (bog'langan ro'yxat/daraxt) va Open Addressing (linear/quadratic probing). O'rtacha qidiruv O(1), lekin barcha kalitlar bir bucket ga tushsa O(N) bo'ladi; load factor oshganda rehashing qilinadi.",
      ru: "Основные способы: метод цепочек (Separate Chaining) и открытая адресация (Open Addressing). В среднем O(1), в худшем случае O(N); при росте load factor выполняется рехеширование.",
      en: "Collisions are handled via Separate Chaining or Open Addressing (e.g., linear probing). Average lookup/insert is O(1), worst-case is O(N) if all keys collide; resizing/rehashing keeps load factor bounded.",
    },
    keyConcepts: {
      uz: ["Load factor va rehashing", "Hashable / immutable kalitlar"],
      ru: ["Load factor и рехеширование", "Хешируемость ключей"],
      en: ["Load factor and rehashing", "Hashable key immutability"],
    },
    commonMistakes: {
      uz: ["Hash table har doim kafolatlangan O(1) deb aytish"],
      ru: ["Утверждение, что хеш-таблица всегда гарантирует O(1) в худшем случае"],
      en: ["Claiming O(1) worst-case instead of O(1) amortized/average"],
    },
    followUps: {
      uz: ["Nima uchun Python dict kaliti list bo'la olmaydi?"],
      ru: ["Почему список не может быть ключом dict в Python?"],
      en: ["Why can't a Python list be used as a dictionary key?"],
    },
    resourceHref: "/practice/two-sum-indices",
  },
  {
    id: "dsa-quicksort-vs-mergesort",
    track: "dsa",
    difficulty: "medium",
    title: {
      uz: "Quick Sort va Merge Sort: xotira, barqarorlik (stability) va eng yomon holat farqlari",
      ru: "Quick Sort и Merge Sort: память, устойчивость и худший случай",
      en: "Quick Sort vs. Merge Sort: memory, stability, and worst-case differences",
    },
    expectedAnswer: {
      uz: "Merge Sort kafolatlangan O(N log N) va barqaror (stable), lekin massivlarda O(N) qo'shimcha xotira talab qiladi. Quick Sort joyida (in-place, O(log N) stek) va keshga do'stona, lekin yomon pivot tanlansa O(N^2) ga tushishi mumkin.",
      ru: "Merge Sort гарантирует O(N log N) и устойчив, но требует O(N) памяти. Quick Sort работает in-place (O(log N) стека) и кэш-дружелюбен, но при плохом pivot деградирует до O(N^2).",
      en: "Merge Sort guarantees O(N log N) and is stable, at the cost of O(N) auxiliary space. Quick Sort is in-place (O(log N) stack) and cache-friendly, but degrades to O(N^2) on poor pivot choices.",
    },
    keyConcepts: {
      uz: ["Divide & Conquer", "Stability va Cache locality"],
      ru: ["Разделяй и властвуй", "Устойчивость и локальность кэша"],
      en: ["Divide and conquer", "Stability and cache locality"],
    },
    commonMistakes: {
      uz: ["Quick Sort ni barqaror (stable) deb hisoblash"],
      ru: ["Ошибочное мнение, что стандартный Quick Sort устойчив"],
      en: ["Assuming standard Quick Sort is stable"],
    },
    followUps: {
      uz: ["Python built-in `sorted()` qaysi algoritmdan foydalanadi? (Timsort)"],
      ru: ["Какой алгоритм использует `sorted()` в Python? (Timsort)"],
      en: ["What algorithm powers Python's built-in `sorted()`? (Timsort)"],
    },
    resourceHref: "/dsa?tab=sorting#visualizer",
  },
  {
    id: "dsa-bfs-vs-dfs",
    track: "dsa",
    difficulty: "medium",
    title: {
      uz: "BFS va DFS o'rtasidagi asosiy farqlar va qo'llanilish sohalari",
      ru: "Ключевые различия между BFS и DFS и области их применения",
      en: "Key differences between BFS and DFS and when to use each",
    },
    expectedAnswer: {
      uz: "BFS navbat (Queue) yordamida qatlamma-qatlam yuradi va vaznsiz graflarda eng qisqa yo'lni kafolatlaydi. DFS stek/rekursiya yordamida chuqur yuradi va sikl aniqlash, topologik saralash hamda backtracking da qulay.",
      ru: "BFS использует очередь и находит кратчайший путь в невзвешенных графах. DFS использует стек/рекурсию и удобен для поиска циклов, топологической сортировки и backtracking.",
      en: "BFS uses a queue to explore level by level and guarantees shortest paths in unweighted graphs. DFS uses a stack/recursion and fits cycle detection, topological sorting, and backtracking.",
    },
    keyConcepts: {
      uz: ["Queue vs Stack", "V + E vaqt murakkabligi", "Visited to'plami"],
      ru: ["Очередь против стека", "Сложность O(V + E)", "Множество visited"],
      en: ["Queue vs. stack", "O(V + E) time", "Visited tracking"],
    },
    commonMistakes: {
      uz: ["Grafda `visited` ni navbatga qo'shishda emas, chiqarishda belgilab qo'yish (dublikatlar)"],
      ru: ["Добавление в `visited` при извлечении из очереди вместо добавления при вставке"],
      en: ["Marking nodes visited on pop instead of push, causing duplicate enqueues"],
    },
    followUps: {
      uz: ["Vaznli graflarda eng qisqa yo'l uchun nima uchun oddiy BFS yetarli emas?"],
      ru: ["Почему обычный BFS не подходит для взвешенных графов?"],
      en: ["Why does standard BFS fail for weighted shortest paths?"],
    },
    resourceHref: "/dsa?tab=pathfinding#visualizer",
  },
  {
    id: "dsa-heap-priority-queue",
    track: "dsa",
    difficulty: "medium",
    title: {
      uz: "Binary Heap qanday ishlaydi va `heapify` nima uchun O(N) vaqt oladi?",
      ru: "Как устроена двоичная куча (Binary Heap) и почему `heapify` работает за O(N)?",
      en: "How does a Binary Heap work, and why is bottom-up `heapify` O(N)?",
    },
    expectedAnswer: {
      uz: "Binary Heap massivda saqlanadigan to'liq ikkilik daraxtdir (`2i+1`, `2i+2`). Push/pop O(log N), min/max ni ko'rish O(1). Bottom-up heapify da barglarning yarmi 0 ta siljish qiladi, shuning uchun yig'indi O(N) bo'ladi.",
      ru: "Бинарная куча — полное бинарное дерево в массиве. Вставка и извлечение — O(log N), минимум/максимум — O(1). Построение снизу вверх (heapify) занимает O(N), так как большинство узлов ближе к листьям.",
      en: "A binary heap is a complete binary tree packed in an array. Push/pop take O(log N) and peek takes O(1). Bottom-up heapify is O(N) because half the nodes are leaves requiring zero swaps and higher levels shrink exponentially.",
    },
    keyConcepts: {
      uz: ["Complete binary tree", "Top-K masalalarida O(N log K)"],
      ru: ["Полное бинарное дерево", "Задачи Top-K за O(N log K)"],
      en: ["Array-backed complete tree", "Top-K in O(N log K)"],
    },
    commonMistakes: {
      uz: ["Heapify murakkabligini O(N log N) deb o'ylash"],
      ru: ["Ошибочная оценка сложности bottom-up heapify как O(N log N)"],
      en: ["Assuming bottom-up heapify takes O(N log N) instead of O(N)"],
    },
    followUps: {
      uz: ["Python `heapq` da max-heap ni qanday hosil qilish mumkin?"],
      ru: ["Как реализовать max-heap с помощью `heapq` в Python?"],
      en: ["How do you implement a max-heap using Python's min-heap `heapq`?"],
    },
    resourceHref: "/dsa",
  },

  // 3. Problem-Solving Patterns (4)
  {
    id: "pat-two-pointers",
    track: "patterns",
    difficulty: "easy",
    title: {
      uz: "Two Pointers naqshi qaysi shartlarda O(N^2) ni O(N) ga tushiradi?",
      ru: "Когда метод двух указателей снижает сложность с O(N^2) до O(N)?",
      en: "When does the Two Pointers pattern reduce O(N^2) to O(N)?",
    },
    expectedAnswer: {
      uz: "Saralangan massivda juftlik izlashda (qarama-qarshi ko'rsatkichlar) yoki bir yo'nalishli fast/slow ko'rsatkichlar bilan joyida filtrlashda (masalan nollarni oxiriga surish) har bir ko'rsatkich ko'pi bilan N qadam yuradi.",
      ru: "При поиске пар в отсортированном массиве (встречные указатели) или при in-place фильтрации (fast/slow), когда каждый указатель проходит массив не более одного раза.",
      en: "When monotonic order lets you discard impossible pairs (converging pointers on sorted data) or partition in-place (fast/slow pointers), each pointer moves at most N steps.",
    },
    keyConcepts: {
      uz: ["Converging vs Fast/Slow pointers", "O(1) qo'shimcha xotira"],
      ru: ["Встречные и быстрый/медленный указатели", "O(1) памяти"],
      en: ["Converging vs. fast/slow pointers", "O(1) auxiliary space"],
    },
    commonMistakes: {
      uz: ["Saralanmagan massivda qarama-qarshi ko'rsatkichlar ishlatish"],
      ru: ["Применение встречных указателей для поиска суммы в неотсортированном массиве"],
      en: ["Using converging sum pointers on unsorted input"],
    },
    followUps: {
      uz: ["3Sum masalasida Two Pointers qanday ishlatiladi?"],
      ru: ["Как Two Pointers применяется в задаче 3Sum?"],
      en: ["How do you extend Two Pointers to 3Sum?"],
    },
    resourceHref: "/practice/move-zeros-end",
  },
  {
    id: "pat-sliding-window",
    track: "patterns",
    difficulty: "medium",
    title: {
      uz: "Fixed va Variable Sliding Window o'rtasidagi farq nima?",
      ru: "В чём разница между фиксированным и переменным скользящим окном?",
      en: "What is the difference between fixed and variable Sliding Window?",
    },
    expectedAnswer: {
      uz: "Fixed window o'lchami K doimiy bo'ladi (har qadamda 1 element qo'shilib, 1 tasi chiqadi). Variable window esa shart buzilganda (masalan takroriy belgi uchraganda) `left` ko'rsatkichini oldinga surib oynani qisqartiradi.",
      ru: "Фиксированное окно имеет постоянный размер K. Переменное окно расширяет правую границу и сдвигает левую при нарушении условия (например, при повторе символа).",
      en: "Fixed windows maintain constant size K. Variable windows expand `right` and advance `left` whenever a constraint is violated (such as duplicate characters).",
    },
    keyConcepts: {
      uz: ["Amortizatsiyalangan O(N)", "Uzluksiz qism massiv/satr"],
      ru: ["Амортизированное время O(N)", "Непрерывные подмассивы/подстроки"],
      en: ["Amortized O(N) time", "Contiguous subarrays/substrings"],
    },
    commonMistakes: {
      uz: ["Manfiy sonlar bo'lgan subarray sum masalasida variable window ishlatish (prefix sum + hash map kerak)"],
      ru: ["Применение скользящего окна к суммам с отрицательными числами"],
      en: ["Using variable sliding window on subarray-sum with negative numbers"],
    },
    followUps: {
      uz: ["Manfiy sonlar bo'lganda `subarray_sum_k` qanday yechiladi?"],
      ru: ["Как решать `subarray_sum_k`, если в массиве есть отрицательные числа?"],
      en: ["How do you solve Subarray Sum Equals K when negatives exist?"],
    },
    resourceHref: "/practice/longest-unique-substring",
  },
  {
    id: "pat-binary-search-invariant",
    track: "patterns",
    difficulty: "medium",
    title: {
      uz: "Binary Search da off-by-one xatolaridan qanday qochish mumkin?",
      ru: "Как избежать ошибок границ (off-by-one) в бинарном поиске?",
      en: "How do you avoid off-by-one errors in Binary Search?",
    },
    expectedAnswer: {
      uz: "Aniq invariant tanlang: `[lo, hi]` yopiq oraliqda `while lo <= hi` va `hi = mid - 1` ishlatiladi; `[lo, hi)` yarim-ochiq oraliqda (lower bound) `while lo < hi` va `hi = mid` ishlatiladi. Shuningdek, monotonlik sharti aniq bo'lishi kerak.",
      ru: "Зафиксируйте инвариант: для закрытого интервала `[lo, hi]` используйте `while lo <= hi` и `hi = mid - 1`; для полуоткрытого `[lo, hi)` (lower bound) — `while lo < hi` и `hi = mid`.",
      en: "Pick one loop invariant and stick to it: closed `[lo, hi]` uses `while lo <= hi` with `hi = mid - 1`; half-open `[lo, hi)` (lower bound) uses `while lo < hi` with `hi = mid`.",
    },
    keyConcepts: {
      uz: ["Loop invariant", "Lower bound vs Exact match"],
      ru: ["Инвариант цикла", "Lower bound и точный поиск"],
      en: ["Loop invariant", "Lower bound vs. exact match"],
    },
    commonMistakes: {
      uz: ["`lo < hi` bilan `hi = mid - 1` ni aralashtirib yuborish"],
      ru: ["Смешивание `while lo < hi` с `hi = mid - 1`"],
      en: ["Mixing `while lo < hi` with `hi = mid - 1`"],
    },
    followUps: {
      uz: ["Binary Search on Answer usuli qachon ishlatiladi?"],
      ru: ["Когда применяется бинарный поиск по ответу?"],
      en: ["When is Binary Search on the Answer space useful?"],
    },
    resourceHref: "/practice/lower-bound-insert",
  },
  {
    id: "pat-dp-memo-vs-tab",
    track: "patterns",
    difficulty: "hard",
    title: {
      uz: "Dinamik dasturlashda Top-Down (Memoization) va Bottom-Up (Tabulation) farqlari",
      ru: "Top-Down (мемоизация) и Bottom-Up (табуляция) в ДП",
      en: "Top-Down (Memoization) vs. Bottom-Up (Tabulation) in Dynamic Programming",
    },
    expectedAnswer: {
      uz: "Top-Down rekursiya + kesh orqali faqat kerakli holatlarni hisoblaydi, lekin stek chuqurligi bilan cheklangan. Bottom-Up iterativ jadval to'ldiradi, stek sarfi yo'q va ko'pincha xotirani O(1) yoki 1D massivgacha siqish mumkin.",
      ru: "Top-Down вычисляет только достижимые состояния через рекурсию и кэш, но ограничен стеком. Bottom-Up заполняет таблицу итеративно и часто позволяет сжать память.",
      en: "Top-Down computes only reachable states via recursion + cache, but uses call-stack space. Bottom-Up fills states iteratively, avoids stack limits, and often enables space compression.",
    },
    keyConcepts: {
      uz: ["Optimal substructure", "Overlapping subproblems", "State transition"],
      ru: ["Оптимальная подструктура", "Перекрывающиеся подзадачи", "Переход состояний"],
      en: ["Optimal substructure", "Overlapping subproblems", "State transition"],
    },
    commonMistakes: {
      uz: ["Greedy ishlaydigan joyda keraksiz DP yoki aksincha (Coin Change da greedy xatosi)"],
      ru: ["Использование жадного алгоритма там, где нужен ДП (например, размен монет)"],
      en: ["Using greedy where DP is required (e.g., arbitrary coin denominations)"],
    },
    followUps: {
      uz: ["Coin Change masalasida xotirani qanday kamaytirish mumkin?"],
      ru: ["Какая асимптотика по памяти у задачи Coin Change?"],
      en: ["What is the space complexity of 1D Coin Change?"],
    },
    resourceHref: "/practice/coin-change-min",
  },

  // 4. Object-Oriented Programming (3)
  {
    id: "oop-solid-principles",
    track: "oop",
    difficulty: "medium",
    title: {
      uz: "SOLID tamoyillari va ularning amaliy foydasi nimada?",
      ru: "Принципы SOLID и их практическая ценность",
      en: "What are the SOLID principles and why do they matter in practice?",
    },
    expectedAnswer: {
      uz: "Single Responsibility (bitta mas'uliyat), Open/Closed (kengaytirishga ochiq, o'zgartirishga yopiq), Liskov Substitution (voris ota klass o'rnini bosa olishi), Interface Segregation (kichik aniq interfeyslar) va Dependency Inversion (abstraksiyaga bog'lanish).",
      ru: "S — одна ответственность, O — открытость для расширения и закрытость для изменения, L — подстановка Лисков, I — разделение интерфейсов, D — инверсия зависимостей (зависимость от абстракций).",
      en: "Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion keep modules decoupled, testable, and safe to extend without rewriting core logic.",
    },
    keyConcepts: {
      uz: ["Dependency Injection", "Liskov Substitution shartlari"],
      ru: ["Внедрение зависимостей", "Контракт Лисков"],
      en: ["Dependency inversion", "Behavioral subtyping"],
    },
    commonMistakes: {
      uz: ["Har bir kichik klass uchun keraksiz 5 ta interfeys yaratish"],
      ru: ["Слепое дробление кода на лишние абстракции ради галочки"],
      en: ["Creating unnecessary interfaces for a single concrete implementation"],
    },
    followUps: {
      uz: ["Dependency Inversion unit test yozishni qanday osonlashtiradi?"],
      ru: ["Как Dependency Inversion упрощает написание unit-тестов?"],
      en: ["How does Dependency Inversion simplify unit testing?"],
    },
  },
  {
    id: "oop-composition-vs-inheritance",
    track: "oop",
    difficulty: "easy",
    title: {
      uz: "Nima uchun ko'pincha 'Composition over Inheritance' tavsiya qilinadi?",
      ru: "Почему часто рекомендуют предпочитать композицию наследованию?",
      en: "Why is 'Composition over Inheritance' generally preferred?",
    },
    expectedAnswer: {
      uz: "Meros olish (inheritance) ota va bola klasslarni qattiq bog'laydi va chuqur ierarxiyani mo'rt qiladi. Kompozitsiya ('has-a') kichik komponentlarni dinamik almashtirish va qayta ishlatish imkonini beradi.",
      ru: "Наследование жёстко связывает классы и усложняет глубокие иерархии. Композиция позволяет гибко собирать и подменять поведение во время выполнения.",
      en: "Inheritance tightly couples subclasses to parent implementation details and creates fragile hierarchies. Composition ('has-a') lets you assemble and swap small behaviors flexibly.",
    },
    keyConcepts: {
      uz: ["Is-a vs Has-a", "Fragile base class muammosi"],
      ru: ["Is-a против Has-a", "Проблема хрупкого базового класса"],
      en: ["Is-a vs. has-a", "Fragile base class problem"],
    },
    commonMistakes: {
      uz: ["Faqat kodni qayta ishlatish uchun mantiqan bog'liq bo'lmagan klassdan meros olish"],
      ru: ["Использование наследования только ради переиспользования кода"],
      en: ["Inheriting solely for code reuse when no true subtype relationship exists"],
    },
    followUps: {
      uz: ["Strategy design pattern kompozitsiyadan qanday foydalanadi?"],
      ru: ["Как паттерн Strategy использует композицию?"],
      en: ["How does the Strategy pattern leverage composition?"],
    },
  },
  {
    id: "oop-abstract-vs-interface",
    track: "oop",
    difficulty: "easy",
    title: {
      uz: "Abstrakt klass (ABC) va Interfeys (Protocol) o'rtasidagi farq",
      ru: "Разница между абстрактным классом и интерфейсом (Protocol)",
      en: "Abstract Class vs. Interface / Protocol: how do they differ?",
    },
    expectedAnswer: {
      uz: "Abstrakt klass umumiy holat (fields) va qisman tayyor metodlarni saqlashi mumkin. Interfeys/Protocol esa faqat kontrakt (metodlar imzosi) ni belgilaydi va bir nechta kontraktni amalga oshirishga imkon beradi.",
      ru: "Абстрактный класс может содержать состояние и базовую реализацию методов. Интерфейс (или Protocol в Python) задаёт только контракт поведения.",
      en: "An abstract class can hold shared state and partial method implementations. An interface (or Python Protocol) defines a behavioral contract without state.",
    },
    keyConcepts: {
      uz: ["Nominal vs Structural typing (Python Protocol)", "Kontrakt va holat"],
      ru: ["Номинативная и структурная типизация (Protocol)", "Контракт"],
      en: ["Nominal vs. structural typing (Protocol)", "Shared state vs. pure contract"],
    },
    commonMistakes: {
      uz: ["Python da `abc.ABC` va `typing.Protocol` farqini bilmaslik"],
      ru: ["Незнание разницы между `abc.ABC` и `typing.Protocol` в Python"],
      en: ["Confusing explicit inheritance (`ABC`) with structural subtyping (`Protocol`)"],
    },
    followUps: {
      uz: ["Duck typing va Protocol qanday bog'liq?"],
      ru: ["Как связаны duck typing и Protocol?"],
      en: ["How does `typing.Protocol` formalize duck typing?"],
    },
  },

  // 5. Databases & SQL (4)
  {
    id: "db-btree-index",
    track: "databases",
    difficulty: "medium",
    title: {
      uz: "PostgreSQL da B-Tree indeksi qanday ishlaydi va qachon sekinlashtiradi?",
      ru: "Как работает B-Tree индекс в PostgreSQL и когда он замедляет систему?",
      en: "How does a B-Tree index work in PostgreSQL, and when does it hurt performance?",
    },
    expectedAnswer: {
      uz: "B-Tree saralangan muvozanatli daraxt bo'lib, tenglik (=) va diapazon (<, >, BETWEEN) qidiruvlarini O(log N) da bajaradi. Lekin har bir INSERT/UPDATE/DELETE indeksni ham yangilaydi, shuning uchun keraksiz indekslar yozishni sekinlashtiradi va disk joyini egallaydi.",
      ru: "B-Tree хранит ключи в сбалансированном отсортированном дереве, ускоряя поиск (=, <, >, BETWEEN) до O(log N). Но каждый INSERT/UPDATE/DELETE обновляет все индексы таблицы, замедляя запись.",
      en: "A B-Tree keeps keys sorted in a balanced tree for O(log N) equality and range queries. However, every INSERT/UPDATE/DELETE must update each index, slowing writes and increasing storage.",
    },
    keyConcepts: {
      uz: ["Composite index chap-prefiks qoidasi", "Read vs Write trade-off"],
      ru: ["Правило левого префикса составного индекса", "Баланс чтения и записи"],
      en: ["Composite index leftmost-prefix rule", "Read vs. write trade-off"],
    },
    commonMistakes: {
      uz: ["Har bir ustunga alohida indeks qo'shib yuborish"],
      ru: ["Создание индексов на каждый столбец без анализа запросов"],
      en: ["Indexing every column blindly without analyzing query patterns"],
    },
    followUps: {
      uz: ["`(user_id, created_at)` indeksidan faqat `created_at` bo'yicha qidiruvda foydalanish mumkinmi?"],
      ru: ["Поможет ли индекс `(user_id, created_at)` при фильтрации только по `created_at`?"],
      en: ["Can a `(user_id, created_at)` index efficiently serve a filter on `created_at` alone?"],
    },
    resourceHref: "/system-design",
  },
  {
    id: "db-acid-isolation",
    track: "databases",
    difficulty: "medium",
    title: {
      uz: "ACID xossalari va Read Committed vs Serializable izolyatsiya darajalari",
      ru: "Свойства ACID и уровни изоляции Read Committed vs Serializable",
      en: "ACID properties and Read Committed vs. Serializable isolation",
    },
    expectedAnswer: {
      uz: "ACID: Atomicity (hammasi yoki hech biri), Consistency (cheklovlar saqlanishi), Isolation (parallel tranzaksiyalar ta'siri), Durability (commit dan keyin saqlanish). Read Committed dirty read ni oldini oladi; Serializable esa barcha anomaliyalarni (phantom/write skew) bloklaydi, lekin ko'proq retry/lock talab qiladi.",
      ru: "ACID: атомарность, согласованность, изоляция и долговечность. Read Committed защищает от dirty read, а Serializable полностью исключает аномалии (включая write skew), ценой возможных конфликтов и повторов.",
      en: "ACID ensures Atomicity, Consistency, Isolation, and Durability. Read Committed prevents dirty reads, while Serializable prevents all anomalies (including write skew) at the cost of higher contention/retries.",
    },
    keyConcepts: {
      uz: ["Dirty read, Non-repeatable read, Phantom read", "MVCC"],
      ru: ["Dirty/Non-repeatable/Phantom reads", "MVCC"],
      en: ["Dirty/non-repeatable/phantom reads", "MVCC"],
    },
    commonMistakes: {
      uz: ["ACID dagi Consistency ni CAP teoremasidagi Consistency bilan adashtirish"],
      ru: ["Путаница между Consistency в ACID и Consistency в теореме CAP"],
      en: ["Confusing ACID Consistency (invariants) with CAP Consistency (linearizability)"],
    },
    followUps: {
      uz: ["PostgreSQL da `SELECT ... FOR UPDATE` qachon ishlatiladi?"],
      ru: ["Когда в PostgreSQL применяют `SELECT ... FOR UPDATE`?"],
      en: ["When would you use `SELECT ... FOR UPDATE` in PostgreSQL?"],
    },
    resourceHref: "/system-design",
  },
  {
    id: "db-sql-vs-nosql",
    track: "databases",
    difficulty: "easy",
    title: {
      uz: "SQL (PostgreSQL) va NoSQL (Redis/MongoDB/Cassandra) qachon tanlanadi?",
      ru: "Когда выбирать SQL (PostgreSQL), а когда NoSQL?",
      en: "When should you choose SQL vs. NoSQL?",
    },
    expectedAnswer: {
      uz: "SQL murakkab bog'lanishlar (JOIN), qat'iy sxema va ACID tranzaksiyalar kerak bo'lganda tanlanadi. NoSQL esa juda katta yozish oqimi, oddiy key-value/hujjat kirishi yoki gorizontal sharding birlamchi bo'lganda qulay.",
      ru: "SQL выбирают при сложных связях, строгой схеме и ACID-транзакциях. NoSQL — для сверхвысокой нагрузки на запись, простых key-value/документных запросов и встроенного шардирования.",
      en: "Choose SQL for relational integrity, joins, and ACID transactions. Choose NoSQL for simple key-value/document access patterns, extreme write throughput, or built-in horizontal partitioning.",
    },
    keyConcepts: {
      uz: ["Schema-on-write vs Schema-on-read", "Access pattern birlamchiligi"],
      ru: ["Строгая схема vs гибкая схема", "Паттерны доступа"],
      en: ["Schema rigidity", "Query/access-pattern driven choice"],
    },
    commonMistakes: {
      uz: ["SQL gorizontal kengaymaydi deb o'ylash (read replicas va sharding mavjud)"],
      ru: ["Миф о том, что SQL совсем не масштабируется горизонтально"],
      en: ["Claiming SQL cannot scale (ignoring read replicas and partitioning)"],
    },
    followUps: {
      uz: ["PostgreSQL `JSONB` ustuni qachon foydali bo'ladi?"],
      ru: ["Когда в PostgreSQL полезен тип `JSONB`?"],
      en: ["When is PostgreSQL's `JSONB` a good middle ground?"],
    },
  },
  {
    id: "db-n-plus-one",
    track: "databases",
    difficulty: "easy",
    title: {
      uz: "N+1 Query muammosi nima va uni qanday bartaraf etiladi?",
      ru: "Что такое проблема N+1 запросов и как её исправить?",
      en: "What is the N+1 query problem and how do you fix it?",
    },
    expectedAnswer: {
      uz: "N ta asosiy yozuvni olish uchun 1 ta so'rov, so'ngra har bir yozuvning bog'liq ma'lumoti uchun alohida N ta so'rov yuborish. Yechim: JOIN, `WHERE id IN (...)` (batch loading) yoki ORM eager loading.",
      ru: "1 запрос для списка из N объектов и затем N отдельных запросов для их связей. Решение: JOIN, пакетная загрузка `WHERE id IN (...)` или eager loading.",
      en: "Fetching N parent rows in 1 query and then issuing N separate queries for each child relation. Fix it with SQL JOINs, batched `WHERE id IN (...)` queries, or eager loading.",
    },
    keyConcepts: {
      uz: ["Network round-trips", "JOIN / Batching / DataLoader"],
      ru: ["Сетевые обращения", "JOIN и батчинг"],
      en: ["Round-trip amplification", "JOINs and batching"],
    },
    commonMistakes: {
      uz: ["Sikl ichida DB chaqiruvini sezmaslik"],
      ru: ["Выполнение SQL-запросов внутри цикла приложения"],
      en: ["Calling ORM lazy relations inside a loop"],
    },
    followUps: {
      uz: ["GraphQL da N+1 muammosi qanday hal qilinadi?"],
      ru: ["Как решают N+1 в GraphQL (DataLoader)?"],
      en: ["How does DataLoader solve N+1 in GraphQL?"],
    },
  },

  // 6. Operating Systems (3)
  {
    id: "os-process-vs-thread",
    track: "os",
    difficulty: "easy",
    title: {
      uz: "Process va Thread o'rtasidagi farq nima?",
      ru: "В чём разница между процессом (Process) и потоком (Thread)?",
      en: "What is the difference between a Process and a Thread?",
    },
    expectedAnswer: {
      uz: "Process — izolyatsiyalangan virtual xotira fazosiga ega mustaqil dastur nusxasi. Thread — bitta process ichidagi bajarilish birligi; thread lar heap va fayl deskriptorlarini baham ko'radi, lekin o'z steki va registrlariga ega.",
      ru: "Процесс имеет собственное изолированное адресное пространство. Поток выполняется внутри процесса, разделяя с другими потоками heap и дескрипторы, но имея свой стек и регистры.",
      en: "A process has an isolated virtual address space, whereas threads share a process's heap and file descriptors while keeping private stacks and registers. Inter-thread communication is fast but requires synchronization.",
    },
    keyConcepts: {
      uz: ["Xotira izolyatsiyasi vs umumiy heap", "Context switch narxi"],
      ru: ["Изоляция памяти vs общий heap", "Цена переключения контекста"],
      en: ["Address-space isolation", "Context-switch overhead"],
    },
    commonMistakes: {
      uz: ["Thread lar o'z xotira fazosiga ega deb adashtirish"],
      ru: ["Утверждение, что у потоков полностью изолированная память"],
      en: ["Confusing private thread stacks with process-level memory isolation"],
    },
    followUps: {
      uz: ["Python dagi GIL CPU-bound thread larga qanday ta'sir qiladi?"],
      ru: ["Как GIL в Python влияет на CPU-bound потоки?"],
      en: ["How does Python's GIL affect CPU-bound threads vs. `multiprocessing`?"],
    },
  },
  {
    id: "os-deadlock",
    track: "os",
    difficulty: "medium",
    title: {
      uz: "Deadlock yuzaga kelishi uchun qaysi 4 ta shart zarur va uni qanday oldini olish mumkin?",
      ru: "Какие 4 условия необходимы для Deadlock и как его предотвратить?",
      en: "What are the 4 Coffman conditions for Deadlock, and how do you prevent it?",
    },
    expectedAnswer: {
      uz: "4 shart (Coffman): Mutual Exclusion, Hold and Wait, No Preemption, Circular Wait. Amalda eng ko'p qo'llaniladigan oldini olish usuli — qulflarni (locks) har doim bir xil global tartibda olish (Circular Wait ni buzish) va timeout ishlatish.",
      ru: "4 условия Коффмана: взаимное исключение, удержание и ожидание, невытесняемость, циклическое ожидание. Самый практичный способ предотвращения — строгий глобальный порядок захвата блокировок.",
      en: "Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. In practice, acquiring locks in a consistent global order breaks Circular Wait, and lock timeouts help recover.",
    },
    keyConcepts: {
      uz: ["Coffman shartlari", "Lock ordering"],
      ru: ["Условия Коффмана", "Упорядочивание блокировок"],
      en: ["Coffman conditions", "Consistent lock ordering"],
    },
    commonMistakes: {
      uz: ["Deadlock va Race Condition tushunchalarini aralashtirish"],
      ru: ["Смешивание понятий Deadlock и Race Condition"],
      en: ["Confusing deadlock (mutual waiting) with a race condition"],
    },
    followUps: {
      uz: ["Deadlock va Livelock o'rtasidagi farq nima?"],
      ru: ["Чем Deadlock отличается от Livelock?"],
      en: ["How does livelock differ from deadlock?"],
    },
  },
  {
    id: "os-virtual-memory",
    track: "os",
    difficulty: "medium",
    title: {
      uz: "Virtual xotira (Virtual Memory) va Page Fault qanday ishlaydi?",
      ru: "Как работает виртуальная память и что такое Page Fault?",
      en: "How does Virtual Memory work, and what is a Page Fault?",
    },
    expectedAnswer: {
      uz: "OS har bir process ga uzluksiz ko'rinadigan virtual manzillar beradi va MMU/Page Table (hamda TLB kesh) orqali fizik RAM sahifalariga xaritalaydi. Agar sahifa RAM da bo'lmasa Page Fault yuz beradi va OS uni diskdan yuklaydi (yoki ruxsatsiz kirishda SIGSEGV beradi).",
      ru: "ОС выделяет процессу виртуальное адресное пространство, которое отображается в физические страницы RAM через Page Table и TLB. При отсутствии страницы в RAM возникает Page Fault и ОС подгружает её с диска.",
      en: "The OS gives each process a virtual address space mapped to physical frames via Page Tables and the TLB. Accessing an unmapped/swapped page triggers a Page Fault handled by the kernel.",
    },
    keyConcepts: {
      uz: ["Page Table va TLB", "Xotira himoyasi va izolyatsiya"],
      ru: ["Таблица страниц и TLB", "Защита памяти"],
      en: ["Page tables and TLB", "Memory isolation"],
    },
    commonMistakes: {
      uz: ["Page Fault ni har doim dastur xatosi (crash) deb o'ylash"],
      ru: ["Мнение, что любой Page Fault означает аварийное завершение программы"],
      en: ["Thinking every page fault is a crash (minor/major faults are normal OS paging)"],
    },
    followUps: {
      uz: ["Thrashing (swap ga haddan tashqari yuklama) qachon yuz beradi?"],
      ru: ["Когда возникает thrashing (чрезмерный свопинг)?"],
      en: ["What causes thrashing?"],
    },
  },

  // 7. Computer Networks (3)
  {
    id: "net-tcp-vs-udp",
    track: "networks",
    difficulty: "easy",
    title: {
      uz: "TCP va UDP: ishonchlilik, tartib va kechikish bo'yicha farqlar",
      ru: "TCP и UDP: надёжность, порядок доставки и задержка",
      en: "TCP vs. UDP: reliability, ordering, and latency trade-offs",
    },
    expectedAnswer: {
      uz: "TCP 3-way handshake, ACK, qayta uzatish (retransmission) va congestion control orqali ishonchli va tartibli oqim beradi. UDP ulanishsiz va yengil — paketlar yo'qolishi mumkin, lekin Head-of-Line blocking yo'q (video qo'ng'iroq, o'yinlar, DNS, QUIC).",
      ru: "TCP гарантирует доставку и порядок через 3-way handshake, подтверждения и повторную отправку. UDP легче и без установки соединения — возможны потери, но нет задержек Head-of-Line (стриминг, игры, DNS, QUIC).",
      en: "TCP guarantees ordered, reliable delivery via 3-way handshake, ACKs, and congestion control. UDP is connectionless with minimal overhead and no head-of-line blocking, ideal for real-time media, games, DNS, and QUIC.",
    },
    keyConcepts: {
      uz: ["3-way handshake", "Head-of-line blocking"],
      ru: ["Трёхстороннее рукопожатие", "Head-of-line blocking"],
      en: ["3-way handshake", "Head-of-line blocking"],
    },
    commonMistakes: {
      uz: ["HTTP/3 ham TCP ustida ishlaydi deb o'ylash (u UDP/QUIC ustida)"],
      ru: ["Утверждение, что HTTP/3 работает поверх TCP (он использует QUIC/UDP)"],
      en: ["Assuming HTTP/3 uses TCP (it runs over QUIC/UDP)"],
    },
    followUps: {
      uz: ["QUIC protokoli TCP va UDP ning qaysi muammolarini hal qiladi?"],
      ru: ["Какие проблемы решает протокол QUIC поверх UDP?"],
      en: ["How does QUIC combine UDP speed with reliability?"],
    },
  },
  {
    id: "net-https-tls",
    track: "networks",
    difficulty: "medium",
    title: {
      uz: "HTTPS qanday ishlaydi: asimmetrik va simmetrik shifrlash roli",
      ru: "Как работает HTTPS: роль асимметричного и симметричного шифрования",
      en: "How does HTTPS work: asymmetric handshake vs. symmetric encryption?",
    },
    expectedAnswer: {
      uz: "TLS handshake davomida server sertifikati tekshiriladi va asimmetrik kriptografiya (ECDHE/RSA) yordamida umumiy sessiya kaliti kelishib olinadi. So'ng barcha HTTP ma'lumotlar tezroq bo'lgan simmetrik shifrlash (AES-GCM/ChaCha20) bilan uzatiladi.",
      ru: "Во время TLS handshake проверяется сертификат сервера и с помощью асимметричной криптографии согласуется общий сеансовый ключ. Далее весь трафик шифруется быстрым симметричным шифром (AES-GCM).",
      en: "During the TLS handshake, the client verifies the server certificate and uses asymmetric cryptography to negotiate a shared session key. Bulk HTTP traffic is then encrypted with fast symmetric encryption (AES-GCM).",
    },
    keyConcepts: {
      uz: ["CA va sertifikat zanjiri", "Forward secrecy (ECDHE)"],
      ru: ["Цепочка сертификатов CA", "Forward secrecy"],
      en: ["Certificate Authority verification", "Forward secrecy"],
    },
    commonMistakes: {
      uz: ["Butun HTTPS trafiki RSA bilan shifrlanadi deb aytish"],
      ru: ["Мнение, что весь трафик HTTPS шифруется асимметричным ключом"],
      en: ["Thinking the entire payload is encrypted with asymmetric RSA"],
    },
    followUps: {
      uz: ["TLS 1.3 handshake ni nechta RTT ga qisqartirdi?"],
      ru: ["За сколько RTT выполняется handshake в TLS 1.3?"],
      en: ["How many round-trips does a TLS 1.3 handshake take?"],
    },
  },
  {
    id: "net-dns-resolution",
    track: "networks",
    difficulty: "easy",
    title: {
      uz: "Brauzerda URL terilganda DNS qidiruvi qanday kechadi?",
      ru: "Как происходит разрешение DNS при вводе URL в браузере?",
      en: "How does DNS resolution work when you enter a URL?",
    },
    expectedAnswer: {
      uz: "Avval brauzer va OS keshlari tekshiriladi, so'ng Recursive Resolver → Root server → TLD (.uz/.com) → Authoritative Name Server dan IP manzil olinadi va TTL muddatigacha keshlanadi.",
      ru: "Сначала проверяются кэши браузера и ОС, затем запрос идёт к рекурсивному резолверу → Root → TLD → Authoritative-серверу, после чего IP кэшируется на время TTL.",
      en: "Browser/OS caches are checked first; on a miss, a recursive resolver queries Root → TLD → Authoritative nameservers and caches the IP record according to its TTL.",
    },
    keyConcepts: {
      uz: ["A/AAAA/CNAME yozuvlari", "TTL keshlash"],
      ru: ["Записи A/AAAA/CNAME", "Кэширование по TTL"],
      en: ["A/AAAA/CNAME records", "TTL caching"],
    },
    commonMistakes: {
      uz: ["DNS har doim TCP ishlatadi deb o'ylash (odatda UDP 53, katta javoblar/DoH da TCP/HTTPS)"],
      ru: ["Мнение, что DNS работает исключительно по TCP"],
      en: ["Ignoring TTL propagation delays during IP cutovers"],
    },
    followUps: {
      uz: ["Blue-green deploy oldidan DNS TTL ni nima uchun kamaytirishadi?"],
      ru: ["Зачем снижают DNS TTL перед переключением серверов?"],
      en: ["Why lower DNS TTL before a server migration?"],
    },
  },

  // 8. System Design (3)
  {
    id: "sd-caching-strategies",
    track: "systemDesign",
    difficulty: "medium",
    title: {
      uz: "Cache-Aside va Write-Through keshlash strategiyalari va Cache Stampede",
      ru: "Стратегии Cache-Aside и Write-Through и проблема Cache Stampede",
      en: "Cache-Aside vs. Write-Through caching and preventing Cache Stampede",
    },
    expectedAnswer: {
      uz: "Cache-Aside da ilova avval keshni tekshiradi, miss bo'lsa DB dan o'qib keshga yozadi. Write-Through har yozishda kesh va DB ni sinxron yangilaydi. Mashhur kalit muddati tugaganda yuzlab so'rovlar birdan DB ga tushishi (Cache Stampede) mutex/singleflight yoki jittered TTL bilan yumshatiladi.",
      ru: "В Cache-Aside приложение само читает из БД при промахе и кладёт в кэш. Write-Through синхронно обновляет и кэш, и БД. Cache Stampede при истечении горячего ключа решают через singleflight/lock или случайный разброс TTL.",
      en: "In Cache-Aside, the app checks cache first and populates on miss. Write-Through updates cache and DB synchronously. Cache stampede on hot-key expiry is mitigated using singleflight locks or jittered TTLs.",
    },
    keyConcepts: {
      uz: ["Cache hit ratio", "Eviction (LRU/LFU)", "Singleflight / TTL jitter"],
      ru: ["Hit ratio", "Вытеснение LRU/LFU", "Singleflight / TTL jitter"],
      en: ["Hit ratio", "LRU/LFU eviction", "Singleflight & TTL jitter"],
    },
    commonMistakes: {
      uz: ["Keshni birlamchi ishonchli saqlash (source of truth) deb hisoblash"],
      ru: ["Отношение к кэшу как к надёжному источнику истины"],
      en: ["Treating an in-memory cache as the primary source of truth"],
    },
    followUps: {
      uz: ["DB yangilanganda keshni yangilash yaxshimi yoki o'chirish (invalidate)?"],
      ru: ["При изменении в БД лучше обновлять кэш или инвалидировать ключ?"],
      en: ["When mutating DB state, is it safer to update or delete/invalidate the cache key?"],
    },
    resourceHref: "/system-design",
  },
  {
    id: "sd-rate-limiting",
    track: "systemDesign",
    difficulty: "medium",
    title: {
      uz: "API Rate Limiter uchun Token Bucket va Sliding Window taqqoslovi",
      ru: "Token Bucket против Sliding Window для Rate Limiting API",
      en: "Token Bucket vs. Sliding Window for API Rate Limiting",
    },
    expectedAnswer: {
      uz: "Token Bucket qisqa trafik cho'qqilariga (burst) ruxsat beradi va xotirada juda ixcham (Redis da 2 ta qiymat). Fixed Window chegara daqiqalarida 2x yuklama o'tkazib yuborishi mumkin; Sliding Window Log/Counter esa aniqroq cheklov beradi.",
      ru: "Token Bucket допускает кратковременные всплески (burst) и компактен по памяти. Fixed Window может пропустить двойную нагрузку на стыке окон, а Sliding Window сглаживает границу.",
      en: "Token Bucket allows controlled bursts with tiny per-user state. Fixed Window counters can allow 2x bursts across window boundaries, whereas Sliding Window smooths boundary spikes.",
    },
    keyConcepts: {
      uz: ["HTTP 429 Too Many Requests", "Redis atomik operatsiyalar (Lua)"],
      ru: ["HTTP 429 Too Many Requests", "Атомарность в Redis (Lua)"],
      en: ["HTTP 429 responses", "Atomic Redis Lua scripts"],
    },
    commonMistakes: {
      uz: ["Bir nechta API serverda limitni lokal RAM da saqlash"],
      ru: ["Хранение счётчиков лимита в локальной памяти каждого API-сервера"],
      en: ["Storing rate-limit counters in local process RAM across multiple API nodes"],
    },
    followUps: {
      uz: ["Rate limiter ishdan chiqsa fail-open yoki fail-closed qaysi biri tanlanadi?"],
      ru: ["Что выбрать при сбое rate limiter: fail-open или fail-closed?"],
      en: ["Should an API gateway fail-open or fail-closed if the rate-limit store is unreachable?"],
    },
    resourceHref: "/system-design",
  },
  {
    id: "sd-cap-theorem",
    track: "systemDesign",
    difficulty: "hard",
    title: {
      uz: "CAP teoremasi: nima uchun tarmoq bo'linishida (P) C yoki A tanlanadi?",
      ru: "Теорема CAP: выбор между C и A при разделении сети (P)",
      en: "CAP Theorem: why must a distributed store choose C or A during a partition?",
    },
    expectedAnswer: {
      uz: "Taqsimlangan tizimda tarmoq bo'linishi (Partition) muqarrar sodir bo'ladi. Bo'linish paytida tugunlar o'zaro aloqa qila olmasa, tizim yo eskirgan ma'lumot xavfi bilan javob berishi (AP — Availability), yo izchillikni saqlash uchun yozish/o'qishni rad etishi (CP — Consistency) kerak.",
      ru: "Сетевые разделения (P) неизбежны. Когда узлы не видят друг друга, система либо отвечает потенциально устаревшими данными (AP), либо отклоняет запросы ради строгой согласованности (CP).",
      en: "Network partitions (P) are unavoidable in distributed systems. When nodes cannot communicate, the system must either serve potentially stale data to stay available (AP) or reject/block requests to preserve linearizability (CP).",
    },
    keyConcepts: {
      uz: ["CP vs AP", "Oddiy paytda latency vs consistency (PACELC)"],
      ru: ["CP против AP", "Модель PACELC"],
      en: ["CP vs. AP under partitions", "PACELC latency trade-off when healthy"],
    },
    commonMistakes: {
      uz: ["3 tadan istalgan 2 tasini tanlash mumkin, ya'ni P ni o'chirsa bo'ladi deb o'ylash"],
      ru: ["Мнение, что можно просто отказаться от P в распределённой системе"],
      en: ["Claiming you can build a CA distributed system over an unreliable network"],
    },
    followUps: {
      uz: ["To'lov tizimi uchun CP yoki AP qaysi biri afzal?"],
      ru: ["Что предпочтительнее для платёжной системы: CP или AP?"],
      en: ["Would a bank ledger typically lean CP or AP?"],
    },
    resourceHref: "/system-design",
  },

  // 9. Behavioral Interviews (3)
  {
    id: "beh-star-framework",
    track: "behavioral",
    difficulty: "easy",
    title: {
      uz: "STAR usuli bilan texnik qiyinchilik haqidagi savolga qanday javob beriladi?",
      ru: "Как отвечать на поведенческие вопросы по методу STAR?",
      en: "How do you structure a behavioral answer using the STAR framework?",
    },
    expectedAnswer: {
      uz: "Situation (vaziyat va kontekst, 15%), Task (sizning vazifangiz, 15%), Action (aniq siz qilgan texnik harakatlar — 'men' shaklida, 50%), Result (o'lchanadigan natija va xulosa, 20%).",
      ru: "Situation (контекст), Task (ваша задача), Action (конкретные ваши действия — фокус на 'я', ~50% ответа), Result (измеримый итог и выводы).",
      en: "Situation (brief context), Task (your responsibility), Action (specific technical steps you personally took—focus on 'I', ~50% of the answer), and Result (outcome and lessons learned).",
    },
    keyConcepts: {
      uz: ["Shaxsiy hissa ('I' vs 'We')", "Aniq natija va saboq"],
      ru: ["Личный вклад ('я' вместо 'мы')", "Конкретный результат"],
      en: ["Personal ownership ('I' vs. 'we')", "Concrete outcome"],
    },
    commonMistakes: {
      uz: ["Kontekstni 3 daqiqa gapirib, o'z harakatlarini umumiy qoldirish"],
      ru: ["Слишком долгое описание контекста без конкретных личных действий"],
      en: ["Spending too long on background and skipping personal technical actions"],
    },
    followUps: {
      uz: ["O'sha muammoni bugun qaytadan hal qilsangiz, nimani o'zgartirardingiz?"],
      ru: ["Что бы вы сделали иначе, столкнувшись с той же проблемой сегодня?"],
      en: ["What would you do differently if you faced that situation again?"],
    },
  },
  {
    id: "beh-disagreement",
    track: "behavioral",
    difficulty: "medium",
    title: {
      uz: "Jamoada texnik qaror bo'yicha kelishmovchilik bo'lganda qanday yo'l tutasiz?",
      ru: "Как вы решаете технические разногласия в команде?",
      en: "Tell me about a time you disagreed with a teammate on a technical decision.",
    },
    expectedAnswer: {
      uz: "Shaxsiyatga emas, talablar va o'lchanadigan mezonlarga (kechikish, murakkablik, qo'llab-quvvatlash narxi) tayaning. Ikkala variantning murosalarini yozib chiqing, kichik prototip/benchmark qiling va jamoa qaror qabul qilgach uni qo'llab-quvvatlang ('disagree and commit').",
      ru: "Опирайтесь на критерии и компромиссы (задержка, сложность поддержки), а не на вкусы. Сравните варианты или сделайте короткий прототип, а после принятия решения поддержите его.",
      en: "Anchor the discussion in objective trade-offs (latency, maintainability, delivery speed), listen to the other perspective, prototype if needed, and once a team decision is made, align and execute.",
    },
    keyConcepts: {
      uz: ["Dalillarga asoslangan muhokama", "Disagree and commit"],
      ru: ["Аргументация через компромиссы", "Disagree and commit"],
      en: ["Objective trade-off framing", "Disagree and commit"],
    },
    commonMistakes: {
      uz: ["Hamkasbni ayblash yoki o'zini har doim haq bo'lgan qilib ko'rsatish"],
      ru: ["Обвинение коллег или позиция 'я один был прав'"],
      en: ["Blaming teammates or framing yourself as infallible"],
    },
    followUps: {
      uz: ["Sizning taklifingiz rad etilgan holatda qanday reaksiya qildingiz?"],
      ru: ["Как вы реагируете, если команда выбирает не ваш вариант?"],
      en: ["How did you handle a case where your proposal was not chosen?"],
    },
  },
  {
    id: "beh-production-bug",
    track: "behavioral",
    difficulty: "medium",
    title: {
      uz: "Jiddiy xato (bug) yoki uzilishni qanday tekshirib hal qilgansiz?",
      ru: "Расскажите о сложном баге или инциденте, который вы расследовали.",
      en: "Describe a difficult bug or incident you debugged and resolved.",
    },
    expectedAnswer: {
      uz: "Muammoni takrorlash (reproduce) → loglar va metrikalar orqali doirani toraytirish → xavfsiz tuzatish/rollback → takrorlanmasligi uchun avtomatik test yoki tekshiruv (postmortem) qo'shish.",
      ru: "Воспроизведение проблемы → сужение причины по логам и метрикам → безопасный фикс или откат → добавление регрессионного теста для предотвращения повтора.",
      en: "Reproduce reliably → narrow the blast radius with logs/metrics → ship a safe fix or rollback → add an automated regression test so it cannot recur.",
    },
    keyConcepts: {
      uz: ["Root-cause analysis", "Regressiya testi qo'shish"],
      ru: ["Поиск первопричины", "Регрессионное тестирование"],
      en: ["Systematic root-cause isolation", "Regression prevention"],
    },
    commonMistakes: {
      uz: ["Sababini tushunmasdan taxminiy tuzatishlar kiritish"],
      ru: ["Хаотичные правки вслепую без воспроизведения ошибки"],
      en: ["Making blind changes without isolating the root cause"],
    },
    followUps: {
      uz: ["Xato qayta takrorlanmasligi uchun qanday avtomatik tekshiruv qo'shdingiz?"],
      ru: ["Какую проверку вы добавили, чтобы баг не вернулся?"],
      en: ["What automated check did you add afterward?"],
    },
  },
];
