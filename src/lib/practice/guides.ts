import type { LocalizedText } from "./types";

const BINARY_SEARCH_OPTIMAL_CODE = `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`;

const VALID_BRACKETS_OPTIMAL_CODE = `def is_valid_brackets(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return len(stack) == 0`;

const REVERSE_LINKED_LIST_OPTIMAL_CODE = `def reverse_linked_list(values):
    prev, curr = None, 0
    # Pointer reversal on linked nodes:
    while curr < len(values):
        next_node = curr + 1
        # curr.next = prev
        prev = curr
        curr = next_node
    return prev`;

const REVERSE_LINKED_LIST_EDITOR_CODE = `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_linked_list(values):
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    prev = None
    curr = dummy.next
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node
    out = []
    while prev:
        out.append(prev.val)
        prev = prev.next
    return out`;

const MERGE_INTERVALS_OPTIMAL_CODE = `def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`;

const CLIMBING_STAIRS_OPTIMAL_CODE = `def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`;

export interface VisualArrayExample {
  id: string;
  nums: number[];
  target: number;
  highlightIndices: [number, number];
  caption: LocalizedText;
}

export interface ApproachGuide {
  title: LocalizedText;
  summary: LocalizedText;
  timeComplexity: string;
  spaceComplexity: string;
  complexityNote: LocalizedText;
  code: string;
}

export interface TwoSumTraceStep {
  stepNumber: number;
  activeLine: number;
  phase: "init" | "check" | "found" | "store" | "done";
  currentIndex: number | null;
  currentValue: number | null;
  complement: number | null;
  complementExists: boolean | null;
  matchedIndex: number | null;
  hashMap: Array<{
    key: number;
    value: number;
    isNew?: boolean;
    isMatched?: boolean;
  }>;
  resultIndices: [number, number] | null;
  variables: Record<string, string>;
  explanation: LocalizedText;
}

export type AnimationConfig =
  | {
      kind: "two-sum-hashmap";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: Array<{ id: string; label: string; nums: number[]; target: number }>;
    }
  | {
      kind: "binary-search";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: Array<{ id: string; label: string; nums: number[]; target: number }>;
    }
  | {
      kind: "valid-parentheses";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: Array<{ id: string; label: string; input: string }>;
    }
  | {
      kind: "reverse-linked-list";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: Array<{ id: string; label: string; nodes: number[] }>;
    }
  | {
      kind: "merge-intervals";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: Array<{ id: string; label: string; intervals: Array<[number, number]> }>;
    }
  | {
      kind: "climbing-stairs";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: Array<{ id: string; label: string; n: number }>;
    };

export type TwoSumAnimationConfig = Extract<AnimationConfig, { kind: "two-sum-hashmap" }>;

export interface ProblemLearningGuide {
  slug: string;
  topics: LocalizedText[];
  ioExplanation: LocalizedText;
  visualExamples: VisualArrayExample[];
  intuition: LocalizedText;
  hints: LocalizedText[];
  bruteForce: ApproachGuide;
  optimal: ApproachGuide;
  commonMistakes: LocalizedText[];
  relatedSlugs: string[];
  animation: AnimationConfig;
}

export const TWO_SUM_OPTIMAL_CODE = `def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i`;

export const TWO_SUM_BRUTE_FORCE_CODE = `def two_sum(nums, target):
    n = len(nums)
    for i in range(n):
        for j in range(i + 1, n):
            if nums[i] + nums[j] == target:
                return [i, j]`;

