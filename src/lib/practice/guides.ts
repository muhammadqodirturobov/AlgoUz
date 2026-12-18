import type { LocalizedText } from "./types";
import type { WalkthroughPresetInput } from "./walkthroughTraces";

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
    }
  | {
      kind: "step-walkthrough";
      title: LocalizedText;
      subtitle: LocalizedText;
      codeLines: string[];
      editorCode?: string;
      presets: WalkthroughPresetInput[];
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

const WALKTHROUGH_CODES: Record<string, string> = {
  "sum-of-positives": `def sum_positives(nums):
    total = 0
    for x in nums:
        if x > 0:
            total += x
    return total`,
  "count-vowels": `def count_vowels(s):
    vowels = set("aeiouAEIOU")
    count = 0
    for ch in s:
        if ch in vowels:
            count += 1
    return count`,
  "reverse-words-order": `def reverse_words(s):
    words = s.split()
    words.reverse()
    return " ".join(words)`,
  "is-palindrome-clean": `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum(): left += 1
        while left < right and not s[right].isalnum(): right -= 1
        if s[left].lower() != s[right].lower(): return False
        left, right = left + 1, right - 1
    return True`,
  "first-unique-char": `def first_unique_char(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1`,
  "move-zeros-end": `def move_zeros(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums`,
  "max-subarray-kadane": `def max_subarray(nums):
    curr = best = nums[0]
    for x in nums[1:]:
        curr = max(x, curr + x)
        best = max(best, curr)
    return best`,
  "longest-unique-substring": `def longest_unique_substring(s):
    last_seen = {}
    left = best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
  "coin-change-min": `def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x:
                dp[x] = min(dp[x], dp[x - c] + 1)
    return dp[amount] if dp[amount] <= amount else -1`,
  "lower-bound-insert": `def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
  "subarray-sum-equals-k": `def subarray_sum_k(nums, k):
    freq = {0: 1}
    prefix = total = 0
    for x in nums:
        prefix += x
        total += freq.get(prefix - k, 0)
        freq[prefix] = freq.get(prefix, 0) + 1
    return total`,
};


const EXTRA_PROBLEM_GUIDES: Record<string, ProblemLearningGuide> = {
  "sum-of-positives": {
    slug: "sum-of-positives",
    topics: [
      { uz: "Massiv bo'ylab yurish", ru: "Обход массива", en: "Array Traversal" },
      { uz: "Shartli filtrlash", ru: "Условная фильтрация", en: "Conditional Filtering" },
      { uz: "Akkumulyator naqshi", ru: "Паттерн аккумулятора", en: "Accumulator Pattern" },
    ],
    ioExplanation: {
      uz: "Kirish sifatida butun sonlar ro'yxati `nums` beriladi (musbat, manfiy va `0` bo'lishi mumkin). Vazifa — faqat `x > 0` shartini qanoatlantiruvchi sonlar yig'indisini qaytarish. Agar musbat son bo'lmasa yoki ro'yxat bo'sh bo'lsa, natija `0` bo'ladi.",
      ru: "На вход подаётся список целых чисел `nums`, где могут быть положительные числа, отрицательные числа и `0`. Нужно вернуть сумму только тех элементов, для которых `x > 0`. Если положительных чисел нет или список пуст, ответ равен `0`.",
      en: "Given an integer list `nums` that may contain positive, negative, and `0` values, return the sum of all elements strictly greater than `0` (`x > 0`). If the list is empty or has no positive elements, return `0`.",
    },
    visualExamples: [],
    intuition: {
      uz: "Bir nechta tanlangan qiymatni jamlash uchun odatda `total = 0` nomli bitta akkumulyator o'zgaruvchi yetadi. Ro'yxatning har bir elementini bir marta ko'zdan kechiramiz: agar `x > 0` bo'lsa, uni `total` ga qo'shamiz; `0` hamda manfiy sonlarni shunchaki o'tkazib yuboramiz. Shu bilan ortiqcha ro'yxat yaratmasdan aniq natijaga erishamiz.",
      ru: "Чтобы сложить подходящие элементы, достаточно одного счётчика-аккумулятора `total = 0`. Проходим по списку слева направо ровно один раз: если `x > 0`, прибавляем `x` к `total`, а `0` и отрицательные числа пропускаем. Это не требует дополнительной памяти под новый список.",
      en: "To accumulate selected values, you only need a single running variable `total = 0`. Scan `nums` once from left to right: whenever `x > 0`, add `x` to `total`; skip `0` and negatives. Tracking a running sum avoids allocating an intermediate filtered list.",
    },
    hints: [
      {
        uz: "Natijani yig'ib borish uchun boshida `total = 0` o'zgaruvchisini e'lon qiling.",
        ru: "Заведите переменную `total = 0` перед циклом для накопления суммы.",
        en: "Start with an accumulator variable `total = 0` before scanning the list.",
      },
      {
        uz: "Nol (`0`) musbat son emas — shartni `x >= 0` emas, `x > 0` tarzida yozing.",
        ru: "Ноль (`0`) не считается положительным числом — проверяйте строгое условие `x > 0`, а не `x >= 0`.",
        en: "Zero (`0`) is not positive — check strictly `x > 0` rather than `x >= 0`.",
      },
      {
        uz: "Barcha elementlar manfiy bo'lsa ham `total = 0` qaytishi uchun sikldan tashqarida qiymatni qaytaring.",
        ru: "Возвращайте `total` после завершения цикла — тогда для пустого списка или одних отрицательных чисел автоматически вернётся `0`.",
        en: "Return `total` after the loop ends so empty inputs or all-negative inputs naturally produce `0`.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Oraliq ro'yxat yaratish usuli",
        ru: "Через промежуточный список",
        en: "Filter Into a New List",
      },
      summary: {
        uz: "Avval barcha musbat sonlarni alohida ro'yxatga yig'ib, so'ng `sum()` bilan qo'shish ham mumkin, ammo bu ortiqcha xotira ishlatadi.",
        ru: "Можно сначала собрать все положительные числа в отдельный список, а затем вызвать `sum()`, но это тратит лишнюю память.",
        en: "Collecting positive numbers into a new list before calling `sum()` works, but allocates up to `O(n)` extra memory unnecessarily.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Har bir element bir marta tekshiriladi (`O(n)`), biroq barcha sonlar musbat bo'lsa yangi ro'yxat `O(n)` joy egallaydi.",
        ru: "Каждый элемент проверяется один раз (`O(n)`), но при всех положительных элементах копия списка занимает `O(n)` памяти.",
        en: "Touches every item (`O(n)` time), while storing a filtered copy uses `O(n)` auxiliary space in the worst case.",
      },
      code: `def sum_positives(nums):
    positives = [x for x in nums if x > 0]
    return sum(positives)`,
    },
    optimal: {
      title: {
        uz: "Yagona o'tish va O(1) xotira",
        ru: "Один проход и O(1) памяти",
        en: "Single Pass With O(1) Memory",
      },
      summary: {
        uz: "Faqat bitta `total` o'zgaruvchisida yig'indini yangilab boramiz — qo'shimcha massiv kerak emas.",
        ru: "Обновляем единственную переменную `total` прямо во время обхода без создания нового списка.",
        en: "Maintain one scalar `total` variable while scanning once — no extra array allocation needed.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Har bir elementga bir martadan murojaat qilinadi (`O(n)`), xotirada esa faqat `total` va sikl o'zgaruvchisi saqlanadi (`O(1)`).",
        ru: "Ровно один проход по `n` элементам (`O(n)`), используется только константная память под `total` (`O(1)`).",
        en: "Visits each element once (`O(n)` time) and keeps only scalar variables in memory (`O(1)` space).",
      },
      code: WALKTHROUGH_CODES["sum-of-positives"],
    },
    commonMistakes: [
      {
        uz: "`x >= 0` shartini yozish: garchi nol yig'indini o'zgartirmasa-da, boshqa filtrlash masalalarida hisobni buzishi mumkin — `x > 0` aniqroq.",
        ru: "Писать `x >= 0` вместо `x > 0`: здесь ноль не меняет сумму, но смешение границ часто ломает похожие задачи.",
        en: "Writing `x >= 0` instead of `x > 0`: zero does not alter the sum here, yet loose inequality bounds cause bugs in related count or filter tasks.",
      },
      {
        uz: "Sikl ichida erta `return` yozib qo'yish — birinchi elementdan keyinoq funksiya to'xtab qoladi.",
        ru: "Поставить `return` внутри цикла — функция остановится уже после первого элемента.",
        en: "Returning inside the loop body, which exits after inspecting only the first item.",
      },
      {
        uz: "Akkumulyatorni `nums[0]` dan boshlash: agar `nums[0]` manfiy bo'lsa yoki ro'yxat bo'sh bo'lsa noto'g'ri natija chiqadi.",
        ru: "Инициализировать `total = nums[0]`: при отрицательном первом элементе или пустом списке ответ будет неверным.",
        en: "Initializing `total = nums[0]`: fails on empty arrays and wrongly includes a negative starting value.",
      },
    ],
    relatedSlugs: ["count-vowels", "move-zeros-end", "max-subarray-kadane"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Musbat sonlarni saralash va yig'ish yurishi",
        ru: "Пошаговая фильтрация и суммирование",
        en: "Positive Filter & Accumulator Walkthrough",
      },
      subtitle: {
        uz: "Har bir elementda `x > 0` sharti qanday tekshirilishini va `total` o'zgarishini kuzating.",
        ru: "Наблюдайте, как проверяется условие `x > 0` и обновляется переменная `total`.",
        en: "Track how each `x > 0` check updates `total` while skipping zero and negative numbers.",
      },
      codeLines: WALKTHROUGH_CODES["sum-of-positives"].split("\n"),
      presets: [
        { id: "sp1", label: "[-2, 5, 0, 3, -1, 4]", slug: "sum-of-positives", nums: [-2, 5, 0, 3, -1, 4] },
        { id: "sp2", label: "[-5, -1, 0, -3]", slug: "sum-of-positives", nums: [-5, -1, 0, -3] },
        { id: "sp3", label: "[7, 2, -4, 1]", slug: "sum-of-positives", nums: [7, 2, -4, 1] },
      ],
    },
  },

  "count-vowels": {
    slug: "count-vowels",
    topics: [
      { uz: "Satrlar bilan ishlash", ru: "Работа со строками", en: "String Traversal" },
      { uz: "Set orqali tezkor qidiruv", ru: "Поиск через множество (set)", en: "O(1) Set Membership" },
      { uz: "Hisoblagich naqshi", ru: "Паттерн счётчика", en: "Counting Pattern" },
    ],
    ioExplanation: {
      uz: "Kirish sifatida `s` satri beriladi (katta-kichik harflar, probellar va tinish belgilari bo'lishi mumkin). Ingliz alifbosidagi unli harflar (`a, e, i, o, u` hamda ularning katta shakllari) necha marta uchrashini qaytaring.",
      ru: "Дана строка `s`, которая может содержать заглавные и строчные буквы, пробелы и знаки препинания. Верните общее количество английских гласных (`a, e, i, o, u` в обоих регистрах).",
      en: "Given a string `s` that may mix uppercase letters, lowercase letters, spaces, and punctuation, return how many English vowels (`a, e, i, o, u` in either case) appear in `s`.",
    },
    visualExamples: [],
    intuition: {
      uz: "Unli harflar ro'yxatini `set('aeiouAEIOU')` ko'rinishida saqlasak, har bir belgi unli ekanini `ch in vowels` orqali `O(1)` vaqtda tekshiramiz. Satrni chapdan o'ngga o'tib, har bir mos belgida `count` ni `1` ga oshiramiz.",
      ru: "Хранение гласных в множестве `set('aeiouAEIOU')` позволяет проверять `ch in vowels` за `O(1)`. Достаточно один раз пройти по символам строки и увеличивать `count` при каждом совпадении.",
      en: "Storing vowels in a `set('aeiouAEIOU')` gives constant-time `O(1)` membership tests via `ch in vowels`. Scan every character once and increment `count` on each hit.",
    },
    hints: [
      {
        uz: "Katta (`A, E, I, O, U`) va kichik (`a, e, i, o, u`) unlilarning ikkalasini ham hisobga oling (yoki belgini `.lower()` bilan kichraytiring).",
        ru: "Учитывайте и заглавные (`A, E, I, O, U`), и строчные (`a, e, i, o, u`) гласные — либо переводите символ через `.lower()`.",
        en: "Handle both uppercase (`A, E, I, O, U`) and lowercase (`a, e, i, o, u`) vowels, or normalize with `.lower()`.",
      },
      {
        uz: "Har bir belgi uchun `ch in vowels` tekshiruvi tez bo'lishi uchun to'plam (`set`) dan foydalaning.",
        ru: "Используйте `set`, чтобы проверка принадлежности `ch in vowels` выполнялась быстро и читаемо.",
        en: "Use a `set` for `vowels` so checking `ch in vowels` is clear and constant-time.",
      },
      {
        uz: "Har xil belgilar (masalan, bir xil unli takrorlansa ham) har safar alohida sanalishi kerak — takrorlarni olib tashlamang.",
        ru: "Считайте каждое вхождение гласной, а не количество уникальных гласных (например, в `hello` ответ `2`).",
        en: "Count every occurrence of a vowel rather than distinct vowels (for instance, `hello` has `2`).",
      },
    ],
    bruteForce: {
      title: {
        uz: "Har bir belgini qo'lda solishtirish",
        ru: "Последовательная проверка условий",
        en: "Manual Chained Comparisons",
      },
      summary: {
        uz: "Har bir unli harfni uzun `if ch == 'a' or ch == 'e' ...` zanjiri bilan tekshirish ishlaydi, lekin ko'payib ketsa o'qish qiyinlashadi.",
        ru: "Длинная цепочка `if ch == 'a' or ch == 'e' ...` работает, но громоздка и легко ошибиться в одной из букв.",
        en: "Chaining `if ch == 'a' or ch == 'e' ...` comparisons works in `O(n)` time, yet becomes verbose and easy to mistype.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Agar `s.lower()` bilan yangi satr yaratilsa `O(n)` qo'shimcha xotira ishlatiladi.",
        ru: "Вызов `s.lower()` создаёт новую копию строки длины `n`, расходуя `O(n)` дополнительной памяти.",
        en: "Calling `s.lower()` allocates a lowercase copy of `s`, costing `O(n)` extra space.",
      },
      code: `def count_vowels(s):
    lowered = s.lower()
    count = 0
    for ch in lowered:
        if ch in ["a", "e", "i", "o", "u"]:
            count += 1
    return count`,
    },
    optimal: {
      title: {
        uz: "Doimiy hajmli set bilan bir martalik o'tish",
        ru: "Один проход с фиксированным set",
        en: "Single Pass With Fixed Vowel Set",
      },
      summary: {
        uz: "`vowels` to'plami faqat 10 ta belgidan iborat (`O(1)` xotira), satrdan esa nusxa ko'chirilmaydi.",
        ru: "Множество `vowels` всегда содержит 10 символов (`O(1)` памяти), а сама строка не копируется.",
        en: "Pre-build the 10-character `vowels` set (`O(1)` memory) and scan `s` directly without copying the string.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Satr uzunligi `n` bo'lsa `O(n)` vaqt va atigi 10 ta belgili `set` uchun `O(1)` xotira ketadi.",
        ru: "Линейное время `O(n)` по длине строки и константная память `O(1)` для набора из 10 гласных.",
        en: "Linear `O(n)` time over string characters and `O(1)` auxiliary space for the fixed 10-vowel set.",
      },
      code: WALKTHROUGH_CODES["count-vowels"],
    },
    commonMistakes: [
      {
        uz: "Katta harfli unlilarni (`A, E, I, O, U`) unutish — `AlgoUZ` so'zida `A` va `U` sanalmay qoladi.",
        ru: "Забыть заглавные гласные (`A, E, I, O, U`) — тогда в слове `AlgoUZ` буквы `A` и `U` потеряются.",
        en: "Forgetting uppercase vowels (`A, E, I, O, U`), which misses `A` and `U` in `AlgoUZ`.",
      },
      {
        uz: "`set(s)` orqali faqat noyob belgilarni sanash — bu takrorlangan unlilarni (`oo` yoki `ee`) bitta qilib qo'yadi.",
        ru: "Преобразовать строку в `set(s)` и потерять повторяющиеся гласные.",
        en: "Converting `s` into `set(s)`, which collapses repeated vowels instead of counting every occurrence.",
      },
      {
        uz: "Ingliz unlilaridan tashqari `y` harfini qo'shib yuborish — masala shartida faqat `a, e, i, o, u` ko'zda tutilgan.",
        ru: "Включить букву `y` в список гласных — по условию задачи учитываются только `a, e, i, o, u`.",
        en: "Adding `y` to the vowel set — this problem defines vowels strictly as `a, e, i, o, u`.",
      },
    ],
    relatedSlugs: ["sum-of-positives", "first-unique-char", "is-palindrome-clean"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Unli harflarni tekshirish yurishi",
        ru: "Пошаговый подсчёт гласных",
        en: "Vowel Scan Walkthrough",
      },
      subtitle: {
        uz: "Har bir belgida `ch in vowels` tekshiruvi va `count` qiymatini kuzating.",
        ru: "Отслеживайте проверку `ch in vowels` и рост счётчика `count`.",
        en: "Watch each character tested against `vowels` and see `count` update live.",
      },
      codeLines: WALKTHROUGH_CODES["count-vowels"].split("\n"),
      presets: [
        { id: "cv1", label: '"AlgoUZ!"', slug: "count-vowels", s: "AlgoUZ!" },
        { id: "cv2", label: '"skyline"', slug: "count-vowels", s: "skyline" },
        { id: "cv3", label: '"Education"', slug: "count-vowels", s: "Education" },
      ],
    },
  },

  "reverse-words-order": {
    slug: "reverse-words-order",
    topics: [
      { uz: "Satrni bo'laklash", ru: "Разбиение строки", en: "String Tokenization" },
      { uz: "Bo'shliqlarni tozalash", ru: "Нормализация пробелов", en: "Whitespace Normalization" },
      { uz: "Teskari tartib", ru: "Разворот порядка", en: "Word Order Reversal" },
    ],
    ioExplanation: {
      uz: "Kirishda probellar bilan ajratilgan so'zlardan iborat `s` satri beriladi; boshida, oxirida yoki so'zlar orasida bir nechta probel bo'lishi mumkin. So'zlarning tartibini teskarisiga o'girib, ularni bitta probel bilan birlashtirib qaytaring.",
      ru: "На вход подаётся строка `s` со словами, разделёнными пробелами; возможны лишние пробелы в начале, конце или между словами. Верните строку с обратным порядком слов, объединённых ровно одним пробелом.",
      en: "Given a string `s` containing words separated by whitespace (possibly with leading, trailing, or repeated spaces), return the words in reversed order separated by a single space.",
    },
    visualExamples: [],
    intuition: {
      uz: "Agar `s.split(' ')` ishlatsak, ketma-ket ikki probel orasida bo'sh satr `''` paydo bo'ladi. Python-da argumentsiz `s.split()` esa barcha ortiqcha probellarni avtomatik olib tashlab, toza so'zlar ro'yxatini beradi. Keyin ro'yxatni teskari qilib `' '.join(words)` bilan birlashtiramiz.",
      ru: "Вызов `s.split(' ')` оставляет пустые строки `''` на месте двойных пробелов. А вот `s.split()` без аргументов в Python автоматически удаляет лишние пробелы по краям и между словами. Остаётся развернуть список и соединить через `' '.join(words)`.",
      en: "Calling `s.split(' ')` preserves empty `''` tokens wherever two spaces touch. By contrast, argument-free `s.split()` automatically trims leading/trailing whitespace and collapses multiple spaces into clean word tokens, which you reverse and join with a single `' '`.",
    },
    hints: [
      {
        uz: "`s.split(' ')` o'rniga argumentsiz `s.split()` dan foydalaning — u ko'p probellarni o'zi tozalaydi.",
        ru: "Используйте `s.split()` без аргументов вместо `s.split(' ')`, чтобы сразу убрать лишние пробелы.",
        en: "Use `s.split()` with no arguments instead of `s.split(' ')` to ignore extra spaces automatically.",
      },
      {
        uz: "So'zlar ichidagi harflar tartibi o'zgarmaydi — faqat so'zlarning o'rni almashadi.",
        ru: "Буквы внутри каждого слова остаются в прежнем порядке — разворачивается только порядок самих слов.",
        en: "Keep characters inside each word in their original order — reverse only the word list.",
      },
      {
        uz: "Natijani yig'ishda har bir so'zdan keyin probel qo'shish o'rniga `' '.join(words)` ishlating.",
        ru: "Собирайте итоговую строку через `' '.join(words)`, чтобы не получить лишний пробел в конце.",
        en: "Assemble the result with `' '.join(words)` to avoid a trailing space.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Qo'lda so'zlarni ajratib, satrga ulash",
        ru: "Ручной разбор слов и конкатенация",
        en: "Manual Token Scan & Rebuilding",
      },
      summary: {
        uz: "Probel bo'lmagan belgilar guruhini qo'lda yig'ib, ro'yxat oxiridan boshiga qarab yangi satr qurish.",
        ru: "Вручную выделять непробельные фрагменты и затем собирать результат с конца.",
        en: "Parse non-space slices manually with an index loop, then rebuild the output string backward.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "So'zlarni satrga `+` bilan ulayversak har safar nusxa ko'chirilishi mumkin (`O(n^2)` xavfi), shuning uchun baribir `join` ma'qul.",
        ru: "Конкатенация строк через `+` в цикле способна дать `O(n^2)`, поэтому сборка через список и `join` надёжнее.",
        en: "Repeated `+` string concatenation inside a loop risks `O(n^2)` copying; building a list then calling `join` keeps it `O(n)`.",
      },
      code: `def reverse_words(s):
    words = []
    i, n = 0, len(s)
    while i < n:
        while i < n and s[i] == " ":
            i += 1
        start = i
        while i < n and s[i] != " ":
            i += 1
        if start < i:
            words.append(s[start:i])
    return " ".join(words[::-1])`,
    },
    optimal: {
      title: {
        uz: "Split, in-place teskari qilish va Join",
        ru: "Split, разворот списка и Join",
        en: "Whitespace Split + In-Place Reverse + Join",
      },
      summary: {
        uz: "`s.split()` toza tokenlar ro'yxatini tuzadi, `words.reverse()` ro'yxatni joyida teskari qiladi, `' '.join(words)` esa yakuniy satrni qaytaradi.",
        ru: "`s.split()` извлекает чистый список слов, `words.reverse()` разворачивает его на месте, а `' '.join(words)` формирует итоговую строку.",
        en: "Tokenize cleanly with `s.split()`, reverse the word references in place with `words.reverse()`, and join once with `' '`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Har bir belgi `O(n)` vaqtda qayta ishlanadi; Python satrlari o'zgarmas (`immutable`) bo'lgani uchun chiqish satri `O(n)` xotira egallaydi.",
        ru: "Обработка каждого символа за `O(n)` времени; так как строки в Python неизменяемы, результат занимает `O(n)` памяти.",
        en: "Runs in linear `O(n)` time; because Python strings are immutable, storing tokens and the output string uses `O(n)` space.",
      },
      code: WALKTHROUGH_CODES["reverse-words-order"],
    },
    commonMistakes: [
      {
        uz: "`s[::-1]` ishlatib qo'yish — bu butun satrni harfma-harf teskari qiladi (`hello world` → `dlrow olleh`).",
        ru: "Использовать `s[::-1]` — так переворачиваются буквы внутри каждого слова (`hello world` → `dlrow olleh`).",
        en: "Returning `s[::-1]`, which reverses characters inside each word (`hello world` -> `dlrow olleh`).",
      },
      {
        uz: "`s.split(' ')` ishlatish — `'a  b'` uchun `['a', '', 'b']` berib, natijada ikkita ketma-ket probel chiqaradi.",
        ru: "Вызывать `s.split(' ')`: для `'a  b'` получится `['a', '', 'b']`, что оставит лишние пробелы.",
        en: "Using `s.split(' ')`: on `'a  b'`, it emits empty tokens `''` and preserves duplicate spaces.",
      },
      {
        uz: "Faqat probellardan iborat satr (`'   '`) kelganda to'g'ri ishlamaslik — `s.split()` bo'sh ro'yxat beradi va `''.join([])` to'g'ri `''` qaytaradi.",
        ru: "Забыть случай строки из одних пробелов (`'   '`): `s.split()` корректно даёт `[]`, а `' '.join([])` возвращает `''`.",
        en: "Mishandling whitespace-only input `'   '` — `s.split()` cleanly returns `[]`, yielding `''`.",
      },
    ],
    relatedSlugs: ["is-palindrome-clean", "move-zeros-end", "count-vowels"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "So'zlarni ajratish va teskari birlashtirish",
        ru: "Разбиение и разворот порядка слов",
        en: "Split, Reverse Words & Join Walkthrough",
      },
      subtitle: {
        uz: "Avval toza so'zlar ajratiladi, so'ng ro'yxat teskari o'girilib bitta probel bilan ulanadi.",
        ru: "Сначала извлекаются слова без лишних пробелов, затем их порядок разворачивается.",
        en: "Inspect whitespace tokenization, in-place word reversal, and single-space joining.",
      },
      codeLines: WALKTHROUGH_CODES["reverse-words-order"].split("\n"),
      presets: [
        { id: "rw1", label: '"  algo   uzbek  practice "', slug: "reverse-words-order", s: "  algo   uzbek  practice " },
        { id: "rw2", label: '"code faster today"', slug: "reverse-words-order", s: "code faster today" },
        { id: "rw3", label: '"   "', slug: "reverse-words-order", s: "   " },
      ],
    },
  },

  "is-palindrome-clean": {
    slug: "is-palindrome-clean",
    topics: [
      { uz: "Ikki ko'rsatkich", ru: "Два указателя", en: "Two Pointers" },
      { uz: "Simmetriyani tekshirish", ru: "Проверка симметрии", en: "Palindrome Validation" },
      { uz: "Belgilarni filtrlash", ru: "Фильтрация символов", en: "Alphanumeric Filtering" },
    ],
    ioExplanation: {
      uz: "Kirishda `s` satri beriladi. Faqat harf va raqamlar (`isalnum()`) hisobga olinib, katta-kichik harf farqisiz (`lower()`) chapdan o'ngga ham, o'ngdan chapga ham bir xil o'qilsa `True`, aks holda `False` qaytaring.",
      ru: "Дана строка `s`. Игнорируя пробелы, знаки препинания и регистр букв, верните `True`, если оставшиеся буквы и цифры читаются одинаково слева направо и справа налево, иначе `False`.",
      en: "Given a string `s`, ignore non-alphanumeric characters and letter casing. Return `True` if the remaining alphanumeric characters read the same forward and backward, otherwise `False`.",
    },
    visualExamples: [],
    intuition: {
      uz: "Yangi tozalangan satr yaratish shart emas: bitta `left = 0` ko'rsatkichini boshiga, `right = len(s) - 1` ko'rsatkichini oxiriga qo'yamiz. Har safar harf/raqam bo'lmagan belgilarni sakrab o'tib, `s[left].lower()` va `s[right].lower()` ni solishtiramiz. Birinchi nomutanosiblikda darhol `False` qaytamiz.",
      ru: "Создавать очищенную копию строки необязательно: ставим `left = 0` в начало и `right = len(s) - 1` в конец. Пропускаем неалфавитно-цифровые символы, сравниваем `s[left].lower()` с `s[right].lower()`, и при первом несовпадении сразу возвращаем `False`.",
      en: "Instead of allocating a cleaned string, place `left = 0` at the start and `right = len(s) - 1` at the end. Skip non-alphanumeric punctuation on either side, compare lowercased characters, and exit with `False` on the first mismatch.",
    },
    hints: [
      {
        uz: "Harf yoki raqam ekanini Python'da `ch.isalnum()` metodi bilan tekshirish mumkin.",
        ru: "Проверить, является ли символ буквой или цифрой, удобно методом `ch.isalnum()`.",
        en: "Use Python's built-in `ch.isalnum()` to test whether a character is a letter or digit.",
      },
      {
        uz: "Ichki `while` sikllarida `left` `right` dan o'tib ketmasligi uchun har doim `left < right` shartini saqlang.",
        ru: "Во внутренних циклах пропуска всегда проверяйте `left < right`, чтобы указатели не пересекли границу.",
        en: "Keep checking `left < right` in the inner skip loops so pointers never cross or go out of bounds.",
      },
      {
        uz: "Taqqoslashdan oldin ikkala belgini `.lower()` bilan bir xil registrga keltiring.",
        ru: "Перед сравнением приводите оба символа к нижнему регистру через `.lower()`.",
        en: "Normalize both characters with `.lower()` right before comparing them.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Tozalangan satr va teskari nusxa",
        ru: "Очищенная строка и её разворот",
        en: "Filter & Reverse Copy",
      },
      summary: {
        uz: "Faqat `isalnum()` belgilarni kichik harfda yangi satrga yig'ib, `cleaned == cleaned[::-1]` bilan solishtirish.",
        ru: "Собрать новую строку только из букв и цифр в нижнем регистре и проверить `cleaned == cleaned[::-1]`.",
        en: "Build a filtered lowercase string of alphanumeric characters, then compare `cleaned == cleaned[::-1]`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Tozalangan satr va uning teskari nusxasi `O(n)` qo'shimcha xotira egallaydi.",
        ru: "Очищенная строка и её перевёрнутая копия требуют `O(n)` дополнительной памяти.",
        en: "Creating the filtered string and its reversed slice requires `O(n)` auxiliary memory.",
      },
      code: `def is_palindrome(s):
    cleaned = [ch.lower() for ch in s if ch.isalnum()]
    return cleaned == cleaned[::-1]`,
    },
    optimal: {
      title: {
        uz: "Ikki qarama-qarshi ko'rsatkich (O(1) xotira)",
        ru: "Встречные два указателя (O(1) памяти)",
        en: "Opposite-Direction Two Pointers (O(1) Space)",
      },
      summary: {
        uz: "Ikki chetdan markazga qarab yurib, tinish belgilarini o'tkazib yuboramiz va yangi massiv/satr yaratmaymiz.",
        ru: "Двигаемся навстречу друг другу с краёв строки, пропуская лишние символы без выделения памяти.",
        en: "Converge `left` and `right` toward the middle, skipping punctuation in place with zero extra string allocation.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "`left` faqat o'ngga, `right` esa faqat chapga yuradi, shuning uchun har bir belgi ko'pi bilan bir marta ko'riladi (`O(n)`), xotira `O(1)`.",
        ru: "Каждый указатель проходит не больше `n` позиций (`O(n)`), из памяти используются только два индекса (`O(1)`).",
        en: "Each index moves monotonically until meeting (`O(n)` time) and uses only two integer pointers (`O(1)` space).",
      },
      code: WALKTHROUGH_CODES["is-palindrome-clean"],
    },
    commonMistakes: [
      {
        uz: "`isalpha()` ishlatib raqamlarni (`'0'..'9'`) tushirib qoldirish: `'12321'` palindrom, `'0P'` esa palindrom emas (`'0' != 'p'`).",
        ru: "Использовать `isalpha()` вместо `isalnum()`: цифры тоже участвуют (например, `'0P'` — не палиндром).",
        en: "Using `isalpha()` instead of `isalnum()`: digits matter too (for example, `'0P'` is not a palindrome).",
      },
      {
        uz: "Ichki `while` da `left < right` ni unutish — faqat tinish belgilaridan iborat satrda `IndexError` beradi.",
        ru: "Забыть `left < right` во внутреннем `while`: строка из одних пробелов или знаков вызовет `IndexError`.",
        en: "Omitting `left < right` in the inner skip loops causes an `IndexError` on punctuation-only strings.",
      },
      {
        uz: "Bo'sh yoki 1 ta belgili satr uchun `False` qaytarish — ular palindrom hisoblanadi (`True`).",
        ru: "Возвращать `False` для пустой строки или одного символа — они считаются палиндромами (`True`).",
        en: "Returning `False` for empty or single-character strings; by definition they read identically forward and backward (`True`).",
      },
    ],
    relatedSlugs: ["reverse-words-order", "move-zeros-end", "longest-unique-substring"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Ikki ko'rsatkich bilan palindrom tekshiruvi",
        ru: "Проверка палиндрома двумя указателями",
        en: "Two-Pointer Palindrome Check Walkthrough",
      },
      subtitle: {
        uz: "`left` va `right` harf/raqam bo'lmagan belgilarni qanday sakrab o'tib solishtirishini ko'ring.",
        ru: "Смотрите, как `left` и `right` пропускают пробелы и знаки и сравнивают символы.",
        en: "Step through punctuation skipping and lowercase comparisons between `left` and `right`.",
      },
      codeLines: WALKTHROUGH_CODES["is-palindrome-clean"].split("\n"),
      presets: [
        { id: "ip1", label: '"A man, a plan: panama"', slug: "is-palindrome-clean", s: "A man, a plan: panama" },
        { id: "ip2", label: '"race a car"', slug: "is-palindrome-clean", s: "race a car" },
        { id: "ip3", label: '"0P"', slug: "is-palindrome-clean", s: "0P" },
      ],
    },
  },

  "first-unique-char": {
    slug: "first-unique-char",
    topics: [
      { uz: "Chastota xaritasi", ru: "Частотный словарь", en: "Frequency Hash Map" },
      { uz: "Ikki bosqichli o'tish", ru: "Двухпроходный алгоритм", en: "Two-Pass Scan" },
      { uz: "Tartibni saqlash", ru: "Сохранение порядка", en: "Index Ordering" },
    ],
    ioExplanation: {
      uz: "Kirish sifatida `s` satri beriladi. Satrda faqat 1 marta uchraydigan birinchi belgining indeksini qaytaring. Agar barcha belgilar kamida 2 marta takrorlansa (yoki satr bo'sh bo'lsa), `-1` qaytaring.",
      ru: "Дана строка `s`. Найдите и верните индекс первого символа, который встречается в строке ровно один раз. Если такого символа нет, верните `-1`.",
      en: "Given a string `s`, return the 0-based index of the first character whose total frequency in `s` is `1`. Return `-1` if no unique character exists.",
    },
    visualExamples: [],
    intuition: {
      uz: "Birinchi belgiga qarab uning takrorlanmasligini bilib bo'lmaydi, chunki u satr oxirida yana uchrashi mumkin. Shuning uchun avval `counts` lug'atida har bir belgi necha marta kelishini sanaymiz, keyin ikkinchi o'tishda `s` bo'ylab chapdan o'ngga yurib `counts[ch] == 1` bo'lgan eng birinchi indeksni qaytaramiz.",
      ru: "За один проход слева направо нельзя сразу сказать, повторится ли символ позже. Поэтому делаем два линейных прохода: сначала подсчитываем частоты всех символов в словаре `counts`, а затем ищем первый индекс, где `counts[ch] == 1`.",
      en: "Scanning once is not enough to know whether a character repeats later in `s`. First pass: tally every character's frequency in `counts`. Second pass: walk `s` left to right and return the first index `i` where `counts[ch] == 1`.",
    },
    hints: [
      {
        uz: "Lug'atda har bir belgi sonini `counts[ch] = counts.get(ch, 0) + 1` bilan hisoblang.",
        ru: "Подсчитайте количество каждого символа в словаре: `counts[ch] = counts.get(ch, 0) + 1`.",
        en: "Tally every character count in a dictionary using `counts[ch] = counts.get(ch, 0) + 1`.",
      },
      {
        uz: "Ikkinchi siklni lug'at kalitlari bo'yicha emas, `enumerate(s)` orqali asl tartibda yurgizing.",
        ru: "Во втором проходе идите по `enumerate(s)` в исходном порядке строки, чтобы вернуть самый ранний индекс.",
        en: "Iterate `enumerate(s)` in string order on the second pass so you pick the earliest index.",
      },
      {
        uz: "Sikldan keyin hech bir belgining soni `1` chiqmasa `-1` qaytaring.",
        ru: "Если ни один символ не имеет частоту `1`, верните `-1` в конце функции.",
        en: "If the second loop finishes without returning, return `-1`.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Har bir belgi uchun satrni qayta tekshirish",
        ru: "Повторный подсчёт для каждого символа",
        en: "Nested Count per Character",
      },
      summary: {
        uz: "Har bir `i` indeksdagi belgi uchun butun satrdan necha marta uchrashini qayta sanash `O(n^2)` vaqt oladi.",
        ru: "Для каждой позиции `i` снова перебирать всю строку в поисках дубликата — просто, но медленно (`O(n^2)`).",
        en: "For each index `i`, scan the rest of `s` (or call `s.count(ch)`) to check whether any other position matches, taking `O(n^2)` time.",
      },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Uzunligi `10^5` ga yaqin satrda har bir belgi uchun to'liq qidiruv juda sekin ishlaydi.",
        ru: "На длинных строках повторный линейный поиск внутри цикла даёт квадратичную сложность `O(n^2)`.",
        en: "Calling a linear scan for each of `n` characters scales quadratically as `O(n^2)`.",
      },
      code: `def first_unique_char(s):
    for i, ch in enumerate(s):
        repeated = False
        for j, other in enumerate(s):
            if i != j and ch == other:
                repeated = True
                break
        if not repeated:
            return i
    return -1`,
    },
    optimal: {
      title: {
        uz: "Chastota xaritasi bilan ikki o'tish",
        ru: "Два прохода с частотным словарём",
        en: "Two-Pass Frequency Map",
      },
      summary: {
        uz: "1-o'tish barcha chastotalarni `O(n)` da yig'adi, 2-o'tish esa birinchi `counts[ch] == 1` indeksini topadi.",
        ru: "Первый проход собирает частоты за `O(n)`, второй находит самый первый символ с частотой `1`.",
        en: "Count all frequencies in pass 1 (`O(n)`), then look up each character's frequency in `O(1)` during pass 2.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: {
        uz: "`O(n)` vaqt. Lug'atdagi kalitlar soni `k` unikal belgilar bilan cheklanadi (masalan, faqat ASCII/alifbo bo'lsa `O(1)`).",
        ru: "Время `O(n)`. Память `O(k)` пропорциональна числу уникальных символов (для фиксированного алфавита это `O(1)`).",
        en: "Runs in `O(n)` time and `O(k)` space for `k` distinct characters (which is `O(1)` for a fixed alphabet).",
      },
      code: WALKTHROUGH_CODES["first-unique-char"],
    },
    commonMistakes: [
      {
        uz: "Indeks o'rniga belgining o'zini (`ch`) qaytarib yuborish — masala `0`-dan boshlangan indeks `i` ni so'raydi.",
        ru: "Вернуть сам символ `ch` вместо его индекса `i`.",
        en: "Returning the character `ch` itself instead of its integer index `i`.",
      },
      {
        uz: "Faqat qo'shni belgilarni solishtirish (`s[i] == s[i+1]`) — bir xil harf orada boshqa harflardan keyin uchrashi mumkin (`'abca'`).",
        ru: "Сравнивать только соседние символы: дубликат может встретиться далеко впереди (как `'a'` в `'abca'`).",
        en: "Checking only adjacent duplicates (`s[i] == s[i+1]`): duplicates can appear anywhere later, like `'a'` in `'abca'`.",
      },
      {
        uz: "Hech qanday unikal belgi topilmasa `None` qaytarish — masala `-1` qaytarishni talab qiladi.",
        ru: "Забыть `return -1` в конце (тогда функция вернёт `None`).",
        en: "Omitting `return -1` at the end when all characters repeat, causing Python to return `None`.",
      },
    ],
    relatedSlugs: ["count-vowels", "two-sum-indices", "longest-unique-substring"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Chastota jadvali va 1-o'rinni topish",
        ru: "Частотная таблица и поиск первого уникального индекса",
        en: "Frequency Counting & First Unique Lookup",
      },
      subtitle: {
        uz: "1-bosqichda `counts` to'ldiriladi, 2-bosqichda `counts[ch] == 1` bo'lgan ilk indeks tanlanadi.",
        ru: "На 1-м проходе заполняется `counts`, на 2-м ищется первый индекс с `counts[ch] == 1`.",
        en: "Watch pass 1 populate `counts` and pass 2 stop at the first index where `counts[ch] == 1`.",
      },
      codeLines: WALKTHROUGH_CODES["first-unique-char"].split("\n"),
      presets: [
        { id: "fu1", label: '"leetcode"', slug: "first-unique-char", s: "leetcode" },
        { id: "fu2", label: '"aabb"', slug: "first-unique-char", s: "aabb" },
        { id: "fu3", label: '"swiss"', slug: "first-unique-char", s: "swiss" },
      ],
    },
  },

  "move-zeros-end": {
    slug: "move-zeros-end",
    topics: [
      { uz: "Tez/sekin ko'rsatkichlar", ru: "Быстрый и медленный указатели", en: "Slow/Fast Two Pointers" },
      { uz: "In-place almashtirish", ru: "Обмен на месте (in-place)", en: "In-Place Partition" },
      { uz: "Tartibni saqlash", ru: "Сохранение относительного порядка", en: "Order Preservation" },
    ],
    ioExplanation: {
      uz: "Butun sonlar ro'yxati `nums` beriladi. Barcha nol (`0`) elementlarni ro'yxat oxiriga ko'chiring, nol bo'lmagan elementlarning nisbiy tartibi esa o'zgarmasin. Ro'yxatni qaytaring.",
      ru: "Дан список целых чисел `nums`. Переместите все нули (`0`) в конец списка, сохранив исходный относительный порядок всех ненулевых элементов. Верните обновлённый список.",
      en: "Given an integer list `nums`, move every `0` to the end while preserving the relative order of all non-zero elements, and return `nums`.",
    },
    visualExamples: [],
    intuition: {
      uz: "`write` ko'rsatkichi keyingi nol bo'lmagan element qo'yiladigan joyni ko'rsatadi. `read` ko'rsatkichi bilan butun massivni ko'zdan kechiramiz: har gal `nums[read] != 0` uchrasa, `nums[write]` va `nums[read]` ni almashtirib (`swap`), `write` ni `1` ga suramiz. Shunda `write` dan chapdagi barcha sonlar tartibini saqlagan holda nol bo'lmagan sonlar bo'ladi.",
      ru: "Указатель `write` отмечает следующую позицию для ненулевого элемента, а `read` сканирует весь список. Как только `nums[read] != 0`, меняем местами `nums[write]` и `nums[read]` и сдвигаем `write` на `1`. Всё слева от `write` остаётся ненулевым в исходном порядке.",
      en: "Track two indices: `write` holds the next slot for a non-zero item while `read` scans forward. Whenever `nums[read] != 0`, swap `nums[write]` with `nums[read]` and increment `write`. Every element before `write` stays non-zero in original order.",
    },
    hints: [
      {
        uz: "Nol bo'lmagan elementlar qayerga yozilishini kuzatish uchun `write = 0` ko'rsatkichidan foydalaning.",
        ru: "Заведите индекс записи `write = 0` — он показывает, куда поместить следующий ненулевой элемент.",
        en: "Maintain a `write = 0` index tracking where the next non-zero element belongs.",
      },
      {
        uz: "Har safar `nums[read] != 0` bo'lganda `nums[write]` va `nums[read]` ni almashtiring va `write += 1` qiling.",
        ru: "При каждом `nums[read] != 0` меняйте местами `nums[write]` и `nums[read]`, а затем делайте `write += 1`.",
        en: "Whenever `nums[read] != 0`, swap `nums[write]` with `nums[read]` and advance `write += 1`.",
      },
      {
        uz: "Almashtirish usuli qo'shimcha nol to'ldirish bosqichisiz ham oxirida nollarni o'z o'rnida qoldiradi.",
        ru: "Обмен (swap) автоматически сдвигает встреченные нули вправо без отдельного второго цикла заполнения нулями.",
        en: "Swapping instead of overwriting automatically pushes skipped zeros toward the tail without needing a second pass.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Yangi ro'yxatga ko'chirish",
        ru: "Сборка нового списка",
        en: "Separate Non-Zero List + Padding",
      },
      summary: {
        uz: "Nol bo'lmagan elementlarni yangi ro'yxatga yig'ib, qolgan o'rinlarga `0` qo'shish tushunarli, lekin `O(n)` qo'shimcha xotira ishlatadi.",
        ru: "Собрать ненулевые элементы в новый список и дописать нули в конец просто, но расходует `O(n)` дополнительной памяти.",
        en: "Filter all non-zero elements into a fresh list and append the missing zeros, trading `O(n)` auxiliary memory for simplicity.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Butun ro'yxat nusxasi uchun `O(n)` xotira sarflanadi; katta massivlarda joyida (`in-place`) yechim afzal.",
        ru: "Дополнительный список занимает `O(n)` памяти, тогда как задача допускает перестановку на месте.",
        en: "Requires `O(n)` extra array storage, whereas moving zeros in place only needs constant space.",
      },
      code: `def move_zeros(nums):
    non_zeros = [x for x in nums if x != 0]
    zeros = [0] * (len(nums) - len(non_zeros))
    return non_zeros + zeros`,
    },
    optimal: {
      title: {
        uz: "write/read ikki ko'rsatkich (in-place)",
        ru: "Два указателя write/read на месте",
        en: "In-Place Slow/Fast Swap (write / read)",
      },
      summary: {
        uz: "Bir o'tishda `nums[read] != 0` elementlarni `write` ga almashtiramiz — qo'shimcha massiv ham, ikkinchi sikl ham kerak emas.",
        ru: "За один проход меняем каждый ненулевой элемент с позицией `write` — без дополнительной памяти.",
        en: "A single pass swaps each non-zero value into slot `write`, partitioning non-zeros left and zeros right in place.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Har bir elementga bir marta qaraladi (`O(n)`), faqat `write` va `read` o'zgaruvchilari ishlatiladi (`O(1)`).",
        ru: "Каждый элемент посещается ровно один раз (`O(n)`), используется только константная память `O(1)`.",
        en: "Linear `O(n)` time and `O(1)` extra space since all swaps happen directly inside `nums`.",
      },
      code: WALKTHROUGH_CODES["move-zeros-end"],
    },
    commonMistakes: [
      {
        uz: "Elementlarni `nums.sort()` qilish — nol bo'lmagan manfiy va musbat sonlarning asl tartibi buziladi.",
        ru: "Вызывать `nums.sort()` — сортировка нарушит исходный порядок ненулевых элементов (особенно отрицательных).",
        en: "Sorting `nums`: sorting rearranges negative and positive non-zero numbers instead of keeping their original order.",
      },
      {
        uz: "Sikl ichida `nums.remove(0)` va `nums.append(0)` ishlatish — har bir `remove` elementlarni siljitib `O(n^2)` vaqt oladi va indeksni chalkashtiradi.",
        ru: "Использовать `remove(0)` и `append(0)` внутри цикла: удаление сдвигает элементы, снижая скорость до `O(n^2)` и сбивая индексы.",
        en: "Using `nums.remove(0)` + `nums.append(0)` while iterating shifts elements repeatedly (`O(n^2)`) and skips indices.",
      },
      {
        uz: "Oxirida `return nums` ni unutish — test platformasi qaytarilgan ro'yxatni tekshiradi.",
        ru: "Забыть `return nums` в конце функции, когда тестирующая система проверяет возвращаемое значение.",
        en: "Forgetting `return nums` when the judge checks the returned list.",
      },
    ],
    relatedSlugs: ["is-palindrome-clean", "sum-of-positives", "longest-unique-substring"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "write va read ko'rsatkichlari bilan in-place almashtirish",
        ru: "Перенос нулей указателями write и read",
        en: "Slow/Fast In-Place Swap Walkthrough",
      },
      subtitle: {
        uz: "`nums[read] != 0` bo'lganda `write` joyiga qanday ko'chirilishi va `0` lar o'ngga surilishini kuzating.",
        ru: "Наблюдайте, как ненулевые элементы меняются на позицию `write`, оставляя нули справа.",
        en: "Watch `read` scan ahead and swap non-zero values into `write` while leaving zeros behind.",
      },
      codeLines: WALKTHROUGH_CODES["move-zeros-end"].split("\n"),
      presets: [
        { id: "mz1", label: "[0, 1, 0, 3, 12]", slug: "move-zeros-end", nums: [0, 1, 0, 3, 12] },
        { id: "mz2", label: "[4, 0, 0, 2, -1]", slug: "move-zeros-end", nums: [4, 0, 0, 2, -1] },
        { id: "mz3", label: "[0, 0, 5]", slug: "move-zeros-end", nums: [0, 0, 5] },
      ],
    },
  },
};

