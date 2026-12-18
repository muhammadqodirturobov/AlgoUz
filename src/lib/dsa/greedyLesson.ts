import type { LocalizedText } from "../practice/types";

export interface GreedyConceptCard {
  id: string;
  title: LocalizedText;
  leftSide: LocalizedText;
  rightSide: LocalizedText;
}

export interface GreedyPatternRow {
  problem: LocalizedText;
  rule: LocalizedText;
  time: string;
  space: string;
}

export interface GreedyCodeSnippet {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  code: string;
}

export interface GreedyExercise {
  id: string;
  title: LocalizedText;
  code: string;
  reasoningSteps: { uz: string[]; ru: string[]; en: string[] };
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface GreedyQuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface GreedyLessonContent {
  slug: string;
  estimatedMinutes: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  objectives: { uz: string[]; ru: string[]; en: string[] };
  whyItMatters: LocalizedText;
  fundamentals: {
    heading: LocalizedText;
    lead: LocalizedText;
    concepts: GreedyConceptCard[];
    failureTitle: LocalizedText;
    failureBody: LocalizedText;
    applicationsHeading: LocalizedText;
    applications: Array<{ title: LocalizedText; modelNote: LocalizedText }>;
  };
  algorithms: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    patternRows: GreedyPatternRow[];
    commonMistakesTitle: LocalizedText;
    commonMistakes: Array<{ title: LocalizedText; fix: LocalizedText }>;
    snippets: GreedyCodeSnippet[];
  };
  complexity: {
    heading: LocalizedText;
    subtitle: LocalizedText;
    summaryNote: LocalizedText;
  };
  hints: LocalizedText[];
  exercises: GreedyExercise[];
  quiz: GreedyQuizQuestion[];
}