export function buildTwoSumTrace(
  nums: number[],
  target: number
): TwoSumTraceStep[] {
  const steps: TwoSumTraceStep[] = [];
  const seen = new Map<number, number>();
  let stepNum = 1;

  const snapshotMap = (
    newKey?: number,
    matchedKey?: number
  ): TwoSumTraceStep["hashMap"] =>
    Array.from(seen.entries()).map(([key, value]) => ({
      key,
      value,
      isNew: newKey !== undefined && key === newKey,
      isMatched: matchedKey !== undefined && key === matchedKey,
    }));

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    phase: "init",
    currentIndex: null,
    currentValue: null,
    complement: null,
    complementExists: null,
    matchedIndex: null,
    hashMap: [],
    resultIndices: null,
    variables: { target: String(target), seen: "{}" },
    explanation: {
      uz: "Bo'sh hash-jadval `seen = {}` yaratildi. Unga ko'rilgan sonlar va ularning indekslari saqlanadi.",
      ru: "Создана пустая хеш-таблица `seen = {}` для хранения уже просмотренных чисел и их индексов.",
      en: "Initialized an empty hash map `seen = {}` to store visited numbers and their indices.",
    },
  });

  for (let i = 0; i < nums.length; i++) {
    const num = nums[i];
    const need = target - num;
    const exists = seen.has(need);
    const matchedIdx = exists ? (seen.get(need) ?? null) : null;

    steps.push({
      stepNumber: stepNum++,
      activeLine: 4,
      phase: "check",
      currentIndex: i,
      currentValue: num,
      complement: need,
      complementExists: exists,
      matchedIndex: matchedIdx,
      hashMap: snapshotMap(undefined, exists ? need : undefined),
      resultIndices: null,
      variables: {
        i: String(i),
        num: String(num),
        need: `${target} - ${num} = ${need}`,
        "need in seen": exists ? "True" : "False",
      },
      explanation: {
        uz: `Indeks i = ${i}, qiymat num = ${num}. Kerakli juftlik: need = ${target} - ${num} = ${need}. ${
          exists
            ? `\`${need}\` hash-jadvalda mavjud (indeks ${matchedIdx})!`
            : `\`${need}\` hali hash-jadvalda yo'q.`
        }`,
        ru: `Индекс i = ${i}, значение num = ${num}. Ищем дополнение: need = ${target} - ${num} = ${need}. ${
          exists
            ? `\`${need}\` уже есть в хеш-таблице (индекс ${matchedIdx})!`
            : `\`${need}\` пока отсутствует в хеш-таблице.`
        }`,
        en: `Index i = ${i}, value num = ${num}. Compute complement: need = ${target} - ${num} = ${need}. ${
          exists
            ? `\`${need}\` is already in the hash map (index ${matchedIdx})!`
            : `\`${need}\` is not in the hash map yet.`
        }`,
      },
    });

    if (exists && matchedIdx !== null) {
      const result: [number, number] = [matchedIdx, i];
      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        phase: "found",
        currentIndex: i,
        currentValue: num,
        complement: need,
        complementExists: true,
        matchedIndex: matchedIdx,
        hashMap: snapshotMap(undefined, need),
        resultIndices: result,
        variables: {
          i: String(i),
          num: String(num),
          need: String(need),
          "seen[need]": String(matchedIdx),
          return: `[${matchedIdx}, ${i}]`,
        },
        explanation: {
          uz: `Juftlik topildi! nums[${matchedIdx}] + nums[${i}] = ${need} + ${num} = ${target}. Natija [${matchedIdx}, ${i}] qaytariladi.`,
          ru: `Пара найдена! nums[${matchedIdx}] + nums[${i}] = ${need} + ${num} = ${target}. Возвращаем [${matchedIdx}, ${i}].`,
          en: `Pair found! nums[${matchedIdx}] + nums[${i}] = ${need} + ${num} = ${target}. Returning [${matchedIdx}, ${i}].`,
        },
      });
      return steps;
    }

    seen.set(num, i);
    steps.push({
      stepNumber: stepNum++,
      activeLine: 7,
      phase: "store",
      currentIndex: i,
      currentValue: num,
      complement: need,
      complementExists: false,
      matchedIndex: null,
      hashMap: snapshotMap(num),
      resultIndices: null,
      variables: {
        i: String(i),
        num: String(num),
        [`seen[${num}]`]: String(i),
      },
      explanation: {
        uz: `Hozirgi elementni kelajakdagi tekshiruvlar uchun saqlaymiz: seen[${num}] = ${i}.`,
        ru: `Сохраняем текущий элемент для будущих проверок: seen[${num}] = ${i}.`,
        en: `Store the current number for future lookups: seen[${num}] = ${i}.`,
      },
    });
  }

  return steps;
}

const TWO_SUM_GUIDE: ProblemLearningGuide = {
  slug: "two-sum-indices",
  topics: [
    { uz: "Hash-jadval", ru: "Хеш-таблица", en: "Hash Table" },
    { uz: "Massivlar", ru: "Массивы", en: "Arrays" },
    { uz: "Qo'shimcha qiymat qidiruvi", ru: "Поиск дополнения", en: "Complement Lookup" },
  ],
  ioExplanation: {
    uz: "Kirish: butun sonlardan iborat `nums` ro'yxati va maqsadli `target` soni. Chiqish: yig'indisi `target` ga teng bo'lgan ikkita har xil elementning tartiblangan `[i, j]` indekslari (qiymatlar emas, aynan indekslar).",
    ru: "Вход: список целых чисел `nums` и целевое число `target`. Выход: два различных индекса `[i, j]` (`i < j`), элементы по которым в сумме дают `target` (нужны именно индексы, а не значения).",
    en: "Input: an integer list `nums` and a target integer `target`. Output: the ordered indices `[i, j]` (`i < j`) of the two distinct elements whose values sum to `target` (return indices, not values).",
  },
  visualExamples: [
    {
      id: "s1",
      nums: [2, 7, 11, 15],
      target: 9,
      highlightIndices: [0, 1],
      caption: {
        uz: "nums[0] + nums[1] = 2 + 7 = 9 -> [0, 1]",
        ru: "nums[0] + nums[1] = 2 + 7 = 9 -> [0, 1]",
        en: "nums[0] + nums[1] = 2 + 7 = 9 -> [0, 1]",
      },
    },
    {
      id: "s2",
      nums: [3, 2, 4],
      target: 6,
      highlightIndices: [1, 2],
      caption: {
        uz: "nums[1] + nums[2] = 2 + 4 = 6 -> [1, 2]",
        ru: "nums[1] + nums[2] = 2 + 4 = 6 -> [1, 2]",
        en: "nums[1] + nums[2] = 2 + 4 = 6 -> [1, 2]",
      },
    },
  ],
  intuition: {
    uz: "Har bir `num` sonini ko'rayotganda ikkinchi ichki sikl bilan qolgan barcha elementlarni tekshirish shart emas. Biz allaqachon bilamizki, juftlik hosil qilish uchun aynan `need = target - num` qiymati kerak. Agar shu `need` sonini oldingi qadamlarda uchratgan bo'lsak va uning indeksini hash-jadvalda (`dict`) saqlab qo'ygan bo'lsak, javobni O(1) vaqtda topamiz.",
    ru: "При просмотре каждого элемента `num` не нужно запускать второй вложенный цикл по оставшимся элементам. Мы точно знаем, какое второе число нам нужно: `need = target - num`. Если мы сохраняем уже встреченные числа и их индексы в хеш-таблице (`dict`), то можем проверить наличие `need` за O(1).",
    en: "When inspecting each number `num`, we don't need a nested loop to scan the rest of the array. We already know the exact partner value required: `need = target - num`. By storing previously visited numbers and their indices in a hash map (`dict`), we can check whether `need` exists in O(1) time.",
  },
  hints: [
    {
      uz: "Oddiy usul — barcha `(i, j)` juftliklarni tekshirish. Lekin `nums[i] + nums[j] == target` tengligini `nums[j] == target - nums[i]` deb qayta yozib ko'ring.",
      ru: "Наивный способ — перебрать все пары `(i, j)`. Попробуйте переписать условие `nums[i] + nums[j] == target` как `nums[j] == target - nums[i]`.",
      en: "The brute-force approach checks every `(i, j)` pair. Try rewriting `nums[i] + nums[j] == target` as `nums[j] == target - nums[i]`.",
    },
    {
      uz: "Agar `target - num` soni oldin uchragan-uchramaganini tezkor tekshirmoqchi bo'lsangiz, qaysi ma'lumot tuzilmasi O(1) qidiruv beradi?",
      ru: "Какая структура данных позволяет за O(1) проверить, встречалось ли число `target - num` ранее, и сразу получить его индекс?",
      en: "Which data structure lets you check in O(1) time whether `target - num` has appeared earlier and retrieve its index?",
    },
    {
      uz: "Python `dict` (hash-jadval) da `{qiymat: indeks}` ko'rinishida saqlang. Har qadamda avval `need in seen` ni tekshiring, topilmasa keyin `seen[num] = i` qilib saqlang.",
      ru: "Храните в Python `dict` пары `{значение: индекс}`. На каждом шаге сначала проверяйте `need in seen`, и только если не найдено — добавляйте `seen[num] = i`.",
      en: "Use a Python `dict` mapping `{value: index}`. At each step, check `need in seen` BEFORE inserting `seen[num] = i` so the same element is never paired with itself.",
    },
  ],
  bruteForce: {
    title: {
      uz: "1-usul: Qo'pol kuch (Ikki ichki sikl)",
      ru: "Подход 1: Полный перебор (Два вложенных цикла)",
      en: "Approach 1: Brute Force (Nested Loops)",
    },
    summary: {
      uz: "Har bir `i` indeks uchun undan keyingi barcha `j > i` indekslarni tekshirib chiqamiz.",
      ru: "Для каждого индекса `i` проверяем все последующие индексы `j > i`.",
      en: "For each index `i`, scan every subsequent index `j > i` to see if `nums[i] + nums[j] == target`.",
    },
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    complexityNote: {
      uz: "n = 10^4 bo'lganda taxminan 50 million ta taqqoslash bajarilishi mumkin.",
      ru: "При n = 10^4 может потребоваться около 50 миллионов сравнений.",
      en: "For n = 10^4, up to ~50 million pair checks may run.",
    },
    code: TWO_SUM_BRUTE_FORCE_CODE,
  },
  optimal: {
    title: {
      uz: "2-usul: Bir o'tishli Hash-jadval (Optimal)",
      ru: "Подход 2: Однопроходная хеш-таблица (Оптимальный)",
      en: "Approach 2: One-Pass Hash Map (Optimal)",
    },
    summary: {
      uz: "Massiv bo'ylab bir marta yurib, `need = target - num` ni `seen` lug'atidan O(1) da qidiramiz.",
      ru: "Проходим по массиву один раз, вычисляя `need = target - num` и проверяя словарь `seen` за O(1).",
      en: "Traverse the array once, computing `need = target - num` and looking it up in `seen` in O(1) time.",
    },
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Hash-jadval qidiruvi o'rtacha O(1), eng yomon holatda n ta element saqlanadi.",
      ru: "Поиск в хеш-таблице в среднем O(1), память в худшем случае хранит до n элементов.",
      en: "Hash map lookup is O(1) on average; worst-case extra space stores up to n elements.",
    },
    code: TWO_SUM_OPTIMAL_CODE,
  },
  commonMistakes: [
    {
      uz: "Bir xil elementni ikki marta ishlatish (`nums = [3, 2, 4], target = 6` da `[0, 0]` qaytarish).",
      ru: "Использование одного и того же элемента дважды (возврат `[0, 0]` для `[3, 2, 4], 6`).",
      en: "Reusing the same element twice (e.g., returning `[0, 0]` for `[3, 2, 4], 6`).",
    },
    {
      uz: "Indekslar o'rniga sonlarning o'zini (`[2, 7]`) qaytarib yuborish.",
      ru: "Возврат самих значений (`[2, 7]`) вместо их индексов (`[0, 1]`).",
      en: "Returning the element values (`[2, 7]`) instead of their indices (`[0, 1]`).",
    },
    {
      uz: "Ro'yxatni saralab (`nums.sort()`) yuborib, asl indekslarni yo'qotib qo'yish.",
      ru: "Сортировка массива (`nums.sort()`) без сохранения исходных индексов.",
      en: "Sorting `nums` in-place and losing the original array indices.",
    },
  ],
  relatedSlugs: [
    "subarray-sum-equals-k",
    "first-unique-char",
    "binary-search-index",
    "max-subarray-kadane",
  ],
  animation: {
    kind: "two-sum-hashmap",
    title: {
      uz: "Two Sum: Hash-jadval bo'yicha jonli simulyatsiya",
      ru: "Two Sum: Интерактивная анимация хеш-таблицы",
      en: "Two Sum: Interactive Hash Map Animation",
    },
    subtitle: {
      uz: "Har bir qadamda `need = target - num` qanday hisoblanishi va `seen` hash-jadvali qanday yangilanishini kuzating.",
      ru: "Наблюдайте шаг за шагом, как вычисляется `need = target - num` и обновляется хеш-таблица `seen`.",
      en: "Step through how `need = target - num` is computed and how the `seen` hash map evolves.",
    },
    codeLines: TWO_SUM_OPTIMAL_CODE.split("\n"),
    presets: [
      { id: "ex1", label: "nums = [2, 7, 11, 15], target = 9", nums: [2, 7, 11, 15], target: 9 },
      { id: "ex2", label: "nums = [3, 2, 4], target = 6", nums: [3, 2, 4], target: 6 },
      { id: "ex3", label: "nums = [1, 5, 3, 7, 9], target = 10", nums: [1, 5, 3, 7, 9], target: 10 },
    ],
  },
};

const BINARY_SEARCH_GUIDE: ProblemLearningGuide = {
  slug: "binary-search-index",
  topics: [
    { uz: "Ikkilik qidiruv", ru: "Бинарный поиск", en: "Binary Search" },
    { uz: "Bo'lib tashla va hukmronlik qil", ru: "Разделяй и властвуй", en: "Divide & Conquer" },
  ],
  ioExplanation: {
    uz: "Kirish: o'sish tartibida saralangan `nums` ro'yxati va `target` soni. Chiqish: `target` joylashgan indeks yoki topilmasa `-1`.",
    ru: "Вход: отсортированный по возрастанию список `nums` и число `target`. Выход: индекс элемента `target` или `-1`, если его нет.",
    en: "Input: a sorted ascending list `nums` and integer `target`. Output: the index of `target`, or `-1` if absent.",
  },
  visualExamples: [],
  intuition: {
    uz: "Massiv saralanganligi sababli o'rtadagi element `nums[mid]` ni tekshirish kifoya: agar `nums[mid] < target` bo'lsa, chap tomondagi barcha elementlar ham `target` dan kichik — ularni tekshirish shart emas!",
    ru: "Поскольку массив отсортирован, достаточно сравнить `nums[mid]` с `target`: если `nums[mid] < target`, вся левая половина заведомо меньше `target` и её можно отбросить сразу.",
    en: "Because the array is sorted, comparing `nums[mid]` with `target` lets us eliminate half the remaining search space at every step.",
  },
  hints: [
    {
      uz: "Chiziqli qidiruv `O(n)` vaqt oladi. Saralangan massivda o'rta indeks `mid = (lo + hi) // 2` dan boshlang.",
      ru: "Линейный поиск работает за `O(n)`. В отсортированном массиве начните с середины `mid = (lo + hi) // 2`.",
      en: "Linear scan takes `O(n)`. On a sorted array, start by inspecting the midpoint `mid = (lo + hi) // 2`.",
    },
    {
      uz: "Agar `nums[mid] < target` bo'lsa, `lo = mid + 1` qilib chap yarmini tashlab yuboring.",
      ru: "Если `nums[mid] < target`, сдвиньте левую границу `lo = mid + 1`.",
      en: "If `nums[mid] < target`, move `lo = mid + 1` to discard the left half.",
    },
    {
      uz: "Sikl sharti `while lo <= hi:` bo'lishi kerak, shunda bitta elementli oraliq (`lo == hi`) ham tekshiriladi.",
      ru: "Условие цикла должно быть `while lo <= hi:`, чтобы не пропустить случай из одного элемента (`lo == hi`).",
      en: "Use `while lo <= hi:` so a 1-element interval (`lo == hi`) is still checked before returning `-1`.",
    },
  ],
  bruteForce: {
    title: {
      uz: "1-usul: Chiziqli qidiruv (Linear Scan)",
      ru: "Подход 1: Линейный поиск",
      en: "Approach 1: Linear Scan",
    },
    summary: {
      uz: "Massivni boshidan oxirigacha birma-bir tekshirib chiqadi.",
      ru: "Последовательно проверяет каждый элемент массива от начала до конца.",
      en: "Checks every element from left to right until `target` is found.",
    },
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    complexityNote: {
      uz: "Massiv saralanganligidan foydalanmaydi.",
      ru: "Не использует отсортированность массива.",
      en: "Ignores the sorted property of `nums`.",
    },
    code: `def binary_search(nums, target):
    for i, x in enumerate(nums):
        if x == target:
            return i
    return -1`,
  },
  optimal: {
    title: {
      uz: "2-usul: Ikkilik qidiruv (Optimal)",
      ru: "Подход 2: Бинарный поиск (Оптимальный)",
      en: "Approach 2: Binary Search (Optimal)",
    },
    summary: {
      uz: "Har bir qadamda qidiruv oralig'ini ikki baravar qisqartiradi.",
      ru: "На каждом шаге делит область поиска пополам.",
      en: "Halves the `[lo, hi]` search range on every iteration.",
    },
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    complexityNote: {
      uz: "1 million elementli massivda ko'pi bilan ~20 ta taqqoslash kifoya.",
      ru: "Для 1 миллиона элементов достаточно не более ~20 сравнений.",
      en: "Even for 1,000,000 elements, at most ~20 comparisons are needed.",
    },
    code: BINARY_SEARCH_OPTIMAL_CODE,
  },
  commonMistakes: [
    {
      uz: "`while lo < hi:` yozib qo'yib, `lo == hi` holatini o'tkazib yuborish.",
      ru: "Использование `while lo < hi:` вместо `lo <= hi`, из-за чего пропускается последний элемент.",
      en: "Using `while lo < hi:` and skipping the single-element check when `lo == hi`.",
    },
    {
      uz: "`lo = mid` yoki `hi = mid` deb yozish natijasida cheksiz siklga tushish (`+ 1` / `- 1` unutilishi).",
      ru: "Запись `lo = mid` или `hi = mid` без `± 1`, приводящая к бесконечному циклу.",
      en: "Setting `lo = mid` or `hi = mid` without `± 1`, causing an infinite loop.",
    },
    {
      uz: "Bo'sh massiv `nums = []` da `-1` qaytarishni unutish.",
      ru: "Забыть вернуть `-1` для пустого массива `nums = []`.",
      en: "Forgetting to return `-1` when `nums` is empty.",
    },
  ],
  relatedSlugs: ["lower-bound-insert", "two-sum-indices", "max-subarray-kadane"],
  animation: {
    kind: "binary-search",
    title: {
      uz: "Binary Search: Qidiruv oralig'ining qisqarishi",
      ru: "Binary Search: Сужение области поиска",
      en: "Binary Search: Shrinking Search Space",
    },
    subtitle: {
      uz: "`lo`, `mid` va `hi` ko'rsatkichlari yordamida yarim massiv qanday tashlab yuborilishini kuzating.",
      ru: "Наблюдайте, как сдвигаются `lo`, `mid` и `hi`, отбрасывая половину массива.",
      en: "Watch `lo`, `mid`, and `hi` narrow the active window by half on each step.",
    },
    codeLines: BINARY_SEARCH_OPTIMAL_CODE.split("\n"),
    presets: [
      { id: "bs1", label: "nums = [-1, 0, 3, 5, 9, 12], target = 9", nums: [-1, 0, 3, 5, 9, 12], target: 9 },
      { id: "bs2", label: "nums = [-1, 0, 3, 5, 9, 12], target = 2", nums: [-1, 0, 3, 5, 9, 12], target: 2 },
      { id: "bs3", label: "nums = [2, 5, 8, 12, 16, 23, 38], target = 5", nums: [2, 5, 8, 12, 16, 23, 38], target: 5 },
    ],
  },
};

