import type { LocalizedText } from "../practice/types";

export interface FoundationalPrerequisite {
  slug: string;
  href: string;
  title: LocalizedText;
}

export interface DsaLessonMeta {
  order: number;
  slug: string;
  learningObjective: LocalizedText;
  whyItMatters: LocalizedText;
  prerequisites: string[];
  foundationalPrerequisites?: FoundationalPrerequisite[];
}

export const DSA_GUIDED_LESSONS: DsaLessonMeta[] = [
  {
    order: 1,
    slug: "two-sum-indices",
    learningObjective: {
      uz: "Hash-jadval yordamida qo'shimcha qiymatni (complement) O(1) vaqtda qidirib, ichki sikllarni O(n) ga tushirish.",
      ru: "Использовать хеш-таблицу для поиска дополнения за O(1) и сокращения вложенных циклов до O(n).",
      en: "Use a hash map for O(1) complement lookup to reduce nested loops from O(n²) to O(n).",
    },
    whyItMatters: {
      uz: "Xotirani biroz ko'proq ishlatib (O(n)) vaqtni keskin tezlashtirish (O(n²) -> O(n)) texnik intervyulardagi eng asosiy optimallashtirish usulidir.",
      ru: "Обмен памяти (O(n)) на скорость (O(n²) -> O(n)) — базовый приём оптимизации, который встречается почти на каждом техническом собеседовании.",
      en: "Trading O(n) space for O(n) time is the foundational optimization pattern behind countless interview and production problems.",
    },
    prerequisites: [],
    foundationalPrerequisites: [
      {
        slug: "big-o-notation",
        href: "/dsa/lessons/big-o-notation",
        title: {
          uz: "Big-O notatsiyasi va murakkablik",
          ru: "Нотация Big-O и сложность",
          en: "Big-O Foundations",
        },
      },
    ],
  },
  {
    order: 2,
    slug: "binary-search-index",
    learningObjective: {
      uz: "Saralangan to'plamda har qadamda qidiruv oralig'ini ikki baravar qisqartirish va lo/mid/hi chegaralarini to'g'ri boshqarish.",
      ru: "Сужать область поиска вдвое на каждом шаге в отсортированном массиве и корректно обновлять границы lo/mid/hi.",
      en: "Halve the search space in sorted arrays at every iteration while keeping lo/mid/hi bounds bug-free.",
    },
    whyItMatters: {
      uz: "Logarifmik qidiruv O(log n) millionlab elementlar orasidan ham sanoqli qadamda natija topadi va ma'lumotlar bazasi indekslarining asosidir.",
      ru: "Логарифмический поиск O(log n) находит ответ среди миллионов элементов за считанные шаги и лежит в основе индексов баз данных.",
      en: "O(log n) search scales to millions of items in ~20 steps and powers database indexes, git bisect, and search-on-answer patterns.",
    },
    prerequisites: ["two-sum-indices"],
    foundationalPrerequisites: [
      {
        slug: "big-o-notation",
        href: "/dsa/lessons/big-o-notation",
        title: {
          uz: "Big-O notatsiyasi va murakkablik",
          ru: "Нотация Big-O и сложность",
          en: "Big-O Foundations",
        },
      },
    ],
  },
  {
    order: 3,
    slug: "valid-brackets",
    learningObjective: {
      uz: "LIFO stek (stack) yordamida ochiluvchi va yopiluvchi tuzilmalarni moslashtirish hamda bo'sh stek holatlarini tekshirish.",
      ru: "Применять стек (LIFO) для сопоставления вложенных скобок и корректно обрабатывать пустой стек.",
      en: "Apply a LIFO stack to validate nested structures and guard against empty-stack pops.",
    },
    whyItMatters: {
      uz: "Kompilyatorlar, HTML/JSON parserlar va funksiya chaqiruvlari (call stack) aynan LIFO stek printsipi asosida ishlaydi.",
      ru: "Компиляторы, парсеры HTML/JSON и стек вызовов функций (call stack) работают именно на принципе LIFO.",
      en: "Compilers, HTML/JSON parsers, and runtime call stacks rely on LIFO matching to validate nested syntax.",
    },
    prerequisites: ["two-sum-indices"],
  },
  {
    order: 4,
    slug: "reverse-linked-list",
    learningObjective: {
      uz: "Bog'langan ro'yxat tugunlarida prev, curr va next ko'rsatkichlarini joyida (O(1) xotira) teskari yo'naltirish.",
      ru: "Разворачивать указатели связного списка на месте (O(1) памяти) с помощью тройки prev, curr, next.",
      en: "Reverse singly linked list pointers in-place (O(1) space) using prev, curr, and next.",
    },
    whyItMatters: {
      uz: "Ko'rsatkichlarni xavfsiz qayta ulash (reference rewiring) zanjirli ma'lumotlar tuzilmalari, LRU kesh va graf algoritmlarida zarur.",
      ru: "Безопасное перенаправление ссылок (pointer rewiring) критично для работы со списками, LRU-кешем и графовыми структурами.",
      en: "Safe in-place pointer rewiring without losing references is essential for linked structures, LRU caches, and memory manipulation.",
    },
    prerequisites: ["valid-brackets"],
    foundationalPrerequisites: [
      {
        slug: "linked-lists",
        href: "/dsa/linked-lists",
        title: {
          uz: "Bog'langan ro'yxatlar asoslari",
          ru: "Основы связных списков",
          en: "Linked Lists Foundations",
        },
      },
    ],
  },
  {
    order: 5,
    slug: "merge-overlapping-intervals",
    learningObjective: {
      uz: "Oraliqlarni boshlanish nuqtasi bo'yicha saralab, bir o'tishda kesishuvchi diapazonlarni birlashtirish.",
      ru: "Сортировать интервалы по началу и объединять пересекающиеся диапазоны за один проход.",
      en: "Sort intervals by start coordinate and merge overlapping ranges in a single linear pass.",
    },
    whyItMatters: {
      uz: "Taqvim bandliklarini tekshirish, vaqt oynalarini birlashtirish va resurslarni rejalashtirishda saralash + chiziqli birlashtirish ishlatiladi.",
      ru: "Сортировка с последующим линейным слиянием применяется в календарях, бронировании слотов и планировщиках ресурсов.",
      en: "Sorting followed by a linear sweep is the standard technique for calendar scheduling, time-window merging, and range queries.",
    },
    prerequisites: ["binary-search-index"],
    foundationalPrerequisites: [
      {
        slug: "big-o-notation",
        href: "/dsa/lessons/big-o-notation",
        title: {
          uz: "Big-O notatsiyasi va murakkablik",
          ru: "Нотация Big-O и сложность",
          en: "Big-O Foundations",
        },
      },
    ],
  },
  {
    order: 6,
    slug: "climbing-stairs-ways",
    learningObjective: {
      uz: "Takrorlanuvchi rekursiya daraxtidan dinamik dasturlash (DP) jadvaliga o'tish va dp[i] = dp[i-1] + dp[i-2] bog'lanishini qo'llash.",
      ru: "Переходить от дерева рекурсии к таблице динамического программирования dp[i] = dp[i-1] + dp[i-2].",
      en: "Transform overlapping recursion into a bottom-up DP table using dp[i] = dp[i-1] + dp[i-2].",
    },
    whyItMatters: {
      uz: "Qayta hisoblanadigan kichik masalalarni (overlapping subproblems) eslab qolish eksponensial O(2ⁿ) vaqtni chiziqli O(n) ga tushiradi.",
      ru: "Запоминание повторяющихся подзадач превращает экспоненциальное время O(2ⁿ) в линейное O(n).",
      en: "Recognizing overlapping subproblems turns exponential O(2ⁿ) recursion into linear O(n) dynamic programming.",
    },
    prerequisites: ["merge-overlapping-intervals"],
    foundationalPrerequisites: [
      {
        slug: "big-o-notation",
        href: "/dsa/lessons/big-o-notation",
        title: {
          uz: "Big-O notatsiyasi va murakkablik",
          ru: "Нотация Big-O и сложность",
          en: "Big-O Foundations",
        },
      },
    ],
  },
];

export function getDsaLesson(slug: string): DsaLessonMeta | undefined {
  return DSA_GUIDED_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getAdjacentDsaLessons(slug: string): {
  prev: DsaLessonMeta | null;
  next: DsaLessonMeta | null;
} {
  const idx = DSA_GUIDED_LESSONS.findIndex((l) => l.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? DSA_GUIDED_LESSONS[idx - 1] : null,
    next: idx < DSA_GUIDED_LESSONS.length - 1 ? DSA_GUIDED_LESSONS[idx + 1] : null,
  };
}