export const GREEDY_LESSON: GreedyLessonContent = {
  slug: "greedy-algorithms",
  estimatedMinutes: 45,
  title: {
    uz: "Ochko'z algoritmlar (Greedy Algorithms)",
    ru: "Жадные алгоритмы (Greedy Algorithms)",
    en: "Greedy Algorithms",
  },
  subtitle: {
    uz: "Ochko'z tanlov xossasi, oraliqlarni rejalashtirish (Activity Selection), kasrli ryukzak, ishlar jadvali, Huffman kodlash va DP bilan farqi.",
    ru: "Жадный выбор, расписание интервалов, дробный рюкзак, планирование задач, коды Хаффмана и границы применимости.",
    en: "Master greedy-choice property, optimal substructure, activity selection, fractional knapsack, job sequencing, Huffman coding intuition, and when greedy fails.",
  },
  objectives: {
    uz: [
      "Ochko'z (greedy) strategiya qanday ishlashini va ikki asosiy shartni (greedy-choice property + optimal substructure) tushunish.",
      "Activity Selection (`end` bo'yicha saralash), Fractional Knapsack (`value/weight`) va Job Sequencing (`profit` + `deadline`) algoritmlarini qo'llash.",
      "Huffman kodlashning min-heap orqali chastotalarni birlashtirish g'oyasini bilish.",
      "Greedy qachon XATO qilishini (masalan 0/1 Knapsack vs Kasrli ryukzak) aniq misol bilan farqlash.",
    ],
    ru: [
      "Понимать идею жадного выбора и два ключевых свойства: свойство жадного выбора и оптимальную подструктуру.",
      "Применять выбор заявок (сортировка по `end`), дробный рюкзак (`value/weight`) и планирование работ (Job Sequencing).",
      "Понимать концепцию кодирования Хаффмана через min-кучу.",
      "Отличать задачи, где жадность работает, от задач, где она ошибается (дробный vs 0/1 рюкзак).",
    ],
    en: [
      "Explain the greedy-choice property and optimal substructure behind locally optimal decisions.",
      "Solve Activity Selection (sort by finish time), Fractional Knapsack (sort by value-to-weight ratio), and Job Sequencing.",
      "Understand Huffman coding conceptually as repeated min-heap merging of lowest-frequency symbols.",
      "Recognize when greedy fails — especially 0/1 Knapsack and non-canonical coin denominations — where Dynamic Programming is required.",
    ],
  },
  whyItMatters: {
    uz: "To'g'ri saralash mezonini topsangiz, ochko'z algoritmlar ko'pincha murakkab DP yechimlari o'rniga `O(n log n)` vaqtda va `O(1)/O(n)` xotirada ishlaydi.",
    ru: "Если задача обладает свойством жадного выбора, правильная сортировка заменяет тяжёлый перебор на быстрое решение за `O(n log n)`.",
    en: "When a problem satisfies the greedy-choice property, choosing the right sorting invariant delivers fast `O(n log n)` solutions instead of `O(n²)` or exponential DP.",
  },
  fundamentals: {
    heading: {
      uz: "A. Ochko'z strategiya, Asosiy xossalar va Klassik masalalar",
      ru: "A. Стратегия жадного выбора и классические задачи",
      en: "A. Greedy Strategy, Properties & Classic Patterns",
    },
    lead: {
      uz: "Ochko'z algoritm har bir qadamda orqaga qaramasdan hozirgi eng foydali (lokal optimal) tanlovni qiladi. Bu faqat ikki shart bajarilgandagina global optimal yechim beradi.",
      ru: "Жадный алгоритм на каждом шаге делает локально лучший выбор без пересмотра прошлых решений — это ведёт к глобальному оптимуму только при двух условиях.",
      en: "A greedy algorithm locks in the best immediate step without backtracking. That works globally ONLY when two structural properties hold.",
    },
    concepts: [
      {
        id: "greedy-properties",
        title: {
          uz: "Ochko'z tanlov xossasi va Optimal osttuzilma",
          ru: "Свойство жадного выбора и оптимальная подструктура",
          en: "Greedy-Choice Property & Optimal Substructure",
        },
        leftSide: {
          uz: "Greedy-choice property: har bir qadamdagi eng yaxshi lokal tanlov albatta qandaydir global optimal yechimning bir qismi bo'la oladi.",
          ru: "Свойство жадного выбора: первый локально лучший выбор обязательно входит хотя бы в одно глобально оптимальное решение.",
          en: "Greedy-choice property: you can prove there is an optimal global solution starting with your locally best pick.",
        },
        rightSide: {
          uz: "Optimal substructure: tanlov qilingandan keyin qolgan kichik masala ham o'zining optimal yechimi bilan umumiy javobni beradi.",
          ru: "Оптимальная подструктура: после фиксации выбора оставшаяся подзадача решается тем же способом.",
          en: "Optimal substructure: after committing that choice, solving the smaller remaining subproblem independently completes the global optimum.",
        },
      },
      {
        id: "activity-selection",
        title: {
          uz: "Oraliqlarni tanlash (Activity Selection)",
          ru: "Выбор заявок / интервалов (Activity Selection)",
          en: "Activity Selection / Interval Scheduling",
        },
        leftSide: {
          uz: "Maqsad: kesishmaydigan eng ko'p oraliqni tanlash. Qaysi tartibda tanlaymiz? Boshlanish (`start`) yoki uzunlik emas — ENG ERTA TUGASH (`end`) bo'yicha saralang!",
          ru: "Задача: выбрать максимум непересекающихся интервалов. Сортировать нужно по времени ОКОНЧАНИЯ (`end`), а не старта или длительности!",
          en: "Maximize non-overlapping intervals. Always sort by earliest END time (`end`), never start time or shortest duration!",
        },
        rightSide: {
          uz: "Nima uchun `end`? Qancha erta tugasa, keyingi barcha tadbirlar uchun shuncha ko'p bo'sh vaqt qoladi. Keyingi `start >= last_end` bo'lganlar qabul qilinadi (`O(n log n)`).",
          ru: "Чем раньше завершится выбранный интервал, тем больше свободного времени останется для следующих (`start >= last_end`).",
          en: "Finishing earlier maximizes remaining time for future intervals. Accept an interval whenever `start >= last_end` (`O(n log n)`).",
        },
      },
      {
        id: "fractional-vs-jobs",
        title: {
          uz: "Kasrli Ryukzak va Ishlar Jadvali (Job Sequencing)",
          ru: "Дробный рюкзак и планирование работ (Job Sequencing)",
          en: "Fractional Knapsack & Job Sequencing",
        },
        leftSide: {
          uz: "Fractional Knapsack: buyumlarni bo'lish mumkin! Birlik og'irlik qiymati `value / weight` bo'yicha kamayish tartibida saralab, sig'im to'lguncha olamiz (oxirgisini qism sifatida).",
          ru: "Дробный рюкзак: предметы можно делить! Сортируем по убыванию `value / weight` и берём целиком, а последний подходящий — дробью.",
          en: "Fractional Knapsack splits items! Sort by `value / weight` descending, pack whole items while capacity allows, then take a fraction of the last.",
        },
        rightSide: {
          uz: "Job Sequencing: foyda (`profit`) bo'yicha saralab, har bir ishni `deadline` idan oshmagan ENG OXIRGI bo'sh vaqt katagiga qo'ying (shunda ertaroq joylar boshqa ishlar uchun saqlanadi).",
          ru: "Job Sequencing: сортируем по убыванию `profit` и ставим каждую задачу в ПОСЛЕДНИЙ свободный слот `<= deadline`.",
          en: "Job Sequencing sorts jobs by descending `profit` and schedules each in the LATEST free slot `<= deadline` to preserve earlier slots.",
        },
      },
      {
        id: "huffman-overview",
        title: {
          uz: "Huffman kodlash (Umumiy tushuncha)",
          ru: "Кодирование Хаффмана (Концепция)",
          en: "Huffman Coding (Conceptual Overview)",
        },
        leftSide: {
          uz: "Faylni siqishda ko'p uchraydigan harflarga qisqa bit kod, kam uchraydiganlariga uzun kod beriladi (prefiks-free kod, `gzip`/`zip` asosi).",
          ru: "Для сжатия без потерь частым символам дают короткие двоичные коды, а редким — длинные (префиксный код).",
          en: "Lossless compression assigns shorter bit codes to frequent characters and longer prefix-free codes to rare ones.",
        },
        rightSide: {
          uz: "Min-heap da har doim eng kam chastotali 2 tugun chiqarilib bitta ota tugunga birlashtiriladi (`f1 + f2`) va yana heapga solinadi — jami `O(n log n)`.",
          ru: "В min-куче на каждом шаге объединяются 2 узла с наименьшими частотами (`f1 + f2`) — за `O(n log n)` строится оптимальное дерево.",
          en: "A binary min-heap repeatedly extracts the two lowest-frequency nodes, merges them with sum `f1 + f2`, and pushes back in `O(n log n)`.",
        },
      },
    ],
    failureTitle: {
      uz: "Greedy qachon XATO qiladi? — 0/1 Knapsack misoli!",
      ru: "Когда жадность НЕ работает? Контрпример 0/1 рюкзака!",
      en: "When Greedy Fails: 0/1 Knapsack Counterexample",
    },
    failureBody: {
      uz: "Sig'im `W = 50`. Buyumlar: `A: w=10, v=60 (nisbat 6.0)`, `B: w=20, v=100 (5.0)`, `C: w=30, v=120 (4.0)`. Kasrli ryukzakda `A + B + 2/3 C = 240` bo'ladi. Lekin 0/1 ryukzakda buyumni BO'LIB BO'LMAYDI: ochko'z usul `A + B = 30 kg` (`160` qiymat) olib `20 kg` joyni bo'sh qoldiradi, optimal javob esa `B + C = 50 kg` (`220` qiymat) -> buni faqat Dinamik Dasturlash (DP) topadi!",
      ru: "Вместимость `W = 50`. Предметы: `A(w=10, v=60, плотность 6)`, `B(20, 100, 5)`, `C(30, 120, 4)`. В дробном рюкзаке ответ `240` (`A + B + 2/3 C`). Но в 0/1 рюкзаке резать нельзя: жадный алгоритм возьмёт `A + B = 160` (20 кг пропадут зря), а истинный максимум — `B + C = 220` (нужно ДП)!",
      en: "Capacity `W = 50`, items `A(w=10, v=60, ratio 6)`, `B(20, 100, 5)`, `C(30, 120, 4)`. Fractional Knapsack wins with `A + B + 2/3 C = 240`. When splitting is forbidden (0/1 Knapsack), greedy takes `A + B = 160` and wastes 20 capacity, whereas the true optimum `B + C = 220` requires Dynamic Programming!",
    },
    applicationsHeading: {
      uz: "Amaliy qo'llanilishi",
      ru: "Реальные применения",
      en: "Real-World Applications",
    },
    applications: [
      {
        title: { uz: "Majlislar xonasi va CPU jadvali", ru: "Планирование переговорных и CPU", en: "Meeting Rooms & CPU Scheduling" },
        modelNote: {
          uz: "Activity Selection orqali bitta server/xonada maksimal tadbirlar sonini joylashtirish.",
          ru: "Размещение максимума непересекающихся задач на одном ресурсе.",
          en: "Fit maximum non-overlapping tasks onto a single CPU core or meeting room.",
        },
      },
      {
        title: { uz: "Fayl siqish (`ZIP`, `DEFLATE`, `PNG`)", ru: "Сжатие файлов (`ZIP`, `PNG`, `GZIP`)", en: "Data Compression (Huffman Trees)" },
        modelNote: {
          uz: "Huffman algoritmi matn va piksel chastotalariga ko'ra eng qisqa prefiks kodlarni quradi.",
          ru: "Алгоритм Хаффмана строит оптимальные префиксные коды минимальной средней длины.",
          en: "Huffman coding compresses text and byte streams down to theoretical entropy limits.",
        },
      },
      {
        title: { uz: "Graf algoritmlari (`Dijkstra`, `Prim`, `Kruskal`)", ru: "Алгоритмы на графах (Дейкстра, Прим, Крускал)", en: "Graph Optimization Engines" },
        modelNote: {
          uz: "Siz oldingi darslarda o'rgangan Dijkstra va MST algoritmlari ham ochko'z tanlov xossasiga tayanadi!",
          ru: "Пройденные ранее Дейкстра, Прим и Крускал — классические примеры жадных алгоритмов.",
          en: "Dijkstra, Prim, and Kruskal from Stage 4 all succeed because cut properties guarantee safe greedy picks.",
        },
      },
      {
        title: { uz: "Tarmoq o'tkazish qobiliyati va keshlash", ru: "Балансировка трафика и кэш (Belady OPT)", en: "Bandwidth Allocation & Caching" },
        modelNote: {
          uz: "Eng yuqori qiymat/bayt nisbatli paketlarni yuborish kasrli ryukzak modeliga tushadi.",
          ru: "Отправка фрагментированных пакетов с максимальной ценностью на мегабайт.",
          en: "Packing divisible data chunks by highest utility-per-byte mirrors Fractional Knapsack.",
        },
      },
    ],
  },
  algorithms: {
    heading: {
      uz: "B. Asosiy Greedy sxemalari, Xatolar va Python kodi",
      ru: "B. Схемы, ошибки и реализация на Python",
      en: "B. Core Patterns, Pitfalls & Python Implementations",
    },
    subtitle: {
      uz: "Har bir klassik masala to'g'ri saralash kaliti + chiziqli bir marta o'tish (`O(n log n)`) bilan yechiladi.",
      ru: "Почти каждый жадный алгоритм состоит из сортировки по правильному критерию и одного линейного прохода.",
      en: "Notice the shared recipe: identify the exact greedy sort invariant, then execute one clean linear pass.",
    },
    patternRows: [
      {
        problem: { uz: "Activity Selection", ru: "Выбор заявок (интервалы)", en: "Activity Selection" },
        rule: { uz: "Tugash vaqti (`end`) o'sishi bo'yicha saralash", ru: "Сортировка по `end` по возрастанию", en: "Sort ascending by `end` (`finish`) time" },
        time: "O(n log n)",
        space: "O(1) / O(n)",
      },
      {
        problem: { uz: "Fractional Knapsack", ru: "Дробный рюкзак", en: "Fractional Knapsack" },
        rule: { uz: "`value / weight` kamayishi bo'yicha saralash", ru: "Сортировка по убыванию `value / weight`", en: "Sort descending by `value / weight`" },
        time: "O(n log n)",
        space: "O(1) / O(n)",
      },
      {
        problem: { uz: "Job Sequencing", ru: "Планирование задач со сроками", en: "Job Sequencing with Deadlines" },
        rule: { uz: "`profit` kamayishi -> `<= deadline` eng oxirgi bo'sh slot", ru: "Убывание `profit` -> последний слот `<= deadline`", en: "Sort descending by `profit` -> latest free slot `<= d`" },
        time: "O(n² ) or O(n log n)",
        space: "O(max_deadline)",
      },
      {
        problem: { uz: "Huffman Coding", ru: "Кодирование Хаффмана", en: "Huffman Coding" },
        rule: { uz: "Min-heap: eng kichik 2 chastotani birlashtirish", ru: "Min-куча: слияние 2 минимальных частот", en: "Min-heap: repeatedly merge 2 lowest frequencies" },
        time: "O(n log n)",
        space: "O(n)",
      },
    ],
    commonMistakesTitle: {
      uz: "Ko'p uchraydigan 4 ta xato",
      ru: "4 частые ошибки",
      en: "4 Common Greedy Mistakes",
    },
    commonMistakes: [
      {
        title: {
          uz: "1. Activity Selection ni `start` yoki uzunlik bo'yicha saralash",
          ru: "1. Сортировать интервалы по `start` или длительности",
          en: "1. Sorting intervals by `start` time or duration",
        },
        fix: {
          uz: "`[0, 100]` erta boshlanadi, lekin hamma oraliqlarni to'sib qo'yadi! Faqat `end` bo'yicha saralash optimal.",
          ru: "Интервал `[0, 100]` начинается раньше всех, но блокирует весь день. Сортируйте строго по `end`.",
          en: "An interval `[0, 100]` starts first yet blocks everything else; `[1, 4]` and `[5, 8]` win only when sorting by `end`.",
        },
      },
      {
        title: {
          uz: "2. 0/1 Knapsack ga `value / weight` nisbatini qo'llash",
          ru: "2. Решать 0/1 рюкзак жадно по `value / weight`",
          en: "2. Applying Fractional Knapsack's ratio greedy to 0/1 Knapsack",
        },
        fix: {
          uz: "Buyumlarni bo'lish taqiqlansa, bo'sh qolgan joy kichik bo'lsa ham qimmatroq butun juftlikni boy berasiz — DP (`dp[w]`) ishlating.",
          ru: "Если предмет неделим, остаток места пропадает и жадность даёт проигрышный ответ — нужен ДП.",
          en: "When items are indivisible, leftover space cannot be filled partially, invalidating greedy ratio order.",
        },
      },
      {
        title: {
          uz: "3. Har qanday tanga tizimida Coin Change ni greedy deb o'ylash",
          ru: "3. Считать, что размен монет всегда решается жадно",
          en: "3. Assuming greedy Coin Change always works on custom coins",
        },
        fix: {
          uz: "Tangalar `[1, 3, 4]` da `6` uchun greedy `4 + 1 + 1` (3 ta), lekin optimal javob `3 + 3` (2 ta) — Practice dagi `coin-change-min` ni eslang!",
          ru: "Для монет `[1, 3, 4]` и суммы `6` жадный выбор даёт `4+1+1` (3 монеты) вместо `3+3` (2 монеты)!",
          en: "On coins `[1, 3, 4]` for `target = 6`, greedy picks `4 + 1 + 1` (3 coins) instead of optimal `3 + 3` (2 coins)!",
        },
      },
      {
        title: {
          uz: "4. Oraliqlar chegarasi (`>=` vs `>`) ga e'tibor bermaslik",
          ru: "4. Путать строгий и нестрогий стык границ интервалов",
          en: "4. Mixing up touching interval endpoints (`start >= last_end`)",
        },
        fix: {
          uz: "Odatda `[1, 4]` va `[4, 7]` tugash/boshlash nuqtasida tegib tursa ruxsat etiladi (`start >= last_end`). Shartni diqqat bilan o'qing.",
          ru: "В стандартной задаче `[1, 4]` и `[4, 7]` не конфликтуют (`start >= last_end`); всегда уточняйте условие стыка.",
          en: "Standard Activity Selection allows touching intervals (`start >= last_end`). Check whether strict `>` overlap applies.",
        },
      },
    ],
    snippets: [
      {
        id: "greedy-activity-snippet",
        title: {
          uz: "Activity Selection (`end` bo'yicha saralash)",
          ru: "Выбор заявок — сортировка по `end`",
          en: "Activity Selection in Python (`O(n log n)`)",
        },
        caption: {
          uz: "Eng erta tugaydigan oraliqni olib keyingi `start >= last_end` ni tanlaydi.",
          ru: "Берём интервалы по минимальному `end` при `start >= last_end`.",
          en: "Sort by end time and accept whenever `start >= last_end`.",
        },
        code: `def max_activities(intervals: list[tuple[int, int]]) -> list[tuple[int, int]]:
    selected = []
    last_end = float("-inf")
    for start, end in sorted(intervals, key=lambda iv: iv[1]):
        if start >= last_end:
            selected.append((start, end))
            last_end = end
    return selected

print(max_activities([(1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (5, 9)]))`,
      },
      {
        id: "greedy-knapsack-snippet",
        title: {
          uz: "Fractional Knapsack (`value / weight` nisbati)",
          ru: "Дробный рюкзак — сортировка по удельной цене",
          en: "Fractional Knapsack in Python (`O(n log n)`)",
        },
        caption: {
          uz: "Sig'im yetmasa oxirgi buyumning `rem / weight` kasr qismini oladi.",
          ru: "Если целиком не помещается, берём долю `rem / w`.",
          en: "Takes whole items first, then fills remaining capacity with a fraction.",
        },
        code: `def fractional_knapsack(capacity: int, items: list[tuple[int, int]]) -> float:
    # Each item is (weight, value)
    ranked = sorted(items, key=lambda x: x[1] / x[0], reverse=True)
    total_val = 0.0
    rem = capacity
    for w, v in ranked:
        if rem == 0:
            break
        take = min(w, rem)
        total_val += v * (take / w)
        rem -= take
    return total_val

print(fractional_knapsack(50, [(10, 60), (20, 100), (30, 120)]))`,
      },
    ],
  },
  complexity: {
    heading: {
      uz: "C. Vaqt va Xotira Murakkabligi",
      ru: "C. Сложность по времени и памяти",
      en: "C. Time & Space Complexity Summary",
    },
    subtitle: {
      uz: "Ko'pgina greedy algoritmlarida saralash (`O(n log n)`) asosiy xarajat bo'ladi; bir marta o'tish esa chiziqli `O(n)`.",
      ru: "Главную стоимость почти всегда даёт сортировка (`O(n log n)`), а сам жадный проход занимает `O(n)`.",
      en: "Sorting dominates most greedy algorithms at `O(n log n)`, while the greedy selection sweep adds only linear `O(n)` work.",
    },
    summaryNote: {
      uz: "Agar kirish ma'lumotlari allaqachon `end` yoki `value/weight` bo'yicha saralangan bo'lsa, Activity Selection va Fractional Knapsack atigi `O(n)` vaqt va `O(1)` qo'shimcha xotirada ishlaydi!",
      ru: "Если вход уже отсортирован по нужному критерию, сам проход занимает `O(n)` времени и `O(1)` доп. памяти.",
      en: "If inputs arrive already sorted by the greedy key, both Activity Selection and Fractional Knapsack run in `O(n)` time and `O(1)` extra space!",
    },
  },
  hints: [
    {
      uz: "1-maslahat: Oraliqlar masalasida doim o'zingizdan so'rang: birinchi qaysi tadbir boshqalarga ENG KO'P bo'sh vaqt qoldiradi? Albatta eng erta TUGAYDIGAN (`end`)!",
      ru: "Подсказка 1: В интервальных задачах выбирайте тот отрезок, который освобождает ресурс РАНЬШЕ всех — минимальный `end`.",
      en: "Hint 1: For scheduling intervals without overlaps, sort by earliest finish (`end`) time — never earliest start or shortest length.",
    },
    {
      uz: "2-maslahat: Fractional Knapsack da `value` ga qarab emas, `value / weight` (bir kilogramm narxi) bo'yicha tartiblang. 0/1 Knapsack da esa bo'lish mumkin emas — DP kerak!",
      ru: "Подсказка 2: В дробном рюкзаке важна удельная стоимость `value / weight`. Для неделимого 0/1 рюкзака жадный подход ошибается — там нужен ДП.",
      en: "Hint 2: Fractional Knapsack ranks items by unit density `value / weight`; if items cannot be split (0/1 Knapsack), greedy can fail and you need DP.",
    },
    {
      uz: "3-maslahat: Agar bitta kichik kontrmisol (masalan 3 ta tanga `[1, 3, 4]` bilan `6`) topa olsangiz, greedy noto'g'ri ekanini isbotlagan bo'lasiz.",
      ru: "Подсказка 3: Достаточно одного маленького контрпримера (как `[1, 3, 4]` для суммы `6`), чтобы доказать, что жадность не даёт оптимума.",
      en: "Hint 3: Finding even one small counterexample (such as `[1, 3, 4]` summing to `6`) proves greedy cannot guarantee optimality.",
    },
  ],
  exercises: [
    {
      id: "gr-ex-1",
      title: {
        uz: "1-mashq: Nega eng qisqa oraliq (`shortest duration`) har doim to'g'ri emas?",
        ru: "Упражнение 1: Почему выбор самого короткого интервала ошибается?",
        en: "Exercise 1: Why Shortest-Duration Sorting Fails Activity Selection",
      },
      code: `intervals = [(1, 5), (4, 6), (5, 9)]
# Notice (4, 6) has duration 2 (shortest!), while (1, 5) ends at 5 and (5, 9) starts at 5.`,
      reasoningSteps: {
        uz: [
          "Agar uzunligi bo'yicha eng qisqa `(4, 6)` ni olsak, u ham `(1, 5)` bilan (`4 < 5`), ham `(5, 9)` bilan (`6 > 5`) kesishadi — natijada faqat 1 ta oraliq qoladi!",
          "Tugash vaqti `end` bo'yicha saralaganda birinchi `(1, 5)` tanlanadi (`last_end = 5`).",
          "Keyin `(4, 6)` rad etiladi (`4 < 5`), lekin `(5, 9)` (`5 >= 5`) qabul qilinadi -> 2 ta oraliq (`[(1, 5), (5, 9)]`)!",
        ],
        ru: [
          "Короткий интервал `(4, 6)` пересекается сразу с двумя длинными: `(1, 5)` и `(5, 9)`, оставляя всего 1 заявку.",
          "Сортировка по `end`: сначала берём `(1, 5)` (`last_end = 5`), пропускаем `(4, 6)` (`4 < 5`) и берём `(5, 9)` (`5 >= 5`).",
          "Правильный максимум по критерию `end` равен 2 заявкам: `[(1, 5), (5, 9)]`.",
        ],
        en: [
          "Picking shortest duration `(4, 6)` (length 2) overlaps BOTH `(1, 5)` and `(5, 9)`, blocking you at just `1` interval.",
          "Sorting by `end`: pick `(1, 5)` first (`last_end = 5`), skip overlapping `(4, 6)`, and accept `(5, 9)` since `5 >= 5`.",
          "Earliest finish time finds the true maximum of `2` non-overlapping intervals.",
        ],
      },
      options: [
        { uz: "Eng qisqa uzunlik `[(4, 6)]` optimal (`1` ta)", ru: "Короткий интервал `[(4, 6)]` оптимален (`1`)", en: "Shortest duration `[(4, 6)]` is optimal (`1`)" },
        { uz: "`end` bo'yicha saralash `[(1, 5), (5, 9)]` (`2` ta) topadi", ru: "Сортировка по `end` даёт `2` интервала: `[(1, 5), (5, 9)]`", en: "Sort-by-`end` selects `2` intervals: `[(1, 5), (5, 9)]`" },
        { uz: "Uchalasini ham olish mumkin (`3` ta)", ru: "Можно взять все `3`", en: "All `3` fit without conflict" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Qisqa oraliq ikki qo'shnining o'rtasiga tushib ikkalasini birdan yo'qotishi mumkin; `end` bo'yicha saralash esa buni kafolatlaydi.",
        ru: "Короткий интервал может лежать на стыке двух совместимых интервалов, поэтому правильный инвариант — минимальный `end`.",
        en: "A short middle interval can overlap two disjoint outer intervals; earliest finish time provably avoids that trap.",
      },
    },
    {
      id: "gr-ex-2",
      title: {
        uz: "2-mashq: Fractional vs 0/1 Knapsack (`W = 50`)",
        ru: "Упражнение 2: Дробный рюкзак против 0/1 рюкзака (`W = 50`)",
        en: "Exercise 2: Fractional vs 0/1 Knapsack (`W = 50`)",
      },
      code: `# W = 50, items = (weight, value):
# A=(10, 60) ratio=6, B=(20, 100) ratio=5, C=(30, 120) ratio=4`,
      reasoningSteps: {
        uz: [
          "Fractional: `A` (`10 kg`, `+60`), `B` (`20 kg`, `+100`), qolgan `20 kg` ga `C` ning `2/3` qismi (`+80`) -> jami `240`.",
          "0/1 (bo'lish yo'q) da nisbat bo'yicha greedy `A + B = 30 kg` (`160`) olib to'xtaydi, `C` sig'maydi.",
          "Lekin `B + C = 20 + 30 = 50 kg` jami `100 + 120 = 220 > 160` beradi!",
        ],
        ru: [
          "Дробный вариант: берём `A` (`+60`), `B` (`+100`) и `2/3` от `C` (`+80`) = `240`.",
          "Если делить нельзя (0/1), жадный выбор даёт `A + B = 160`, но `B + C` умещается ровно в `50` кг с ценностью `220`!",
          "Итого: `240` для дробного рюкзака и `220` для 0/1 рюкзака (жадность дала бы только `160`).",
        ],
        en: [
          "Fractional fills `10` (`+60`) + `20` (`+100`) + `20/30` of `C` (`+80`) = `240`.",
          "In 0/1 Knapsack, greedy takes `A + B = 160` and wastes 20 weight because `C` (`30`) no longer fits.",
          "Optimal 0/1 answer is `B + C = 220`, showing greedy only solves the fractional variant.",
        ],
      },
      options: [
        { uz: "Ikkalasida ham `160` chiqadi", ru: "Оба дают `160`", en: "Both give `160`" },
        { uz: "Fractional = `240`, optimal 0/1 Knapsack = `220` (`B + C`)", ru: "Дробный = `240`, оптимальный 0/1 = `220` (`B + C`)", en: "Fractional = `240`, while optimal 0/1 Knapsack = `220` (`B + C`)" },
        { uz: "Fractional = `220`, 0/1 = `240`", ru: "Дробный = `220`, 0/1 = `240`", en: "Fractional = `220`, 0/1 = `240`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Bo'lish ruxsat etilganda sig'im to'liq to'ladi (`240`), bo'lish taqiqlanganda esa `DP` kombinatsiyani tanlab `220` oladi.",
        ru: "Возможность дробления делает жадный выбор по `value/weight` точным; без него нужна комбинация ДП (`220`).",
        en: "Divisibility lets greedy saturate capacity for `240`; indivisibility breaks greedy (`160`) in favor of DP (`220`).",
      },
    },
    {
      id: "gr-ex-3",
      title: {
        uz: "3-mashq: Job Sequencing va bo'sh slot tanlash",
        ru: "Упражнение 3: Планирование задач (Job Sequencing)",
        en: "Exercise 3: Scheduling Jobs in Latest Free Slot `<= deadline`",
      },
      code: `# Jobs (id, deadline, profit): J1=(2, 100), J2=(1, 50), J3=(2, 20)
# Slots available: [1, 2]`,
      reasoningSteps: {
        uz: [
          "Eng foydali `J1` (`profit=100`, `deadline=2`) ni o'zining eng oxirgi bo'sh slotiga (`slot 2`) qo'yamiz — shunda `slot 1` hali bo'sh qoladi!",
          "Keyingi foydali `J2` (`profit=50`, `deadline=1`) bo'sh `slot 1` ga tushadi (`slot 1` endi band).",
          "`J3` uchun bo'sh joy qolmadi -> jami max foyda = `100 + 50 = 150`.",
        ],
        ru: [
          "Ставим самую выгодную `J1` (`profit=100`, `d=2`) в самый поздний свободный слот `2`, чтобы не занимать слот `1`!",
          "Следующая по прибыли `J2` (`profit=50`, `d=1`) спокойно помещается в свободный слот `1`.",
          "Для `J3` свободных слотов нет -> максимум прибыли = `100 + 50 = 150`.",
        ],
        en: [
          "Assign highest-profit `J1` (`100`, deadline `2`) to the LATEST free slot `<= 2`, which is `slot 2`!",
          "Notice that keeping `slot 1` open lets `J2` (`50`, deadline `1`) fit cleanly into `slot 1`.",
          "All slots `[1, 2]` are full, leaving `J3` out and achieving maximum profit `150`.",
        ],
      },
      options: [
        { uz: "`J1` ni `1`-slotga qo'ysak foyda `120` bo'ladi — shu optimal", ru: "Если поставить `J1` в слот 1 -> `120`", en: "Scheduling `J1` in slot `1` gives `120` (optimal)" },
        { uz: "`J1` -> `slot 2`, `J2` -> `slot 1` (jami foyda `150`)", ru: "`J1` в слот `2`, `J2` в слот `1` -> прибыль `150`", en: "`J1` in slot `2`, `J2` in slot `1` -> max profit `150`" },
        { uz: "`J1 + J2 + J3` hammasi bajariladi (`170`)", ru: "Все три задачи выполняются (`170`)", en: "All 3 jobs fit (`170`)" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Ishni mumkin bo'lgan eng kechki `<= deadline` katakka joylash qat'iyroq muddatli ishlarga (`d=1`) oldingi vaqtni saqlab qoladi.",
        ru: "Выбор самого позднего доступного слота `<= deadline` оставляет ранние слоты для более срочных задач.",
        en: "Placing a job as late as its deadline permits protects tight-deadline slots for earlier jobs.",
      },
    },
  ],
  quiz: [
    {
      id: "grq1",
      prompt: {
        uz: "Activity Selection masalasida maksimal kesishmaydigan oraliqlarni topish uchun qaysi maydon bo'yicha saralash shart?",
        ru: "По какому ключу необходимо сортировать интервалы в классической задаче Activity Selection?",
        en: "To maximize the count of non-overlapping intervals in Activity Selection, how should you sort the intervals?",
      },
      options: [
        { uz: "Boshlanish vaqti (`start`) bo'yicha o'sish", ru: "По возрастанию `start`", en: "Ascending by `start` time" },
        { uz: "Tugash vaqti (`end`) bo'yicha o'sish", ru: "По возрастанию времени окончания `end`", en: "Ascending by `end` (finish) time" },
        { uz: "Uzunligi (`end - start`) bo'yicha o'sish", ru: "По минимальной длительности", en: "Ascending by interval duration" },
        { uz: "Tugash vaqti (`end`) bo'yicha kamayish", ru: "По убыванию `end`", en: "Descending by `end` time" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Eng erta tugaydigan oraliqni tanlash qolgan vaqtni maksimallashtiradi va har doim optimal yechim beradi.",
        ru: "Выбор интервала с минимальным `end` оставляет максимум времени для всех последующих заявок.",
        en: "Picking the earliest finish time leaves maximum room for remaining intervals and is provably optimal.",
      },
    },
    {
      id: "grq2",
      prompt: {
        uz: "Quyidagi masalalardan qaysi birida oddiy greedy (`value/weight`) algoritmi HAR DOIM ham global optimal yechim BERA OLMAYDI?",
        ru: "Для какой из перечисленных задач жадный выбор по `value/weight` НЕ гарантирует оптимальный ответ?",
        en: "For which problem does greedy `value/weight` selection NOT guarantee the optimal answer?",
      },
      options: [
        { uz: "Fractional Knapsack (kasrli ryukzak)", ru: "Дробный рюкзак (Fractional Knapsack)", en: "Fractional Knapsack" },
        { uz: "0/1 Knapsack (buyumlarni bo'lib bo'lmaydigan ryukzak)", ru: "0/1 рюкзак (неделимые предметы)", en: "0/1 Knapsack (indivisible items)" },
        { uz: "Activity Selection", ru: "Выбор заявок (Activity Selection)", en: "Activity Selection" },
        { uz: "Huffman Coding", ru: "Кодирование Хаффмана", en: "Huffman Coding" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "0/1 Knapsack da qoldiq joyni to'ldirib bo'lmagani uchun greedy xato berishi mumkin; u Dinamik Dasturlash talab qiladi.",
        ru: "Когда предметы нельзя дробить (0/1 рюкзак), свободное место может остаться неиспользованным, и жадность ошибается.",
        en: "Indivisible items in 0/1 Knapsack can leave capacity wasted, breaking greedy ratio sorting and requiring DP.",
      },
    },
    {
      id: "grq3",
      prompt: {
        uz: "Huffman kodlash algoritmi har qadamda qaysi ikkita tugunni birlashtiradi?",
        ru: "Какие два узла объединяет алгоритм Хаффмана на каждом шаге?",
        en: "Which two nodes does Huffman coding merge at each step inside its min-heap?",
      },
      options: [
        { uz: "Eng katta chastotali 2 tugunni", ru: "Два узла с наибольшими частотами", en: "The two highest-frequency nodes" },
        { uz: "Alifbodagi ketma-ket 2 harfni", ru: "Две соседние буквы алфавита", en: "Any two alphabetically adjacent letters" },
        { uz: "Hozirgi min-heapdagi eng kichik chastotali 2 tugunni", ru: "Два узла с наименьшими текущими частотами", en: "The two nodes with the smallest current frequencies" },
        { uz: "Faqat bitta barg va ildizni", ru: "Корень и случайный лист", en: "The root and the first leaf" },
      ],
      correctIndex: 2,
      explanation: {
        uz: "Kam uchraydigan belgilar daraxtning eng pastiga (uzun kodga), ko'p uchraydiganlar esa tepaga (qisqa kodga) chiqishi uchun eng kichik 2 chastota birlashtiriladi.",
        ru: "Редкие символы объединяются первыми, оказываясь глубже в дереве с более длинными кодами.",
        en: "Merging lowest frequencies first pushes rare symbols deeper and keeps frequent symbols near the root.",
      },
    },
    {
      id: "grq4",
      prompt: {
        uz: "Job Sequencing da `deadline = 4` bo'lgan ishni nima uchun `slot 4` ga (eng oxirgi bo'sh slotga) qo'yamiz?",
        ru: "Почему в Job Sequencing задачу с `deadline = 4` ставят в самый поздний свободный слот `<= 4`?",
        en: "In Job Sequencing, why place a job with `deadline = 4` in the latest available slot `<= 4`?",
      },
      options: [
        { uz: "Ertaroq slotlarni (`1, 2, 3`) qat'iyroq kichik muddatli boshqa foydali ishlarga saqlab qolish uchun", ru: "Чтобы сохранить ранние слоты `1, 2, 3` для более срочных задач с меньшим дедлайном", en: "To keep earlier slots (`1, 2, 3`) free for tighter-deadline jobs considered later" },
        { uz: "Chunki `slot 1` har doim taqiqlangan", ru: "Слот 1 использовать нельзя", en: "Because slot `1` is reserved" },
        { uz: "Saralash kerak bo'lmasligi uchun", ru: "Чтобы избежать сортировки", en: "To avoid sorting by profit" },
        { uz: "Xotirani `O(1)` qilish uchun", ru: "Для памяти `O(1)`", en: "To guarantee `O(1)` memory" },
      ],
      correctIndex: 0,
      explanation: {
        uz: "`deadline = 4` bo'lgan ish `4`-slotda ham to'liq bajariladi; `1`-slotni bo'sh qoldirish esa `deadline = 1` li ishga imkon beradi.",
        ru: "Задача со сроком 4 прекрасно выполнится и в 4-м слоте, не отнимая место у задач со сроком 1.",
        en: "Finishing right on its deadline is valid and keeps earlier slots open for tighter deadlines.",
      },
    },
    {
      id: "grq5",
      prompt: {
        uz: "`n` ta element ustida Activity Selection yoki Fractional Knapsack ning umumiy vaqt murakkabligi qancha?",
        ru: "Какова итоговая временная сложность Activity Selection и дробного рюкзака для `n` элементов?",
        en: "What is the standard time complexity of Activity Selection and Fractional Knapsack for `n` items?",
      },
      options: [
        { uz: "`O(n)`", ru: "`O(n)`", en: "`O(n)`" },
        { uz: "`O(n log n)` (saralash ustun)", ru: "`O(n log n)` (доминирует сортировка)", en: "`O(n log n)` (dominated by sorting)" },
        { uz: "`O(n²)`", ru: "`O(n²)`", en: "`O(n²)`" },
        { uz: "`O(2ⁿ)`", ru: "`O(2ⁿ)`", en: "`O(2ⁿ)`" },
      ],
      correctIndex: 1,
      explanation: {
        uz: "Saralash `O(n log n)` vaqt oladi, undan keyingi bitta chiziqli tanlash sikli esa `O(n)`.",
        ru: "Сортировка занимает `O(n log n)`, а последующий линейный проход — `O(n)`.",
        en: "Sorting takes `O(n log n)` followed by a single `O(n)` linear scan.",
      },
    },
  ],
};