const VALID_BRACKETS_GUIDE: ProblemLearningGuide = {
  slug: "valid-brackets",
  topics: [
    { uz: "Stek (Stack)", ru: "Стек (Stack)", en: "Stack (LIFO)" },
    { uz: "Satrlar", ru: "Строки", en: "Strings" },
  ],
  ioExplanation: {
    uz: "Kirish: `()[]{}` belgilaridan iborat `s` satri. Chiqish: barcha qavslar to'g'ri tartibda yopilgan bo'lsa `True`, aks holda `False`.",
    ru: "Вход: строка `s` из символов `()[]{}`. Выход: `True`, если все скобки закрыты в правильном порядке, иначе `False`.",
    en: "Input: a string `s` of `()[]{}`. Output: `True` if every bracket is closed in valid LIFO order, otherwise `False`.",
  },
  visualExamples: [],
  intuition: {
    uz: "Oxirgi ochilgan qavs birinchi bo'lib yopilishi shart (LIFO — Last-In, First-Out). Bu xuddi likopchalar ustuniga o'xshaydi: ochiluvchi qavsni ustiga qo'yamiz, yopiluvchi kelganda eng ustidagi likopcha mos kelsa olamiz.",
    ru: "Последняя открытая скобка должна закрыться первой (LIFO). Это работает как стопка тарелок: открывающая скобка кладётся сверху, а закрывающая должна совпасть с верхней тарелкой.",
    en: "The most recently opened bracket must be closed first (LIFO). Think of a stack of plates: push opening brackets on top, and pop only when a closing bracket matches the top plate.",
  },
  hints: [
    {
      uz: "Faqat qavslar sonini sanash yetarli emas (`([)]` noto'g'ri, garchi soni teng bo'lsa ham).",
      ru: "Простого подсчёта скобок недостаточно (`([)]` неверно, хотя количества совпадают).",
      en: "Counting brackets alone fails (`([)]` has equal counts but invalid nesting).",
    },
    {
      uz: "Ochiluvchi qavslarni `stack` ro'yxatiga `append` qiling.",
      ru: "Добавляйте открывающие скобки в `stack` через `append`.",
      en: "Push every opening bracket `(`, `[`, `{` onto a `stack`.",
    },
    {
      uz: "Yopiluvchi qavs kelganda, `stack` bo'sh emasligini va `stack.pop()` mos keluvchi ochiluvchi qavs ekanini tekshiring. Oxirida `len(stack) == 0` bo'lishi shart.",
      ru: "При встрече закрывающей скобки проверьте, что `stack` не пуст и `stack.pop()` совпадает с нужной открывающей. В конце `len(stack) == 0`.",
      en: "On a closing bracket, verify `stack` is non-empty and `stack.pop()` matches its pair. At the end, check `len(stack) == 0`.",
    },
  ],
  bruteForce: {
    title: {
      uz: "1-usul: Juftliklarni qayta-qayta o'chirish",
      ru: "Подход 1: Повторное удаление пар",
      en: "Approach 1: Repeated Pair Replacement",
    },
    summary: {
      uz: "`()`, `[]`, `{}` juftliklarini satrdan topib o'chiraveramiz.",
      ru: "Удаляем `()`, `[]`, `{}` из строки, пока это возможно.",
      en: "Repeatedly replace `()`, `[]`, and `{}` until no pairs remain.",
    },
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Har bir almashtirish yangi satr yaratadi.",
      ru: "Каждая замена создаёт новую строку.",
      en: "Each replacement pass scans and allocates a new string.",
    },
    code: `def is_valid_brackets(s):
    while "()" in s or "[]" in s or "{}" in s:
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    return s == ""`,
  },
  optimal: {
    title: {
      uz: "2-usul: Stek (Optimal)",
      ru: "Подход 2: Стек (Оптимальный)",
      en: "Approach 2: Stack (Optimal)",
    },
    summary: {
      uz: "Har bir belgini faqat bir marta ko'rib chiqamiz.",
      ru: "Каждый символ обрабатывается ровно один раз за O(1).",
      en: "Processes each character once in a single linear pass.",
    },
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Eng yomon holatda (masalan `(((`) stekda n ta belgi saqlanadi.",
      ru: "В худшем случае (например `(((`) стек хранит до n символов.",
      en: "Worst-case stack height is n when all characters are opening brackets.",
    },
    code: VALID_BRACKETS_OPTIMAL_CODE,
  },
  commonMistakes: [
    {
      uz: "Bo'sh stekda `stack.pop()` chaqirib `IndexError` olish.",
      ru: "Вызов `stack.pop()` на пустом стеке (ошибка `IndexError`).",
      en: "Calling `stack.pop()` without checking `if not stack` first.",
    },
    {
      uz: "Sikl tugagandan keyin `return True` deb yuborish (masalan `((` uchun `False` bo'lishi kerak).",
      ru: "Возврат `True` в конце без проверки `len(stack) == 0` (для `((` должно быть `False`).",
      en: "Returning `True` unconditionally at the end instead of `len(stack) == 0`.",
    },
    {
      uz: "Juftliklar lug'atida kalit va qiymatni teskari yozish.",
      ru: "Перепутать ключи и значения в словаре соответствия скобок.",
      en: "Mapping opening->closing instead of closing->opening when popping.",
    },
  ],
  relatedSlugs: ["reverse-linked-list", "is-palindrome-clean", "two-sum-indices"],
  animation: {
    kind: "valid-parentheses",
    title: {
      uz: "Valid Parentheses: Stek (Push / Pop) animatsiyasi",
      ru: "Valid Parentheses: Анимация стека (Push / Pop)",
      en: "Valid Parentheses: Stack Push & Pop Animation",
    },
    subtitle: {
      uz: "Ochiluvchi qavslar stekka qo'shilishini va yopiluvchilar bilan mos kelib olinishini kuzating.",
      ru: "Следите, как открывающие скобки добавляются в стек, а закрывающие снимают пару.",
      en: "Watch opening brackets push onto the stack and closing brackets match and pop.",
    },
    codeLines: VALID_BRACKETS_OPTIMAL_CODE.split("\n"),
    presets: [
      { id: "vp1", label: 's = "({[]})"', input: "({[]})" },
      { id: "vp2", label: 's = "()[]{}"', input: "()[]{}" },
      { id: "vp3", label: 's = "([)]"', input: "([)]" },
    ],
  },
};