const ADVANCED_PROBLEM_GUIDES: Record<string, ProblemLearningGuide> = {
  "max-subarray-kadane": {
    slug: "max-subarray-kadane",
    topics: [
      { uz: "Kadane algoritmi", ru: "Алгоритм Кадане", en: "Kadane's Algorithm" },
      { uz: "Dinamik dasturlash (1D)", ru: "Динамическое программирование", en: "1D Dynamic Programming" },
      { uz: "Qism massiv yig'indisi", ru: "Максимальный подмассив", en: "Contiguous Subarray" },
    ],
    ioExplanation: {
      uz: "Butun sonlardan iborat bo'sh bo'lmagan `nums` ro'yxati beriladi (manfiy, nol va musbat sonlar bo'lishi mumkin). Kamida 1 ta elementdan tashkil topgan eng katta yig'indili uzluksiz qism massiv (`subarray`) yig'indisini qaytaring.",
      ru: "Дан непустой список целых чисел `nums` (возможны отрицательные, нулевые и положительные элементы). Верните наибольшую возможную сумму непустого непрерывного подмассива.",
      en: "Given a non-empty integer array `nums` (which may contain negative, zero, and positive numbers), return the largest sum of any contiguous non-empty subarray.",
    },
    visualExamples: [],
    intuition: {
      uz: "Kadane g'oyasining siri oddiy savolda: agar oldingi qism massivning yig'indisi `curr` manfiy bo'lib qolsa, uni keyingi element `x` ga ulash `x` ni faqat kichraytiradi (`curr + x < x`). Demak, eski \"yukni\" tashlab, `x` ning o'zidan yangi qism massiv boshlash foydaliroq! Shuning uchun har qadamda `curr = max(x, curr + x)` yangilanadi, `best = max(best, curr)` esa hozirgacha uchragan eng yaxshi yakuniy natijani eslab qoladi.",
      ru: "Ключевая идея алгоритма Кадане: если сумма текущего префикса `curr` стала отрицательной, то добавление её к следующему элементу `x` только уменьшит результат (`curr + x < x`). Выгоднее «сбросить» отрицательный хвост и начать новый подмассив прямо с `x`: `curr = max(x, curr + x)`. А `best = max(best, curr)` фиксирует лучший итог по всем позициям.",
      en: "The core insight of Kadane's algorithm comes from asking whether the previous subarray helps or hurts `x`: if the best subarray ending right before `x` has negative sum (`curr < 0`), extending it makes `curr + x < x`. So we drop that negative prefix and restart cleanly at `x`: `curr = max(x, curr + x)`. Meanwhile `best = max(best, curr)` remembers the global maximum across all ending positions — including when every number in `nums` is negative.",
    },
    hints: [
      {
        uz: "Har bir `i` indeksda tugaydigan eng katta qism massiv yig'indisi `curr` ni kuzating.",
        ru: "Отслеживайте `curr` — максимальную сумму подмассива, заканчивающегося ровно в текущем элементе.",
        en: "Track `curr`: the maximum subarray sum ending right at the current element.",
      },
      {
        uz: "Agar `curr + x` qiymati `x` ning o'zidan kichik bo'lsa (`curr < 0`), `curr` ni `x` dan qayta boshlang: `curr = max(x, curr + x)`.",
        ru: "Если `curr + x` меньше самого `x` (то есть `curr < 0`), начните новый подмассив с `x`: `curr = max(x, curr + x)`.",
        en: "Whenever extending `curr + x` yields less than starting fresh at `x`, reset via `curr = max(x, curr + x)`.",
      },
      {
        uz: "Barcha elementlar manfiy bo'lganda ham to'g'ri javob chiqishi uchun `curr` va `best` ni `0` dan emas, `nums[0]` dan boshlang.",
        ru: "Инициализируйте `curr` и `best` значением `nums[0]`, а не `0` — иначе массив из одних отрицательных чисел вернёт неверный `0`.",
        en: "Initialize both `curr` and `best` to `nums[0]` rather than `0` so all-negative inputs return the least-negative element instead of `0`.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Barcha (i, j) juftliklarni tekshirish",
        ru: "Перебор всех отрезков (i, j)",
        en: "Check Every Subarray Pair (i, j)",
      },
      summary: {
        uz: "Har bir boshlang'ich `i` va tugash `j` indekslari uchun yig'indini hisoblab maksimalini tanlash — g'oya oddiy, lekin `O(n^2)` vaqt oladi.",
        ru: "Перебрать все возможные начала `i` и концы `j`, накапливая сумму каждого отрезка (`O(n^2)`).",
        en: "Enumerate every start `i` and end `j`, maintaining a running sum for `[i..j]` and taking the maximum in `O(n^2)` time.",
      },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Ichma-ich ikki sikl tufayli elementlar soni ko'payganda vaqt kvadratik tezlikda o'sadi.",
        ru: "Два вложенных цикла дают квадратичную асимптотику `O(n^2)` при росте длины массива.",
        en: "Nested start/end loops perform `n*(n+1)/2` additions, scaling as `O(n^2)`.",
      },
      code: `def max_subarray(nums):
    best = nums[0]
    for i in range(len(nums)):
        total = 0
        for j in range(i, len(nums)):
            total += nums[j]
            best = max(best, total)
    return best`,
    },
    optimal: {
      title: {
        uz: "Kadane algoritmi (O(n) vaqt, O(1) xotira)",
        ru: "Алгоритм Кадане (O(n) времени, O(1) памяти)",
        en: "Kadane's Algorithm (O(n) Time, O(1) Space)",
      },
      summary: {
        uz: "Har elementda faqat bitta savolga javob beramiz: oldingi qism massivni davom ettiramizmi (`curr + x`) yoki yangisini boshlaymizmi (`x`)?",
        ru: "На каждом шаге выбираем максимум между продолжением старого подмассива (`curr + x`) и стартом нового (`x`).",
        en: "At each element `x`, decide in `O(1)` whether to extend `curr + x` or restart at `x`, updating `best` along the way.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Massivni bir marta aylanib chiqamiz (`O(n)`), faqat `curr` va `best` saqlanadi (`O(1)`).",
        ru: "Один проход по массиву (`O(n)`), из памяти нужны только две переменные `curr` и `best` (`O(1)`).",
        en: "Single linear pass (`O(n)` time) keeping only scalar variables `curr` and `best` (`O(1)` space).",
      },
      code: WALKTHROUGH_CODES["max-subarray-kadane"],
    },
    commonMistakes: [
      {
        uz: "`best = 0` deb boshlash: masalan `[-5, -2, -9]` kirganda to'g'ri javob `-2` bo'lishi kerak, `0` emas (qism massiv bo'sh bo'la olmaydi).",
        ru: "Задавать `best = 0`: на массиве `[-5, -2, -9]` алгоритм обязан вернуть `-2`, а не `0`, так как подмассив не может быть пустым.",
        en: "Initializing `best = 0`: on `[-5, -2, -9]`, a non-empty subarray is required so the right answer is `-2`, not `0`.",
      },
      {
        uz: "`curr < 0` bo'lsa `curr = 0` qilib qo'yib, `best` ni `nums[0]` bilan yangilash tartibini chalkashtirish — `max(x, curr + x)` bu chekka holatni xatosiz hal qiladi.",
        ru: "Сбрасывать `curr = 0` до обновления `best` — на полностью отрицательном массиве можно случайно записать `0` в `best`. Формула `curr = max(x, curr + x)` безопаснее.",
        en: "Resetting `curr = 0` before updating `best`, which can accidentally leak `0` into `best` on all-negative arrays; `curr = max(x, curr + x)` handles it cleanly.",
      },
      {
        uz: "`curr` qiymatini `best` sifatida qaytarish — oxirgi element manfiy bo'lsa `curr` tushib ketadi, eng yaxshi qiymat esa `best` da qolgan bo'ladi.",
        ru: "Вернуть `curr` вместо `best` — к концу массива `curr` может уменьшиться, хотя рекорд уже сохранён в `best`.",
        en: "Returning `curr` instead of `best`: trailing negatives reduce `curr`, while `best` retains the peak subarray sum.",
      },
    ],
    relatedSlugs: ["subarray-sum-equals-k", "climbing-stairs-ways", "sum-of-positives"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Kadane algoritmi: davom ettirish yoki qayta boshlash",
        ru: "Алгоритм Кадане: продлить или начать заново",
        en: "Kadane's Decision: Extend vs Restart Walkthrough",
      },
      subtitle: {
        uz: "Nima uchun `curr < 0` bo'lganda qayta boshlash foydali ekanini va barcha manfiy sonlarda `nums[0]` qanday ishlashini kuzating.",
        ru: "Наблюдайте, почему сброс при отрицательном `curr` выгоден и как работает случай одних отрицательных чисел.",
        en: "See why resetting at `x` beats extending a negative prefix, plus the all-negative edge case.",
      },
      codeLines: WALKTHROUGH_CODES["max-subarray-kadane"].split("\n"),
      presets: [
        { id: "kd1", label: "[-2, 1, -3, 4, -1, 2, 1, -5, 4]", slug: "max-subarray-kadane", nums: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
        { id: "kd2", label: "[-5, -2, -9, -3]", slug: "max-subarray-kadane", nums: [-5, -2, -9, -3] },
        { id: "kd3", label: "[5, -4, 6, -3, 4]", slug: "max-subarray-kadane", nums: [5, -4, 6, -3, 4] },
      ],
    },
  },

  "longest-unique-substring": {
    slug: "longest-unique-substring",
    topics: [
      { uz: "Sirpanuvchi oyna", ru: "Скользящее окно", en: "Sliding Window" },
      { uz: "Xesh-jadval indekslari", ru: "Хеш-таблица индексов", en: "Last-Seen Hash Map" },
      { uz: "Oyna invarianti", ru: "Инвариант окна", en: "Window Invariant" },
    ],
    ioExplanation: {
      uz: "Kirishda `s` satri beriladi. Birorta ham belgisi takrorlanmaydigan eng uzun uzluksiz qism satr (`substring`) uzunligini qaytaring.",
      ru: "Дана строка `s`. Найдите и верните длину самой длинной непрерывной подстроки без повторяющихся символов.",
      en: "Given a string `s`, find and return the length of the longest contiguous substring with all unique characters.",
    },
    visualExamples: [],
    intuition: {
      uz: "Oynaning asosiy invarianti: `[left .. right]` oralig'idagi barcha belgilar doimo noyob bo'lishi shart. O'ng chegara `right` ni `1` ga surganimizda yangi `ch` belgisi kirib keladi. Agar `ch` ilgari ko'rilgan va uning oxirgi o'rni `last_seen[ch]` joriy oynaning ichida bo'lsa (`last_seen[ch] >= left`), `left` ni darhol `last_seen[ch] + 1` ga sakratamiz! Muhim shart: `last_seen[ch] >= left` ni tekshirish shart, aks holda `left` oyna tashqarisidagi eski belgi tufayli orqaga qaytib qolishi mumkin.",
      ru: "Инвариант скользящего окна: внутри отрезка `[left .. right]` нет ни одного дубликата. Когда `right` добавляет символ `ch`, проверяем `last_seen`: если `ch` встречался внутри текущего окна (`last_seen[ch] >= left`), перепрыгиваем левой границей сразу в `last_seen[ch] + 1`. Проверка `>= left` критически важна, чтобы старое вхождение за пределами окна не отбросило `left` назад.",
      en: "Our sliding-window invariant guarantees every character inside `[left .. right]` is unique. As `right` expands onto `ch`, if `ch` was seen before inside the active window (`last_seen[ch] >= left`), jump `left` directly to `last_seen[ch] + 1`. Checking `last_seen[ch] >= left` is essential so stale occurrences left of `left` never move `left` backward.",
    },
    hints: [
      {
        uz: "Oynada takrorlanish bo'lmasligi uchun `[left .. right]` oralig'ini saqlang va har belgining oxirgi indeksini `last_seen` lug'atida yozib boring.",
        ru: "Поддерживайте окно `[left .. right]` без дубликатов и храните последний индекс каждого символа в `last_seen`.",
        en: "Maintain a duplicate-free window `[left .. right]` alongside `last_seen[ch]` storing each character's latest index.",
      },
      {
        uz: "Takror uchraganda `left` faqat oldinga yurishi kerak: `if ch in last_seen and last_seen[ch] >= left: left = last_seen[ch] + 1`.",
        ru: "При повторении сдвигайте `left` только вперёд: проверяйте `last_seen[ch] >= left`, прежде чем обновить `left = last_seen[ch] + 1`.",
        en: "Only advance `left` forward: guard `left = last_seen[ch] + 1` with `last_seen[ch] >= left` (or `max(left, last_seen[ch] + 1)`).",
      },
      {
        uz: "Har qadamda `last_seen[ch] = right` ni yangilab, joriy oyna uzunligi `right - left + 1` bilan `best` ni solishtiring.",
        ru: "На каждом шаге обновляйте `last_seen[ch] = right` и сравнивайте `best` с длиной окна `right - left + 1`.",
        en: "Always store `last_seen[ch] = right` and update `best = max(best, right - left + 1)`.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Har bir boshlanish nuqtasidan qism satr qurish",
        ru: "Перебор подстрок от каждой позиции",
        en: "Expand From Every Start Index",
      },
      summary: {
        uz: "Har `i` indeksdan boshlab `seen` to'plami bilan takror uchraguncha o'ngga yurish mumkin, lekin takror uchraganda boshidan boshlangani uchun `O(n^2)` vaqt sarflaydi.",
        ru: "От каждого индекса `i` идти вправо со множеством `seen` до первого дубликата — работает за `O(n^2)`.",
        en: "Start a fresh `seen` set at every index `i` and expand `j` until a duplicate appears, taking `O(n^2)` worst-case time.",
      },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(k)",
      complexityNote: {
        uz: "Barcha belgilari har xil satrda har bir `i` uchun oxirigacha yuriladi (`O(n^2)`), `seen` to'plami unikal belgilar soni `k` gacha o'sadi.",
        ru: "Если все символы различны, вложенный цикл пробегает до конца строки на каждом шаге (`O(n^2)`).",
        en: "Worst case takes `n*(n+1)/2` steps (`O(n^2)` time) with `O(k)` distinct characters in `seen`.",
      },
      code: `def longest_unique_substring(s):
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            if s[j] in seen:
                break
            seen.add(s[j])
            best = max(best, j - i + 1)
    return best`,
    },
    optimal: {
      title: {
        uz: "Last-Seen lug'ati bilan sakrovchi sirpanuvchi oyna",
        ru: "Скользящее окно со словарём последних индексов",
        en: "Sliding Window With Last-Seen Jump",
      },
      summary: {
        uz: "`left` hech qachon orqaga qaytmaydi va `right` har bir belgini bir marta ko'radi — shu sabab jami ish `O(n)`.",
        ru: "`left` двигается только вправо, а `right` проходит строку один раз — суммарно ровно `O(n)`.",
        en: "Jumping `left` straight past conflicts using `last_seen[ch] >= left` guarantees `O(n)` single-pass execution.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(k)",
      complexityNote: {
        uz: "Har ikkala ko'rsatkich ham faqat chapdan o'ngga yuradi (`O(n)` vaqt). Xotira unikal belgilar soni `k` bilan cheklanadi (`O(k)`).",
        ru: "Время `O(n)` — один линейный проход. Память `O(k)` на хранение последних индексов `k` уникальных символов.",
        en: "Linear `O(n)` time with `O(k)` dictionary space for `k` distinct characters seen.",
      },
      code: WALKTHROUGH_CODES["longest-unique-substring"],
    },
    commonMistakes: [
      {
        uz: "`last_seen[ch] >= left` shartini yozmaslik: masalan `'abba'` satrida ikkinchi `'a'` kelganda `left` `2` da turgan bo'ladi, eski `'a'` (`0`) tufayli `left = 1` ga orqaga sakrasa `'bb'` oyna ichida qolib ketadi!",
        ru: "Забыть проверку `last_seen[ch] >= left`: в строке `'abba'` при втором `'a'` указатель `left` уже на индексе `2`, и без проверки он откатится к `1`, захватив два `'b'`.",
        en: "Omitting `last_seen[ch] >= left`: on `'abba'`, when the second `'a'` arrives while `left = 2`, jumping to `last_seen['a'] + 1 = 1` would move `left` backward over `'bb'`!",
      },
      {
        uz: "Qism satr (`substring`) bilan qism ketma-ketlikni (`subsequence`) adashtirish — bu yerda belgilar ketma-ket uzluksiz kelishi kerak.",
        ru: "Путать подстроку (непрерывную) и подпоследовательность (с пропусками) — для `'pwwkew'` ответ `3` (`wke`), а не `4` (`pwke`).",
        en: "Confusing substring with subsequence: for `'pwwkew'`, `'pwke'` skips characters and is invalid; the longest contiguous substring is `'wke'` (`3`).",
      },
      {
        uz: "Takror uchraganda butun oynani bo'shatib `left = right` qilib yuborish — `'dvdf'` misolida `'vdf'` (`3`) o'rniga noto'g'ri `2` chiqadi.",
        ru: "Сбрасывать всё окно до `left = right` вместо `last_seen[ch] + 1`: для `'dvdf'` правильный ответ `3` (`'vdf'`), а полный сброс даст `2`.",
        en: "Resetting `left = right` instead of `last_seen[ch] + 1`: on `'dvdf'`, jumping after the first `'d'` keeps `'vd'` alive to form `'vdf'` (length `3`).",
      },
    ],
    relatedSlugs: ["first-unique-char", "subarray-sum-equals-k", "is-palindrome-clean"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Sirpanuvchi oyna va `left` sakrashi",
        ru: "Скользящее окно и скачок указателя left",
        en: "Sliding Window Invariant & Left Jump Walkthrough",
      },
      subtitle: {
        uz: "`last_seen[ch] >= left` sharti `'abba'` va `'dvdf'` misollarida oynani qanday to'g'ri saqlashini ko'ring.",
        ru: "Посмотрите, как условие `last_seen[ch] >= left` защищает инвариант окна на `'abba'` и `'dvdf'`.",
        en: "Trace how `last_seen[ch] >= left` shrinks the window safely without ever moving `left` backward.",
      },
      codeLines: WALKTHROUGH_CODES["longest-unique-substring"].split("\n"),
      presets: [
        { id: "lu1", label: '"abba"', slug: "longest-unique-substring", s: "abba" },
        { id: "lu2", label: '"dvdf"', slug: "longest-unique-substring", s: "dvdf" },
        { id: "lu3", label: '"abcabcbb"', slug: "longest-unique-substring", s: "abcabcbb" },
      ],
    },
  },

  "coin-change-min": {
    slug: "coin-change-min",
    topics: [
      { uz: "Dinamik dasturlash", ru: "Динамическое программирование", en: "Bottom-Up DP" },
      { uz: "Holat va o'tish", ru: "Состояние и переход ДП", en: "State & Transition" },
      { uz: "Asosiy holatlar", ru: "Базовые случаи и недостижимость", en: "Base Case & Unreachable Sentinel" },
    ],
    ioExplanation: {
      uz: "Tanga qiymatlari ro'yxati `coins` va maqsadli summa `amount` beriladi. `amount` ni yig'ish uchun kerak bo'ladigan eng kam tangalar sonini qaytaring (har bir tangadan istalgancha olish mumkin). Agar summani yig'ib bo'lmasa, `-1` qaytaring.",
      ru: "Дан список номиналов монет `coins` и целевая сумма `amount`. Верните минимальное количество монет, необходимое для составления `amount` (монеты каждого номинала не ограничены). Если набрать сумму невозможно, верните `-1`.",
      en: "Given coin denominations `coins` and target sum `amount`, return the fewest coins needed to make `amount` (each denomination can be used unlimited times). Return `-1` if `amount` cannot be formed.",
    },
    visualExamples: [],
    intuition: {
      uz: "Nega har doim eng katta tangani tanlaydigan ochko'z (greedy) usul ishlamaydi? Masalan, tangalar `[1, 3, 4]` va `amount = 6` bo'lsin: ochko'z usul `4 + 1 + 1` (3 ta) ni tanlaydi, aslida esa `3 + 3` (2 ta) yaxshiroq! Shuning uchun pastdan yuqoriga DP jadvalini quramiz: `dp[x]` — aniq `x` summani yig'ish uchun eng kam tangalar soni. Boshlang'ich holat `dp[0] = 0`, qolgan barcha o'rinlar esa \"cheksizlik\" belgisi `amount + 1` bilan to'ldiriladi. Har `c` tanga (`c <= x`) uchun `dp[x] = min(dp[x], dp[x - c] + 1)` o'tishini tekshiramiz.",
      ru: "Жадный выбор самой крупной монеты здесь ошибается: для `[1, 3, 4]` и `amount = 6` жадный алгоритм даст `4 + 1 + 1` (3 монеты), хотя оптимально `3 + 3` (2 монеты). Поэтому строим таблицу снизу вверх: состояние `dp[x]` — минимум монет для суммы `x`. Базовый случай `dp[0] = 0`, остальные ячейки инициализируются значением-заглушкой `amount + 1` («бесконечность»). Переход: для каждой монеты `c <= x` обновляем `dp[x] = min(dp[x], dp[x - c] + 1)`.",
      en: "Greedy picking fails on coin sets like `coins = [1, 3, 4]`, `amount = 6`: greedy takes `4 + 1 + 1` (3 coins), whereas `3 + 3` takes only 2. Instead, define the DP state `dp[x]` = minimum coins required to form exact sum `x`. Set the base case `dp[0] = 0`, fill `dp[1..amount]` with sentinel `amount + 1` (unreachable, since even using all `1`-coins takes at most `amount` coins), and apply the transition `dp[x] = min(dp[x], dp[x - c] + 1)` for every coin `c <= x`.",
    },
    hints: [
      {
        uz: "DP jadvalini `dp[0] = 0` bilan boshlang (0 so'm uchun 0 ta tanga kerak) va qolgan `dp[1..amount]` ni `amount + 1` ga tenglang.",
        ru: "Задайте базовый случай `dp[0] = 0` и заполните остальные ячейки до `amount` заглушкой `amount + 1`.",
        en: "Set the base case `dp[0] = 0` and fill `dp[1..amount]` with the unreachable sentinel `amount + 1`.",
      },
      {
        uz: "Har bir summa `x` (`1..amount`) uchun barcha `c <= x` tangalarni sinab ko'ring: `dp[x] = min(dp[x], dp[x - c] + 1)`.",
        ru: "Для каждой суммы `x` от `1` до `amount` переберите монеты `c <= x`: `dp[x] = min(dp[x], dp[x - c] + 1)`.",
        en: "For each sub-sum `x` from `1` to `amount`, try every coin `c <= x`: `dp[x] = min(dp[x], dp[x - c] + 1)`.",
      },
      {
        uz: "Oxirida `dp[amount] <= amount` bo'lsa `dp[amount]` ni, aks holda (hali ham `amount + 1` qolgan bo'lsa) `-1` ni qaytaring.",
        ru: "В конце проверьте `dp[amount] <= amount`: если условие не выполнено, сумму составить нельзя и нужно вернуть `-1`.",
        en: "At the end, return `dp[amount]` only if `dp[amount] <= amount`; otherwise the sentinel was never improved, so return `-1`.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Xotirasiz rekursiv qidiruv",
        ru: "Перебор всех комбинаций (рекурсия без мемоизации)",
        en: "Unmemoized Recursive Search",
      },
      summary: {
        uz: "Qolgan summa `rem` uchun barcha tangalarni rekursiv sinash bir xil kichik summalarni qayta-qayta hisoblab yuboradi (eksponensial vaqt).",
        ru: "Рекурсивный перебор без кеширования многократно пересчитывает одни и те же остатки, работая за экспоненциальное время.",
        en: "Trying every coin recursively at each remaining amount recomputes identical subproblems exponentially many times.",
      },
      timeComplexity: "O(k^amount)",
      spaceComplexity: "O(amount)",
      complexityNote: {
        uz: "Har qadamda `k` tagacha tarmoqlanish bo'ladi (`amount` chuqurlikkacha), shuning uchun o'rta `amount` da ham dastur qotib qoladi.",
        ru: "Экспоненциальный рост числа веток делает алгоритм непригодным уже при небольших значениях `amount`.",
        en: "Exponential `O(k^amount)` branching over coin choices; recursion call stack reaches depth `O(amount)`.",
      },
      code: `def coin_change(coins, amount):
    def dfs(rem):
        if rem == 0:
            return 0
        if rem < 0:
            return amount + 1
        best = amount + 1
        for c in coins:
            best = min(best, dfs(rem - c) + 1)
        return best

    ans = dfs(amount)
    return ans if ans <= amount else -1`,
    },
    optimal: {
      title: {
        uz: "Pastdan yuqoriga 1D Dinamik Dasturlash",
        ru: "Табличное ДП снизу вверх (1D)",
        en: "Bottom-Up 1D DP Table",
      },
      summary: {
        uz: "`dp[0]` dan boshlab `dp[amount]` gacha har bir kichik summani bir marta hisoblaymiz: `dp[x] = min(dp[x], dp[x - c] + 1)`.",
        ru: "Последовательно заполняем `dp[1..amount]` слева направо, используя уже найденные оптимальные ответы для меньших сумм.",
        en: "Fill `dp[1..amount]` once using already-solved sub-sums via `dp[x] = min(dp[x], dp[x - c] + 1)`.",
      },
      timeComplexity: "O(amount * len(coins))",
      spaceComplexity: "O(amount)",
      complexityNote: {
        uz: "Tashqi sikl `amount` marta, ichki sikl `len(coins)` marta aylanadi (`O(amount * len(coins))`), jadval esa `O(amount)` joy oladi.",
        ru: "Временная сложность `O(amount * len(coins))`, память `O(amount)` для одномерного массива `dp`.",
        en: "Runs in `O(amount * len(coins))` time and `O(amount)` space for the 1D `dp` array.",
      },
      code: WALKTHROUGH_CODES["coin-change-min"],
    },
    commonMistakes: [
      {
        uz: "Ochko'z (greedy) algoritm yozish: har doim eng katta tangadan ayirish `[1, 3, 4]` da `amount = 6` uchun `3` chiqaradi, to'g'ri javob esa `2` (`3 + 3`).",
        ru: "Использовать жадный алгоритм: на `[1, 3, 4]`, `amount = 6` он даст `3` монеты (`4+1+1`) вместо верных `2` (`3+3`).",
        en: "Using a greedy largest-coin-first strategy: fails on `[1, 3, 4]` for `amount = 6` (`3` coins greedy vs `2` coins optimal).",
      },
      {
        uz: "`dp` ni `-1` bilan to'ldirish: `min(dp[x], ...)` chaqirilganda `-1` har qanday musbat tangalar sonidan kichik chiqib javobni buzadi! `amount + 1` (yoki `float('inf')`) ishlating.",
        ru: "Инициализировать `dp` значением `-1`: функция `min()` всегда выберет `-1` как минимум и сломает переход! Нужна заглушка `amount + 1`.",
        en: "Initializing `dp` with `-1`: `min()` picks `-1` over real counts and corrupts transitions; always use a large sentinel like `amount + 1`.",
      },
      {
        uz: "`amount = 0` holatida `-1` qaytarib qo'yish: `dp[0] = 0` va `0 <= 0` bo'lgani uchun to'g'ri javob `0` qaytishi kerak.",
        ru: "Возвращать `-1` при `amount = 0`: для нулевой суммы требуется `0` монет (`dp[0] = 0`).",
        en: "Returning `-1` when `amount = 0`: zero coins are needed, so `dp[0] = 0` returns `0`.",
      },
    ],
    relatedSlugs: ["climbing-stairs-ways", "max-subarray-kadane", "subarray-sum-equals-k"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Coin Change DP jadvali (`dp[0..amount]`)",
        ru: "Таблица ДП для размена монет (`dp[0..amount]`)",
        en: "Bottom-Up DP Coin Change Table Walkthrough",
      },
      subtitle: {
        uz: "Har `x` summa uchun `dp[x - c] + 1` o'tishi qanday ishlashini va imkonsiz summada `-1` qaytishini kuzating.",
        ru: "Смотрите на переходы `dp[x - c] + 1` для каждой суммы `x` и возврат `-1` при недостижимой сумме.",
        en: "Step through `dp[0] = 0`, state transitions `dp[x - c] + 1`, and the unreachable `-1` case.",
      },
      codeLines: WALKTHROUGH_CODES["coin-change-min"].split("\n"),
      presets: [
        { id: "cc1", label: "coins=[1, 3, 4], amount=6", slug: "coin-change-min", coins: [1, 3, 4], amount: 6 },
        { id: "cc2", label: "coins=[2, 5], amount=3 (-1)", slug: "coin-change-min", coins: [2, 5], amount: 3 },
        { id: "cc3", label: "coins=[1, 2, 5], amount=7", slug: "coin-change-min", coins: [1, 2, 5], amount: 7 },
      ],
    },
  },

  "lower-bound-insert": {
    slug: "lower-bound-insert",
    topics: [
      { uz: "Ikkilik qidiruv (Lower Bound)", ru: "Бинарный поиск (Lower Bound)", en: "Lower-Bound Binary Search" },
      { uz: "Yarim ochiq oraliq [lo, hi)", ru: "Полуоткрытый интервал [lo, hi)", en: "Half-Open Invariant [lo, hi)" },
      { uz: "O(log n) murakkablik", ru: "Сложность O(log n)", en: "Logarithmic Bounds" },
    ],
    ioExplanation: {
      uz: "Takrorlanmas sonlardan iborat o'suvchi tartibdagi `nums` ro'yxati va `target` qiymati beriladi. Agar `target` ro'yxatda bo'lsa, uning indeksini; aks holda tartibni buzmasdan joylashtiriladigan indeksini (ya'ni `nums[i] >= target` bo'ladigan eng kichik `i` ni) qaytaring.",
      ru: "Дан отсортированный по возрастанию список уникальных чисел `nums` и значение `target`. Верните индекс `target`, если он есть в списке, иначе — индекс, куда его следует вставить без нарушения порядка (наименьший индекс с `nums[i] >= target`).",
      en: "Given a strictly sorted list `nums` and a value `target`, return the index of `target` if found, or the index where it should be inserted in sorted order (the smallest `i` such that `nums[i] >= target`).",
    },
    visualExamples: [],
    intuition: {
      uz: "Oddiy ikkilik qidiruvdan farqli ravishda bu yerda javob `len(nums)` (massiv oxiri) ham bo'lishi mumkin. Shuning uchun yarim ochiq oraliq `[lo, hi)` tanlanadi: `lo = 0`, `hi = len(nums)`! Invariant: `lo` dan chapdagi barcha elementlar qat'iy `< target`, `hi` va undan o'ngdagilar esa `>= target`. Har qadamda `mid = (lo + hi) // 2` ni tekshiramiz: agar `nums[mid] < target` bo'lsa, `mid` ham chapda qolishi kerak (`lo = mid + 1`); aks holda `mid` nomzod bo'lib qoladi (`hi = mid`). Sikl `lo == hi` nuqtasida tugaydi va aynan shu `lo` kutilgan joy bo'ladi.",
      ru: "В отличие от обычного поиска, ответ здесь может быть равен `len(nums)` (вставка в самый конец). Поэтому удобно держать полуоткрытый интервал `[lo, hi)`: `lo = 0, hi = len(nums)`. Инвариант цикла `while lo < hi`: все элементы строго левее `lo` меньше `target`, а начиная с `hi` — не меньше `target`. Если `nums[mid] < target`, отбрасываем левую часть (`lo = mid + 1`), иначе сужаем правую границу до `hi = mid`, сохраняя `mid` как кандидата. Когда `lo == hi`, найден точный lower bound.",
      en: "Unlike exact binary search, the answer here can equal `len(nums)` (inserting after the last element). Using a half-open search range `[lo, hi)` starting at `lo = 0, hi = len(nums)` keeps every invariant crystal clear: indices strictly `< lo` always hold values `< target`, and indices `>= hi` hold values `>= target`. In `while lo < hi`, if `nums[mid] < target`, exclude `mid` via `lo = mid + 1`; otherwise `mid` remains a valid candidate so set `hi = mid`. When `lo` meets `hi`, `lo` is the exact lower-bound index.",
    },
    hints: [
      {
        uz: "Element barcha sonlardan katta bo'lsa indeks `len(nums)` chiqishi uchun `hi = len(nums)` deb oling (`len(nums) - 1` emas).",
        ru: "Задайте `hi = len(nums)`, чтобы учесть вставку в самый конец массива.",
        en: "Set `hi = len(nums)` (not `len(nums) - 1`) so tail insertion at index `len(nums)` is naturally reachable.",
      },
      {
        uz: "Sikl shartini `while lo < hi:` qilib yozing; `nums[mid] >= target` bo'lganda `hi = mid - 1` emas, `hi = mid` qiling.",
        ru: "Используйте цикл `while lo < hi:`: при `nums[mid] >= target` присваивайте `hi = mid`, а не `mid - 1`.",
        en: "Loop with `while lo < hi:` and set `hi = mid` (never `mid - 1`) when `nums[mid] >= target` so `mid` is never skipped.",
      },
      {
        uz: "Sikl tugaganda `lo == hi` bo'ladi va to'g'ri joylashtirish indeksi `return lo` bilan qaytadi.",
        ru: "После окончания цикла `lo == hi`, и именно `lo` является искомой позицией вставки.",
        en: "Once the loop finishes with `lo == hi`, `return lo` gives the exact lower bound.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Chiziqli skanerlash (Linear Scan)",
        ru: "Линейный поиск позиции",
        en: "Linear Threshold Scan",
      },
      summary: {
        uz: "Chapdan o'ngga yurib `nums[i] >= target` bo'lgan birinchi indeksni qaytarish to'g'ri ishlaydi, biroq tartiblanganlikdan foydalanmaydi (`O(n)`).",
        ru: "Пройти массив слева направо до первого элемента `>= target` просто, но не использует сортировку (`O(n)`).",
        en: "Scanning left to right for the first `nums[i] >= target` is easy to write, yet ignores sorted structure (`O(n)` time).",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Katta massivlarda `target` oxirida kelsa barcha `n` ta element tekshiriladi.",
        ru: "В худшем случае приходится проверять все `n` элементов.",
        en: "Scans up to all `n` elements when `target` belongs at the end.",
      },
      code: `def search_insert(nums, target):
    for i, x in enumerate(nums):
        if x >= target:
            return i
    return len(nums)`,
    },
    optimal: {
      title: {
        uz: "Yarim ochiq `[lo, hi)` Ikkilik Qidiruv",
        ru: "Бинарный поиск на полуинтервале [lo, hi)",
        en: "Half-Open [lo, hi) Lower Bound Search",
      },
      summary: {
        uz: "Har taqqoslashda nomzodlar diapazonini ikkiga bo'lib `O(log n)` tezlikda aniq `lower bound` indeksini topamiz.",
        ru: "На каждой итерации делим интервал `[lo, hi)` пополам и сходимся к точному индексу вставки за `O(log n)`.",
        en: "Halve the half-open candidate range `[lo, hi)` each step to lock onto the exact insertion index in `O(log n)`.",
      },
      timeComplexity: "O(log n)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Oraliq har qadamda yarmiga qisqaradi (`O(log n)`), xotirada esa faqat `lo`, `hi`, `mid` saqlanadi (`O(1)`).",
        ru: "Диапазон поиска уменьшается вдвое на каждом шаге (`O(log n)`), дополнительная память `O(1)`.",
        en: "Halves search space each iteration (`O(log n)` time) using constant `O(1)` pointer memory.",
      },
      code: WALKTHROUGH_CODES["lower-bound-insert"],
    },
    commonMistakes: [
      {
        uz: "`hi = len(nums) - 1` va `while lo < hi` ni aralashtirib yuborish — `target` barcha sonlardan katta bo'lganda eng oxirgi `len(nums)` o'rniga `len(nums) - 1` qaytib qoladi!",
        ru: "Смешать `hi = len(nums) - 1` с циклом `while lo < hi`: при вставке в конец ответ ошибочно остановится на `len(nums) - 1` вместо `len(nums)`.",
        en: "Combining `hi = len(nums) - 1` with `while lo < hi`: when `target` exceeds every element, `lo` stops at `len(nums) - 1` instead of `len(nums)`.",
      },
      {
        uz: "`nums[mid] >= target` holatida `hi = mid - 1` yozish (agar `while lo < hi` bo'lsa) — `mid` aynan to'g'ri javob bo'lsa uni tashlab yuboradi.",
        ru: "Ставить `hi = mid - 1` в схеме `while lo < hi`: если `mid` и был точным ответом, мы его потеряем.",
        en: "Writing `hi = mid - 1` inside `while lo < hi`: discards `mid` even when `nums[mid] == target` or `mid` is the insertion index.",
      },
      {
        uz: "Yangi elementni ro'yxatga `.insert()` qilib ro'yxatni qaytarish — masala o'zgargan massivni emas, faqat indeksni (`int`) qaytarishni so'raydi.",
        ru: "Вставлять элемент в `nums` через `.insert()` и возвращать список вместо целого индекса.",
        en: "Mutating `nums` with `.insert()` instead of returning only the integer insertion index.",
      },
    ],
    relatedSlugs: ["binary-search-index", "max-subarray-kadane", "merge-overlapping-intervals"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "`[lo, hi)` chegaralari bilan Lower Bound qidiruvi",
        ru: "Бинарный поиск вставки в интервале [lo, hi)",
        en: "Half-Open [lo, hi) Lower-Bound Walkthrough",
      },
      subtitle: {
        uz: "`hi = len(nums)` bo'lgani uchun massiv oxiriga joylashish (`return len(nums)`) va aniq topish bir xil invariant bilan ishlashini ko'ring.",
        ru: "Проследите, как инвариант `[lo, hi)` одинаково находит индекс внутри массива и позицию в конце (`len(nums)`).",
        en: "Inspect how `[lo, hi)` converges symmetrically for in-bounds matches, gaps, and tail insertions.",
      },
      codeLines: WALKTHROUGH_CODES["lower-bound-insert"].split("\n"),
      presets: [
        { id: "lb1", label: "[1, 3, 5, 6], target=2", slug: "lower-bound-insert", nums: [1, 3, 5, 6], target: 2 },
        { id: "lb2", label: "[1, 3, 5, 6], target=7", slug: "lower-bound-insert", nums: [1, 3, 5, 6], target: 7 },
        { id: "lb3", label: "[1, 3, 5, 6], target=5", slug: "lower-bound-insert", nums: [1, 3, 5, 6], target: 5 },
      ],
    },
  },

  "subarray-sum-equals-k": {
    slug: "subarray-sum-equals-k",
    topics: [
      { uz: "Prefiks yig'indi", ru: "Префиксные суммы", en: "Prefix Sums" },
      { uz: "Chastota xaritasi", ru: "Хеш-таблица частот", en: "Frequency Hash Map" },
      { uz: "Manfiy sonli massivlar", ru: "Отрицательные числа", en: "Handling Negatives" },
    ],
    ioExplanation: {
      uz: "Butun sonlar ro'yxati `nums` (manfiy, nol va musbat bo'lishi mumkin) hamda butun son `k` beriladi. Yig'indisi aniq `k` ga teng bo'lgan uzluksiz qism massivlar (`subarray`) umumiy sonini qaytaring.",
      ru: "Дан список целых чисел `nums` (включая отрицательные и нули) и целое число `k`. Верните общее количество непустых непрерывных подмассивов, сумма элементов которых равна ровно `k`.",
      en: "Given an integer list `nums` (which may contain negative numbers and zeros) and an integer `k`, return the total number of contiguous non-empty subarrays whose sum equals `k`.",
    },
    visualExamples: [],
    intuition: {
      uz: "Nima uchun bu yerda sirpanuvchi oyna (sliding window) ishlamaydi? Chunki massivda manfiy sonlar va `0` bo'lishi mumkin — oynani kengaytirish yig'indini har doim oshirmaydi! Buning o'rniga prefiks yig'indidan foydalanamiz: boshidan `r` gacha bo'lgan yig'indi `prefix` bo'lsa, `[l..r]` qism massiv yig'indisi `prefix[r] - prefix[l - 1]` ga teng. U `k` ga teng bo'lishi uchun ilgari nechta joyda `prefix[l - 1] = prefix - k` uchraganini bilish yetarli! `freq = {0: 1}` esa `0`-indeksdan boshlanadigan (`prefix == k`) qism massivlarni ham avtomatik sanaydi.",
      ru: "Скользящее окно здесь не работает из-за отрицательных чисел и нулей: расширение окна может уменьшать сумму, а сужение — увеличивать. Используем префиксные суммы: сумма отрезка `[l..r]` равна `prefix[r] - prefix[l - 1]`. Она равна `k` тогда и только тогда, когда раньше встречалась префиксная сумма `prefix - k`. Словарь `freq = {0: 1}` хранит, сколько раз встречалась каждая префиксная сумма (запись `0: 1` учитывает подмассивы от самого начала массива).",
      en: "A standard sliding window breaks here because negative numbers prevent monotonic sum growth as the window expands. Instead, use prefix sums: the sum of subarray `[l..r]` equals `prefix[r] - prefix[l - 1]`. That equals `k` precisely when an earlier prefix equaled `prefix - k`! Storing how many times each prior prefix sum occurred in `freq` lets us add `freq.get(prefix - k, 0)` in `O(1)`. Initializing `freq = {0: 1}` accounts for the empty prefix before index `0`, catching subarrays that start at index `0` where `prefix == k`.",
    },
    hints: [
      {
        uz: "Agar joriy prefiks yig'indi `prefix` bo'lsa, undan `k` ni ayirganda qoladigan `prefix - k` oldin necha marta uchraganini lug'atdan qidiring.",
        ru: "Для текущей префиксной суммы `prefix` ищите в словаре, сколько раз ранее встречалась сумма `prefix - k`.",
        en: "At each step with cumulative sum `prefix`, look up how many earlier prefixes equaled `prefix - k`.",
      },
      {
        uz: "Lug'atni bo'sh `{}` emas, `{0: 1}` bilan boshlang — bu massiv boshidan `k` yig'indi beradigan holatlarni sanash uchun zarur.",
        ru: "Инициализируйте словарь как `freq = {0: 1}`, чтобы учесть подмассивы, начинающиеся прямо с нулевого индекса.",
        en: "Seed `freq = {0: 1}` (not `{}`) so subarrays starting at index `0` whose sum equals `k` are counted.",
      },
      {
        uz: "`total += freq.get(prefix - k, 0)` ni `freq[prefix]` ni oshirishdan oldin bajaring — aks holda `k == 0` bo'lganda bo'sh qism massiv o'z-o'zini sanab yuboradi.",
        ru: "Сначала прибавляйте `freq.get(prefix - k, 0)` к ответу, и только потом увеличивайте `freq[prefix]` — это защитит от ложного совпадения при `k = 0`.",
        en: "Always add `freq.get(prefix - k, 0)` BEFORE incrementing `freq[prefix]` so when `k == 0` a prefix never matches itself as an empty subarray.",
      },
    ],
    bruteForce: {
      title: {
        uz: "Barcha qism massivlarni sanash (O(n^2))",
        ru: "Перебор всех подмассивов (O(n^2))",
        en: "Brute-Force Subarray Enumeration",
      },
      summary: {
        uz: "Har bir `i` dan boshlab `j` ni oxirigacha surib yig'indini tekshirish to'g'ri, biroq katta kirishlarda vaqt chegarasidan oshib ketadi.",
        ru: "Зафиксировать начало `i` и перебирать конец `j`, проверяя `total == k` — работает корректно, но за `O(n^2)`.",
        en: "Fix start `i` and sweep `j` rightward checking `running_sum == k` — handles negatives accurately, yet costs `O(n^2)`.",
      },
      timeComplexity: "O(n^2)",
      spaceComplexity: "O(1)",
      complexityNote: {
        uz: "Ikkita ichma-ich sikl barcha `n*(n+1)/2` qism massivlarni aylanadi.",
        ru: "Два вложенных цикла проверяют все возможные пары границ `(i, j)`.",
        en: "Checks every `(i, j)` pair in `O(n^2)` time with `O(1)` auxiliary space.",
      },
      code: `def subarray_sum_k(nums, k):
    total = 0
    for i in range(len(nums)):
        s = 0
        for j in range(i, len(nums)):
            s += nums[j]
            if s == k:
                total += 1
    return total`,
    },
    optimal: {
      title: {
        uz: "Prefiks Yig'indi + Chastota Xaritasi (`freq = {0: 1}`)",
        ru: "Префиксная сумма и хеш-таблица частот",
        en: "Prefix Sum + Frequency Hash Map",
      },
      summary: {
        uz: "Har bir elementda `prefix += x`, `total += freq.get(prefix - k, 0)`, va `freq[prefix] += 1` bajariladi — bitta o'tishda aniq hisob.",
        ru: "На каждом элементе обновляем `prefix`, прибавляем `freq.get(prefix - k, 0)` и записываем `prefix` в `freq`.",
        en: "Single pass: update running `prefix`, query `freq.get(prefix - k, 0)` to count valid ending subarrays, then record `prefix` in `freq`.",
      },
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      complexityNote: {
        uz: "Har bir element uchun xesh-jadval amali `O(1)` bo'lgani uchun umumiy vaqt `O(n)`. `n` tagacha prefiks saqlanishi mumkin (`O(n)` xotira).",
        ru: "Один проход за `O(n)` благодаря `O(1)` поиску в словаре; в таблице может накопиться до `n + 1` ключей (`O(n)` памяти).",
        en: "Single `O(n)` pass with `O(1)` average hash lookups; storing distinct prefix sums uses up to `O(n)` space.",
      },
      code: WALKTHROUGH_CODES["subarray-sum-equals-k"],
    },
    commonMistakes: [
      {
        uz: "`freq = {0: 1}` ni unutib `{}` dan boshlash: masalan `[1, 1, 1], k = 2` kirganda birinchi `[1, 1]` qism massivi (`prefix = 2`, `need = 0`) sanalmay qoladi.",
        ru: "Забыть `0: 1` в начальном словаре: для `[1, 1, 1], k = 2` первый отрезок `[1, 1]` с суммой `2` потеряется.",
        en: "Initializing `freq = {}` instead of `{0: 1}`: misses every matching prefix subarray starting at index `0`.",
      },
      {
        uz: "Manfiy sonli massivda sirpanuvchi oyna (`while curr > k`) yozish — `nums = [1, -1, 0], k = 0` kabi misollarda noto'g'ri natija chiqaradi.",
        ru: "Пытаться решить задачу скользящим окном: с отрицательными числами и нулями (например, `[1, -1, 0], k = 0`) окно ломается.",
        en: "Applying a two-pointer sliding window when negative values exist (e.g., `[1, -1, 0]` with `k = 0`), where shrinking/growing is non-monotonic.",
      },
      {
        uz: "Bir xil `prefix` bir necha marta uchrasa indeksni saqlash (`freq[prefix] = i`) — bu faqat 1 ta qism massivni sanaydi, bizga esa takrorlanish soni (`+ 1`) kerak!",
        ru: "Хранить в словаре только индекс или `True` вместо счётчика повторений: несколько префиксов с одной суммой дают несколько различных подмассивов.",
        en: "Storing a boolean/index instead of frequency count in `freq`: when the same prefix occurs multiple times, every earlier occurrence creates a distinct valid subarray.",
      },
    ],
    relatedSlugs: ["max-subarray-kadane", "two-sum-indices", "longest-unique-substring"],
    animation: {
      kind: "step-walkthrough",
      title: {
        uz: "Prefiks yig'indi va `prefix - k` chastota qidiruvi",
        ru: "Префиксные суммы и поиск `prefix - k` в словаре",
        en: "Prefix Sum & `freq[prefix - k]` Lookup Walkthrough",
      },
      subtitle: {
        uz: "`freq = {0: 1}` qanday qilib 0-indeksdan boshlangan va manfiy sonli qism massivlarni sanashini ko'ring.",
        ru: "Посмотрите, как `{0: 1}` и частоты префиксов работают даже с отрицательными числами и нулями.",
        en: "Trace `prefix`, `prefix - k` lookups against `freq = {0: 1}`, and negative/zero element cases.",
      },
      codeLines: WALKTHROUGH_CODES["subarray-sum-equals-k"].split("\n"),
      presets: [
        { id: "sk1", label: "[1, 1, 1], k=2", slug: "subarray-sum-equals-k", nums: [1, 1, 1], k: 2 },
        { id: "sk2", label: "[1, -1, 1, 2], k=2", slug: "subarray-sum-equals-k", nums: [1, -1, 1, 2], k: 2 },
        { id: "sk3", label: "[3, 4, -7, 1, 3, 3], k=7", slug: "subarray-sum-equals-k", nums: [3, 4, -7, 1, 3, 3], k: 7 },
      ],
    },
  },
};

export const PROBLEM_GUIDES: Record<string, ProblemLearningGuide> = {
  ...EXTRA_PROBLEM_GUIDES,
  ...ADVANCED_PROBLEM_GUIDES,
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