const REVERSE_LINKED_LIST_GUIDE: ProblemLearningGuide = {
  slug: "reverse-linked-list",
  topics: [
    { uz: "Bog'langan ro'yxat", ru: "Связный список", en: "Linked List" },
    { uz: "Ko'rsatkichlar", ru: "Указатели", en: "Pointers" },
  ],
  ioExplanation: {
    uz: "Kirish: bog'langan ro'yxat tugunlari qiymatlari `values`. Chiqish: ko'rsatkichlari teskari yo'naltirilgan ro'yxat qiymatlari.",
    ru: "Вход: значения узлов связного списка `values`. Выход: значения узлов после разворота всех указателей `next`.",
    en: "Input: node values `values` of a singly linked list. Output: node values after reversing all `next` pointers.",
  },
  visualExamples: [],
  intuition: {
    uz: "Har bir tugunning `curr.next` strelkasini orqaga (`prev`) burishimiz kerak. Lekin `curr.next` ni o'zgartirishdan oldin, keyingi tugunni yo'qotib qo'ymaslik uchun uni `next_node` o'zgaruvchisida saqlab olish shart!",
    ru: "На каждом шаге разворачиваем стрелку `curr.next` назад к `prev`. Но перед этим обязательно сохраняем ссылку `next_node = curr.next`, чтобы не потерять оставшуюся часть списка.",
    en: "At each node, flip `curr.next` backward to `prev`. Save `next_node = curr.next` first so you never lose the rest of the chain.",
  },
  hints: [
    {
      uz: "Ikki ko'rsatkich ishlating: `prev = None` va `curr = head`.",
      ru: "Используйте два указателя: `prev = None` и `curr = head`.",
      en: "Maintain two pointers: `prev = None` and `curr = head`.",
    },
    {
      uz: "`curr.next = prev` yozishdan oldin `next_node = curr.next` ni saqlang.",
      ru: "До перезаписи `curr.next = prev` сохраните `next_node = curr.next`.",
      en: "Store `next_node = curr.next` BEFORE assigning `curr.next = prev`.",
    },
    {
      uz: "So'ngra `prev = curr` va `curr = next_node` qilib oldinga siljing. Sikl tugaganda `prev` yangi bosh (`head`) bo'ladi.",
      ru: "Затем сдвиньте `prev = curr` и `curr = next_node`. После цикла `prev` станет новой головой списка.",
      en: "Advance `prev = curr` and `curr = next_node`. When the loop ends, `prev` is the new head.",
    },
  ],
  bruteForce: {
    title: {
      uz: "1-usul: Qo'shimcha massivga yig'ib teskari qilish",
      ru: "Подход 1: Через дополнительный массив",
      en: "Approach 1: Extra Array Copy",
    },
    summary: {
      uz: "Qiymatlarni ro'yxatga yig'ib, `O(n)` qo'shimcha xotira bilan teskari qaytaradi.",
      ru: "Собирает значения в массив и разворачивает их с `O(n)` дополнительной памяти.",
      en: "Collects values into an auxiliary list and reverses them using `O(n)` extra space.",
    },
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Ko'rsatkichlarni joyida o'zgartirish o'rniga qo'shimcha massiv ishlatadi.",
      ru: "Использует дополнительную память вместо разворота ссылок на месте.",
      en: "Uses extra memory instead of reversing pointers in-place.",
    },
    code: `def reverse_linked_list(values):
    return values[::-1]`,
  },
  optimal: {
    title: {
      uz: "2-usul: Joyida ko'rsatkichlarni burish (O(1) xotira)",
      ru: "Подход 2: Разворот указателей на месте (O(1) памяти)",
      en: "Approach 2: Iterative In-Place Pointer Reversal",
    },
    summary: {
      uz: "`prev`, `curr`, `next_node` uchligi bilan har bir tugun strelkasini joyida teskari yo'naltiradi.",
      ru: "Тройка указателей `prev`, `curr`, `next_node` разворачивает все связи за один проход.",
      en: "Uses `prev`, `curr`, and `next_node` to reverse every node link in one pass.",
    },
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    complexityNote: {
      uz: "Faqat 3 ta ko'rsatkich o'zgaruvchisi ishlatiladi — qo'shimcha xotira O(1).",
      ru: "Используются только 3 указателя — дополнительная память O(1).",
      en: "Only 3 pointer variables are allocated — constant O(1) extra space.",
    },
    code: REVERSE_LINKED_LIST_EDITOR_CODE,
  },
  commonMistakes: [
    {
      uz: "`next_node` ni saqlamasdan `curr.next = prev` yozib, keyingi tugunlarni yo'qotish.",
      ru: "Перезаписать `curr.next = prev` до сохранения `next_node`, потеряв хвост списка.",
      en: "Overwriting `curr.next = prev` before saving `next_node`, breaking the chain.",
    },
    {
      uz: "Sikl tugagandan keyin `prev` o'rniga `curr` (`None`) ni qaytarib yuborish.",
      ru: "Вернуть `curr` (`None`) вместо `prev` после завершения цикла.",
      en: "Returning `curr` (which is `None`) instead of `prev` after the loop ends.",
    },
    {
      uz: "Bo'sh ro'yxat (`[]`) yoki 1 ta tugunli holatni tekshirmaslik.",
      ru: "Не проверить пустой список (`[]`) или список из одного элемента.",
      en: "Failing to handle an empty list (`[]`) or single-node list.",
    },
  ],
  relatedSlugs: ["valid-brackets", "move-zeros-end", "binary-search-index"],
  animation: {
    kind: "reverse-linked-list",
    title: {
      uz: "Reverse Linked List: Ko'rsatkichlarni teskari burish",
      ru: "Reverse Linked List: Анимация разворота указателей",
      en: "Reverse Linked List: Pointer Reversal Animation",
    },
    subtitle: {
      uz: "`prev`, `curr` va `next_node` ko'rsatkichlari har bir qadamda strelkani qanday burishini ko'ring.",
      ru: "Посмотрите, как `prev`, `curr` и `next_node` пошагово разворачивают стрелки узлов.",
      en: "See how `prev`, `curr`, and `next_node` flip each node pointer step by step.",
    },
    codeLines: REVERSE_LINKED_LIST_OPTIMAL_CODE.split("\n"),
    editorCode: REVERSE_LINKED_LIST_EDITOR_CODE,
    presets: [
      { id: "rll1", label: "head = [1, 2, 3, 4, 5]", nodes: [1, 2, 3, 4, 5] },
      { id: "rll2", label: "head = [10, 20, 30]", nodes: [10, 20, 30] },
      { id: "rll3", label: "head = [7]", nodes: [7] },
    ],
  },
};

const MERGE_INTERVALS_GUIDE: ProblemLearningGuide = {
  slug: "merge-overlapping-intervals",
  topics: [
    { uz: "Oraliqlar (Intervals)", ru: "Интервалы", en: "Intervals" },
    { uz: "Saralash", ru: "Сортировка", en: "Sorting" },
  ],
  ioExplanation: {
    uz: "Kirish: `[start, end]` juftliklar ro'yxati `intervals`. Chiqish: barcha kesishuvchi oraliqlar birlashtirilgan ro'yxat.",
    ru: "Вход: список отрезков `[start, end]`. Выход: новый список, где все пересекающиеся интервалы объединены.",
    en: "Input: a list of `[start, end]` intervals. Output: a list with all overlapping intervals merged.",
  },
  visualExamples: [],
  intuition: {
    uz: "Agar oraliqlarni boshlanish nuqtasi (`start`) bo'yicha saralab olsak, kesishadigan oraliqlar doimo yonma-yon keladi! Shunda faqat oxirgi birlashtirilgan oraliqning tugashi (`merged[-1][1]`) bilan keyingi oraliq boshlanishini (`start`) solishtirish kifoya.",
    ru: "Если отсортировать интервалы по началу (`start`), все пересекающиеся отрезки окажутся рядом. Достаточно сравнивать начало нового интервала `start` с концом последнего добавленного `merged[-1][1]`.",
    en: "Once sorted by start time, any overlapping intervals sit next to each other. We only need to compare `start` against the end of the last merged interval `merged[-1][1]`.",
  },
  hints: [
    {
      uz: "Avval `intervals.sort(key=lambda x: x[0])` bilan boshlanish nuqtasi bo'yicha saralang.",
      ru: "Сначала отсортируйте список по первому элементу: `intervals.sort(key=lambda x: x[0])`.",
      en: "First sort the intervals by start coordinate: `intervals.sort(key=lambda x: x[0])`.",
    },
    {
      uz: "`merged` ro'yxatini birinchi oraliq bilan boshlang.",
      ru: "Начните результирующий список `merged` с первого интервала.",
      en: "Initialize `merged` with a copy of the first interval.",
    },
    {
      uz: "Agar `start <= merged[-1][1]` bo'lsa, kesishadi — `merged[-1][1] = max(merged[-1][1], end)` qilib kengaytiring.",
      ru: "Если `start <= merged[-1][1]`, интервалы пересекаются — обновите конец через `max(merged[-1][1], end)`.",
      en: "If `start <= merged[-1][1]`, they overlap — update `merged[-1][1] = max(merged[-1][1], end)`.",
    },
  ],
  bruteForce: {
    title: {
      uz: "1-usul: Har bir oraliqni qolganlari bilan tekshirish",
      ru: "Подход 1: Сравнение всех пар интервалов",
      en: "Approach 1: Pairwise Overlap Checks",
    },
    summary: {
      uz: "Saralamasdan har bir juftlik kesishishini qayta-qayta tekshiradi.",
      ru: "Без сортировки многократно проверяет пересечения всех пар.",
      en: "Checks pairs repeatedly without sorting first.",
    },
    timeComplexity: "O(n²)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Oraliqlar tartibsiz bo'lgani uchun har bir birlashishdan keyin qayta tekshirish kerak.",
      ru: "Без сортировки после каждого слияния приходится перепроверять пары.",
      en: "Without sorting, merging two intervals may create new overlaps with earlier ones.",
    },
    code: `# Pairwise merging without initial sort takes O(n^2) passes`,
  },
  optimal: {
    title: {
      uz: "2-usul: Saralash + Bir o'tishda birlashtirish (Optimal)",
      ru: "Подход 2: Сортировка + Один проход (Оптимальный)",
      en: "Approach 2: Sort & Single-Pass Merge (Optimal)",
    },
    summary: {
      uz: "O(n log n) saralashdan keyin O(n) da barcha kesishuvchi oraliqlarni birlashtiradi.",
      ru: "После сортировки за O(n log n) объединяет все пересечения за один проход O(n).",
      en: "Sorts in O(n log n) and merges all overlaps in a single O(n) scan.",
    },
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Saralash vaqti ustunlik qiladi: O(n log n).",
      ru: "Общее время определяется сортировкой: O(n log n).",
      en: "Dominated by sorting cost O(n log n); output list uses O(n) space.",
    },
    code: MERGE_INTERVALS_OPTIMAL_CODE,
  },
  commonMistakes: [
    {
      uz: "Oraliqlarni saralamasdan birlashtirishga urinish (masalan `[[2,6],[1,3]]`).",
      ru: "Попытка объединять без предварительной сортировки (например `[[2,6],[1,3]]`).",
      en: "Forgetting to sort `intervals` before scanning.",
    },
    {
      uz: "`merged[-1][1] = end` deb yozish — `[1, 5]` va `[2, 3]` birlashganda `5` yo'qolib `3` bo'lib qoladi (`max` kerak!).",
      ru: "Присвоить `merged[-1][1] = end` вместо `max(...)` — для `[1, 5]` и `[2, 3]` потеряется `5`.",
      en: "Setting `merged[-1][1] = end` instead of `max(merged[-1][1], end)` when one interval contains another.",
    },
    {
      uz: "Chegara tegib turgan holatni (`[1, 4]` va `[4, 5]`) `start < end` deb o'tkazib yuborish (`<=` kerak).",
      ru: "Использовать `<` вместо `<=` для соприкасающихся отрезков (`[1, 4]` и `[4, 5]`).",
      en: "Using `<` instead of `<=` and missing touching endpoints like `[1, 4]` and `[4, 5]`.",
    },
  ],
  relatedSlugs: ["binary-search-index", "max-subarray-kadane", "two-sum-indices"],
  animation: {
    kind: "merge-intervals",
    title: {
      uz: "Merge Intervals: Vaqt chizig'ida birlashtirish",
      ru: "Merge Intervals: Объединение на числовой оси",
      en: "Merge Intervals: Timeline Merge Animation",
    },
    subtitle: {
      uz: "Saralangan oraliqlar qanday kesishishi va `merged` ro'yxatida kengayishini ko'ring.",
      ru: "Наблюдайте, как отсортированные отрезки пересекаются и объединяются в `merged`.",
      en: "Watch sorted intervals overlap and expand on the number timeline.",
    },
    codeLines: MERGE_INTERVALS_OPTIMAL_CODE.split("\n"),
    presets: [
      { id: "mi1", label: "[[1,3], [2,6], [8,10], [15,18]]", intervals: [[1, 3], [2, 6], [8, 10], [15, 18]] },
      { id: "mi2", label: "[[1,4], [4,5]]", intervals: [[1, 4], [4, 5]] },
      { id: "mi3", label: "[[1,6], [2,4], [7,9]]", intervals: [[1, 6], [2, 4], [7, 9]] },
    ],
  },
};

const CLIMBING_STAIRS_GUIDE: ProblemLearningGuide = {
  slug: "climbing-stairs-ways",
  topics: [
    { uz: "Dinamik dasturlash (DP)", ru: "Динамическое программирование", en: "Dynamic Programming" },
    { uz: "Fibonachchi qonuniyati", ru: "Рекуррента Фибоначчи", en: "Fibonacci Recurrence" },
  ],
  ioExplanation: {
    uz: "Kirish: zinapoya pog'onalari soni `n`. Har safar `1` yoki `2` pog'ona chiqish mumkin. Chiqish: `n`-pog'onaga chiqishning jami usullari soni.",
    ru: "Вход: количество ступенек `n`. За шаг можно подняться на `1` или `2` ступеньки. Выход: общее число различных способов.",
    en: "Input: number of stairs `n`, stepping `1` or `2` at a time. Output: total distinct ways to reach step `n`.",
  },
  visualExamples: [],
  intuition: {
    uz: "`i`-pog'onaga faqat ikki joydan yetib kelish mumkin: `(i - 1)`-pog'onadan `+1` qadam tashlab, yoki `(i - 2)`-pog'onadan `+2` qadam tashlab. Demak, `dp[i] = dp[i - 1] + dp[i - 2]`!",
    ru: "На ступеньку `i` можно попасть только двумя способами: с `(i - 1)` (+1 шаг) или с `(i - 2)` (+2 шага). Поэтому `dp[i] = dp[i - 1] + dp[i - 2]`.",
    en: "You can reach step `i` only from step `i - 1` (+1) or step `i - 2` (+2). Therefore `dp[i] = dp[i - 1] + dp[i - 2]`.",
  },
  hints: [
    {
      uz: "Kichik qiymatlarni tekshiring: `n = 1` -> `1` usul, `n = 2` -> `2` usul (`1+1`, `2`), `n = 3` -> `3` usul.",
      ru: "Проверьте малые значения: `n = 1` -> `1`, `n = 2` -> `2`, `n = 3` -> `3`.",
      en: "Check small cases: `n = 1` -> `1`, `n = 2` -> `2` (`1+1`, `2`), `n = 3` -> `3`.",
    },
    {
      uz: "Oddiy rekursiya `ways(n-1) + ways(n-2)` bir xil qiymatlarni qayta-qayta hisoblaydi (`O(2^n)`).",
      ru: "Простая рекурсия `ways(n-1) + ways(n-2)` пересчитывает одни и те же подзадачи (`O(2^n)`).",
      en: "Plain recursion `ways(n-1) + ways(n-2)` recomputes overlapping subproblems in `O(2^n)`.",
    },
    {
      uz: "`dp` jadvalini `dp[1] = 1, dp[2] = 2` dan boshlab `3..n` gacha to'ldiring.",
      ru: "Заполните таблицу `dp` снизу вверх от `dp[1] = 1, dp[2] = 2` до `n`.",
      en: "Fill a `dp` table bottom-up from `dp[1] = 1, dp[2] = 2` up to `dp[n]`.",
    },
  ],
  bruteForce: {
    title: {
      uz: "1-usul: Oddiy Rekursiya",
      ru: "Подход 1: Простая рекурсия",
      en: "Approach 1: Naive Recursion",
    },
    summary: {
      uz: "Har bir pog'onada 2 ta tarmoqqa bo'linadi, takroriy hisoblashlar juda ko'p.",
      ru: "На каждом шаге ветвится на два вызова с экспоненциальным ростом.",
      en: "Branches into two recursive calls at every step without memoization.",
    },
    timeComplexity: "O(2ⁿ)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "n = 40 da milliardlab chaqiruvlar bajariladi (timeout).",
      ru: "При n = 40 выполняет миллиарды вызовов (превышение лимита времени).",
      en: "For n = 40, billions of redundant calls cause timeouts.",
    },
    code: `def climb_stairs(n):
    if n <= 2:
        return n
    return climb_stairs(n - 1) + climb_stairs(n - 2)`,
  },
  optimal: {
    title: {
      uz: "2-usul: Dinamik dasturlash jadvali (DP)",
      ru: "Подход 2: Таблица DP (Оптимальный)",
      en: "Approach 2: Bottom-Up DP Table (Optimal)",
    },
    summary: {
      uz: "Har bir pog'ona qiymatini faqat bir marta hisoblab `dp[i]` da saqlaydi.",
      ru: "Вычисляет каждое состояние ровно один раз и сохраняет в `dp[i]`.",
      en: "Computes each step once and stores it in `dp[i]`.",
    },
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    complexityNote: {
      uz: "Faqat oxirgi 2 qiymatni (`a, b`) saqlab xotirani O(1) gacha tushirish ham mumkin.",
      ru: "Храня только два последних значения (`a, b`), память можно сжать до O(1).",
      en: "Can be further space-optimized to O(1) by tracking just the previous two values.",
    },
    code: CLIMBING_STAIRS_OPTIMAL_CODE,
  },
  commonMistakes: [
    {
      uz: "`n = 1` yoki `n = 2` asosiy holatlarini tekshirmasdan `dp[2]` ga murojaat qilish (`IndexError`).",
      ru: "Обращение к `dp[2]` без проверки `if n <= 2: return n` (`IndexError`).",
      en: "Accessing `dp[2]` when `n == 1` without checking `if n <= 2`.",
    },
    {
      uz: "Rekursiv yechim yozib, katta `n` larda vaqt limitidan (Timeout) yiqilish.",
      ru: "Использование рекурсии без мемоизации, приводящее к Timeout на больших `n`.",
      en: "Submitting unmemoized recursion and hitting timeout on larger `n`.",
    },
    {
      uz: "`dp` jadvali uzunligini `n` deb olib `dp[n]` da `IndexError` olish (`n + 1` kerak).",
      ru: "Создать массив длиной `n` вместо `n + 1` и получить ошибку на `dp[n]`.",
      en: "Allocating `dp` of length `n` instead of `n + 1`.",
    },
  ],
  relatedSlugs: ["coin-change-min", "max-subarray-kadane", "two-sum-indices"],
  animation: {
    kind: "climbing-stairs",
    title: {
      uz: "Climbing Stairs: Zinapoya va DP jadvali",
      ru: "Climbing Stairs: Лестница и таблица DP",
      en: "Climbing Stairs: Stairs & DP Recurrence Animation",
    },
    subtitle: {
      uz: "`+1` va `+2` qadam tanlovlari `dp[i] = dp[i-1] + dp[i-2]` jadvalini qanday to'ldirishini ko'ring.",
      ru: "Наблюдайте, как шаги `+1` и `+2` формируют значения `dp[i] = dp[i-1] + dp[i-2]`.",
      en: "Watch `+1` and `+2` step choices populate `dp[i] = dp[i-1] + dp[i-2]`.",
    },
    codeLines: CLIMBING_STAIRS_OPTIMAL_CODE.split("\n"),
    presets: [
      { id: "cs1", label: "n = 5", n: 5 },
      { id: "cs2", label: "n = 4", n: 4 },
      { id: "cs3", label: "n = 6", n: 6 },
    ],
  },
};

export const PROBLEM_GUIDES: Record<string, ProblemLearningGuide> = {
  "two-sum-indices": TWO_SUM_GUIDE,
  "binary-search-index": BINARY_SEARCH_GUIDE,
  "valid-brackets": VALID_BRACKETS_GUIDE,
  "reverse-linked-list": REVERSE_LINKED_LIST_GUIDE,
  "merge-overlapping-intervals": MERGE_INTERVALS_GUIDE,
  "climbing-stairs-ways": CLIMBING_STAIRS_GUIDE,
};

export function getProblemGuide(slug: string): ProblemLearningGuide | undefined {
  return PROBLEM_GUIDES[slug];
}
