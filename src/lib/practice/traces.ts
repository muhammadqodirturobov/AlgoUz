import type { LocalizedText } from "./types";

export interface AlgorithmStep<TState = unknown> {
  stepNumber: number;
  activeLine: number;
  variables: Record<string, string>;
  explanation: LocalizedText;
  state: TState;
}

/* ── 1. Binary Search ────────────────────────────────────────────────────── */
export const BINARY_SEARCH_OPTIMAL_CODE = `def binary_search(nums, target):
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

export interface BinarySearchState {
  nums: number[];
  target: number;
  lo: number;
  hi: number;
  mid: number | null;
  foundIndex: number | null;
  discardedHint: "left" | "right" | null;
}

export function buildBinarySearchTrace(
  nums: number[],
  target: number
): Array<AlgorithmStep<BinarySearchState>> {
  const steps: Array<AlgorithmStep<BinarySearchState>> = [];
  let lo = 0;
  let hi = nums.length - 1;
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: { lo: String(lo), hi: String(hi), target: String(target) },
    explanation: {
      uz: `Qidiruv oralig'i o'rnatildi: lo = ${lo}, hi = ${hi}.`,
      ru: `Границы поиска заданы: lo = ${lo}, hi = ${hi}.`,
      en: `Initialized search bounds: lo = ${lo}, hi = ${hi}.`,
    },
    state: { nums, target, lo, hi, mid: null, foundIndex: null, discardedHint: null },
  });

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    const val = nums[mid];

    steps.push({
      stepNumber: stepNum++,
      activeLine: 4,
      variables: {
        lo: String(lo),
        hi: String(hi),
        mid: String(mid),
        "nums[mid]": String(val),
      },
      explanation: {
        uz: `O'rta indeks mid = (${lo} + ${hi}) // 2 = ${mid}, qiymat nums[${mid}] = ${val}.`,
        ru: `Средний индекс mid = (${lo} + ${hi}) // 2 = ${mid}, значение nums[${mid}] = ${val}.`,
        en: `Computed midpoint mid = (${lo} + ${hi}) // 2 = ${mid}, value nums[${mid}] = ${val}.`,
      },
      state: { nums, target, lo, hi, mid, foundIndex: null, discardedHint: null },
    });

    if (val === target) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        variables: { mid: String(mid), return: String(mid) },
        explanation: {
          uz: `nums[${mid}] == ${target}! Maqsad topildi, indeks ${mid} qaytariladi.`,
          ru: `nums[${mid}] == ${target}! Цель найдена, возвращаем индекс ${mid}.`,
          en: `nums[${mid}] == ${target}! Target found, returning index ${mid}.`,
        },
        state: { nums, target, lo, hi, mid, foundIndex: mid, discardedHint: null },
      });
      return steps;
    }

    if (val < target) {
      const nextLo = mid + 1;
      steps.push({
        stepNumber: stepNum++,
        activeLine: 8,
        variables: {
          "nums[mid]": String(val),
          target: String(target),
          lo: String(nextLo),
          hi: String(hi),
        },
        explanation: {
          uz: `${val} < ${target} bo'lgani uchun chap yarmi [0..${mid}] tashlab yuboriladi. lo = ${nextLo}.`,
          ru: `Так как ${val} < ${target}, отбрасываем левую половину [0..${mid}]. lo = ${nextLo}.`,
          en: `Since ${val} < ${target}, discard the left half [0..${mid}] and set lo = ${nextLo}.`,
        },
        state: { nums, target, lo: nextLo, hi, mid, foundIndex: null, discardedHint: "left" },
      });
      lo = nextLo;
    } else {
      const nextHi = mid - 1;
      steps.push({
        stepNumber: stepNum++,
        activeLine: 10,
        variables: {
          "nums[mid]": String(val),
          target: String(target),
          lo: String(lo),
          hi: String(nextHi),
        },
        explanation: {
          uz: `${val} > ${target} bo'lgani uchun o'ng yarmi [${mid}..${nums.length - 1}] tashlab yuboriladi. hi = ${nextHi}.`,
          ru: `Так как ${val} > ${target}, отбрасываем правую половину [${mid}..${nums.length - 1}]. hi = ${nextHi}.`,
          en: `Since ${val} > ${target}, discard the right half [${mid}..${nums.length - 1}] and set hi = ${nextHi}.`,
        },
        state: { nums, target, lo, hi: nextHi, mid, foundIndex: null, discardedHint: "right" },
      });
      hi = nextHi;
    }
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 11,
    variables: { lo: String(lo), hi: String(hi), return: "-1" },
    explanation: {
      uz: `lo (${lo}) > hi (${hi}): qidiruv oralig'i tugadi, ${target} topilmadi (-1).`,
      ru: `lo (${lo}) > hi (${hi}): область поиска пуста, ${target} не найден (-1).`,
      en: `lo (${lo}) > hi (${hi}): search space exhausted, returning -1.`,
    },
    state: { nums, target, lo, hi, mid: null, foundIndex: -1, discardedHint: null },
  });

  return steps;
}

/* ── 2. Valid Parentheses ────────────────────────────────────────────────── */
export const VALID_BRACKETS_OPTIMAL_CODE = `def is_valid_brackets(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in "([{":
            stack.append(ch)
        elif not stack or stack.pop() != pairs[ch]:
            return False
    return len(stack) == 0`;

export interface ValidBracketsState {
  chars: string[];
  currentIndex: number | null;
  stack: string[];
  action: "init" | "push" | "pop_match" | "mismatch" | "done";
  isValid: boolean | null;
}

export function buildValidBracketsTrace(
  s: string
): Array<AlgorithmStep<ValidBracketsState>> {
  const chars = s.split("");
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];
  const steps: Array<AlgorithmStep<ValidBracketsState>> = [];
  let stepNum = 1;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    variables: { s: `"${s}"`, stack: "[]" },
    explanation: {
      uz: "Bo'sh stek `stack = []` yaratildi. Ochiluvchi qavslar stekka qo'shiladi.",
      ru: "Создан пустой стек `stack = []`. Открывающие скобки будут добавляться в стек.",
      en: "Initialized an empty `stack = []`. Opening brackets will be pushed onto it.",
    },
    state: { chars, currentIndex: null, stack: [], action: "init", isValid: null },
  });

  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if ("([{".includes(ch)) {
      stack.push(ch);
      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        variables: { i: String(i), ch: `'${ch}'`, stack: JSON.stringify(stack) },
        explanation: {
          uz: `Ochiluvchi qavs \`${ch}\` stek ustiga qo'shildi (push).`,
          ru: `Открывающая скобка \`${ch}\` помещена на вершину стека (push).`,
          en: `Pushed opening bracket \`${ch}\` onto the stack.`,
        },
        state: { chars, currentIndex: i, stack: [...stack], action: "push", isValid: null },
      });
    } else {
      const top = stack[stack.length - 1];
      if (stack.length === 0 || top !== pairs[ch]) {
        steps.push({
          stepNumber: stepNum++,
          activeLine: 8,
          variables: {
            i: String(i),
            ch: `'${ch}'`,
            expected: `'${pairs[ch] ?? "?"}'`,
            top: top ? `'${top}'` : "empty",
            return: "False",
          },
          explanation: {
            uz: `Mos kelmadi! \`${ch}\` uchun stek ustida \`${pairs[ch] ?? "?"}\` bo'lishi kerak edi, lekin ${
              top ? `\`${top}\` topildi` : "stek bo'sh"
            }. Natija: False.`,
            ru: `Несовпадение! Для \`${ch}\` на вершине стека ожидалась \`${pairs[ch] ?? "?"}\`, но ${
              top ? `там \`${top}\`` : "стек пуст"
            }. Возвращаем False.`,
            en: `Mismatch! \`${ch}\` requires \`${pairs[ch] ?? "?"}\` on top of the stack, but ${
              top ? `found \`${top}\`` : "the stack is empty"
            }. Returning False.`,
          },
          state: { chars, currentIndex: i, stack: [...stack], action: "mismatch", isValid: false },
        });
        return steps;
      }

      stack.pop();
      steps.push({
        stepNumber: stepNum++,
        activeLine: 7,
        variables: {
          i: String(i),
          ch: `'${ch}'`,
          popped: `'${top}'`,
          stack: JSON.stringify(stack),
        },
        explanation: {
          uz: `Yopiluvchi \`${ch}\` stek ustidagi \`${top}\` bilan mos keldi va olindi (pop).`,
          ru: `Закрывающая \`${ch}\` совпала с \`${top}\` на вершине стека — удаляем (pop).`,
          en: `Closing \`${ch}\` matched \`${top}\` at the top of the stack and popped it.`,
        },
        state: { chars, currentIndex: i, stack: [...stack], action: "pop_match", isValid: null },
      });
    }
  }

  const valid = stack.length === 0;
  steps.push({
    stepNumber: stepNum++,
    activeLine: 9,
    variables: { stack: JSON.stringify(stack), return: valid ? "True" : "False" },
    explanation: {
      uz: valid
        ? "Barcha belgilar tekshirildi va stek bo'sh! Natija: True."
        : `Satr tugadi, lekin stekda yopilmagan ${stack.length} ta qavs qoldi. Natija: False.`,
      ru: valid
        ? "Все символы проверены и стек пуст! Возвращаем True."
        : `Строка закончилась, но в стеке осталось ${stack.length} незакрытых скобок. Возвращаем False.`,
      en: valid
        ? "All characters processed and stack is empty! Returning True."
        : `End of string reached with ${stack.length} unclosed bracket(s) remaining. Returning False.`,
    },
    state: { chars, currentIndex: null, stack: [...stack], action: "done", isValid: valid },
  });

  return steps;
}

/* ── 3. Reverse Linked List ──────────────────────────────────────────────── */
export const REVERSE_LINKED_LIST_OPTIMAL_CODE = `def reverse_linked_list(values):
    prev, curr = None, 0
    # Pointer reversal on linked nodes:
    while curr < len(values):
        next_node = curr + 1
        # curr.next = prev
        prev = curr
        curr = next_node
    return prev`;

export const REVERSE_LINKED_LIST_EDITOR_CODE = `class ListNode:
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

export interface ReverseLinkedListState {
  nodes: number[];
  prevIdx: number | null;
  currIdx: number | null;
  nextIdx: number | null;
  /** Directed edges [fromIdx, toIdx] where toIdx = -1 means None/null */
  edges: Array<[number, number]>;
}

export function buildReverseLinkedListTrace(
  nodes: number[]
): Array<AlgorithmStep<ReverseLinkedListState>> {
  const steps: Array<AlgorithmStep<ReverseLinkedListState>> = [];
  let stepNum = 1;

  // Initial forward edges: i -> i + 1, last -> -1 (None)
  const edges: Array<[number, number]> = nodes.map((_, i) => [
    i,
    i + 1 < nodes.length ? i + 1 : -1,
  ]);

  let prevIdx: number | null = null;
  let currIdx: number | null = nodes.length > 0 ? 0 : null;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    variables: {
      prev: "None",
      curr: currIdx !== null ? String(nodes[currIdx]) : "None",
    },
    explanation: {
      uz: `Boshlang'ich holat: \`prev = None\`, \`curr\` birinchi tugunga (${
        currIdx !== null ? nodes[currIdx] : "None"
      }) ko'rsatmoqda.`,
      ru: `Инициализация: \`prev = None\`, \`curr\` указывает на первый узел (${
        currIdx !== null ? nodes[currIdx] : "None"
      }).`,
      en: `Initialized \`prev = None\` and \`curr\` pointing to head (${
        currIdx !== null ? nodes[currIdx] : "None"
      }).`,
    },
    state: {
      nodes,
      prevIdx,
      currIdx,
      nextIdx: null,
      edges: edges.map((e) => [...e] as [number, number]),
    },
  });

  while (currIdx !== null && currIdx < nodes.length) {
    const nextIdx = currIdx + 1 < nodes.length ? currIdx + 1 : null;

    steps.push({
      stepNumber: stepNum++,
      activeLine: 5,
      variables: {
        prev: prevIdx !== null ? String(nodes[prevIdx]) : "None",
        curr: String(nodes[currIdx]),
        next_node: nextIdx !== null ? String(nodes[nextIdx]) : "None",
      },
      explanation: {
        uz: `\`next_node\` sifatida keyingi tugun (${
          nextIdx !== null ? nodes[nextIdx] : "None"
        }) saqlab olindi, aks holda zanjir uzilib qoladi.`,
        ru: `Сохраняем \`next_node\` (${
          nextIdx !== null ? nodes[nextIdx] : "None"
        }), чтобы не потерять остаток списка при развороте ссылки.`,
        en: `Save \`next_node\` (${
          nextIdx !== null ? nodes[nextIdx] : "None"
        }) before reversing \`curr.next\`.`,
      },
      state: {
        nodes,
        prevIdx,
        currIdx,
        nextIdx,
        edges: edges.map((e) => [...e] as [number, number]),
      },
    });

    // Reverse curr's outgoing link to point to prevIdx (-1 if null)
    edges[currIdx] = [currIdx, prevIdx !== null ? prevIdx : -1];

    steps.push({
      stepNumber: stepNum++,
      activeLine: 6,
      variables: {
        "curr.next": prevIdx !== null ? String(nodes[prevIdx]) : "None",
        prev: prevIdx !== null ? String(nodes[prevIdx]) : "None",
        curr: String(nodes[currIdx]),
      },
      explanation: {
        uz: `Tugun ${nodes[currIdx]} ning ko'rsatkichi teskari yo'naltirildi: \`curr.next = ${
          prevIdx !== null ? nodes[prevIdx] : "None"
        }\`.`,
        ru: `Разворачиваем стрелку узла ${nodes[currIdx]}: \`curr.next = ${
          prevIdx !== null ? nodes[prevIdx] : "None"
        }\`.`,
        en: `Reversed pointer for node ${nodes[currIdx]}: \`curr.next = ${
          prevIdx !== null ? nodes[prevIdx] : "None"
        }\`.`,
      },
      state: {
        nodes,
        prevIdx,
        currIdx,
        nextIdx,
        edges: edges.map((e) => [...e] as [number, number]),
      },
    });

    prevIdx = currIdx;
    currIdx = nextIdx;

    steps.push({
      stepNumber: stepNum++,
      activeLine: 8,
      variables: {
        prev: String(nodes[prevIdx]),
        curr: currIdx !== null ? String(nodes[currIdx]) : "None",
      },
      explanation: {
        uz: `Ko'rsatkichlar siljidi: \`prev = ${nodes[prevIdx]}\`, \`curr = ${
          currIdx !== null ? nodes[currIdx] : "None"
        }\`.`,
        ru: `Сдвигаем указатели: \`prev = ${nodes[prevIdx]}\`, \`curr = ${
          currIdx !== null ? nodes[currIdx] : "None"
        }\`.`,
        en: `Advance pointers: \`prev = ${nodes[prevIdx]}\`, \`curr = ${
          currIdx !== null ? nodes[currIdx] : "None"
        }\`.`,
      },
      state: {
        nodes,
        prevIdx,
        currIdx,
        nextIdx: null,
        edges: edges.map((e) => [...e] as [number, number]),
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 9,
    variables: {
      prev: prevIdx !== null ? String(nodes[prevIdx]) : "None",
      result: JSON.stringify([...nodes].reverse()),
    },
    explanation: {
      uz: `Teskari qilish tugadi! Yangi bosh tugun \`prev\` (${
        prevIdx !== null ? nodes[prevIdx] : "None"
      }).`,
      ru: `Разворот завершён! Новая голова списка — \`prev\` (${
        prevIdx !== null ? nodes[prevIdx] : "None"
      }).`,
      en: `Reversal complete! \`prev\` (${
        prevIdx !== null ? nodes[prevIdx] : "None"
      }) is the new head.`,
    },
    state: {
      nodes,
      prevIdx,
      currIdx: null,
      nextIdx: null,
      edges: edges.map((e) => [...e] as [number, number]),
    },
  });

  return steps;
}

/* ── 4. Merge Intervals ──────────────────────────────────────────────────── */
export const MERGE_INTERVALS_OPTIMAL_CODE = `def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = [intervals[0][:]]
    for start, end in intervals[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged`;

export interface MergeIntervalsState {
  sortedIntervals: Array<[number, number]>;
  currentIndex: number | null;
  merged: Array<[number, number]>;
  action: "sort" | "overlap" | "append" | "done";
  minCoord: number;
  maxCoord: number;
}

export function buildMergeIntervalsTrace(
  rawIntervals: Array<[number, number]>
): Array<AlgorithmStep<MergeIntervalsState>> {
  const sorted = [...rawIntervals]
    .map(([a, b]) => [a, b] as [number, number])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  const allCoords = sorted.flat();
  const minCoord = Math.min(0, ...allCoords);
  const maxCoord = Math.max(10, ...allCoords);

  const steps: Array<AlgorithmStep<MergeIntervalsState>> = [];
  let stepNum = 1;

  if (sorted.length === 0) {
    return [
      {
        stepNumber: 1,
        activeLine: 9,
        variables: { merged: "[]" },
        explanation: {
          uz: "Oraliqlar bo'sh, `[]` qaytariladi.",
          ru: "Список интервалов пуст, возвращаем `[]`.",
          en: "Empty intervals list, returning `[]`.",
        },
        state: { sortedIntervals: [], currentIndex: null, merged: [], action: "done", minCoord: 0, maxCoord: 10 },
      },
    ];
  }

  const merged: Array<[number, number]> = [[sorted[0][0], sorted[0][1]]];

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    variables: {
      sorted: JSON.stringify(sorted),
      merged: JSON.stringify(merged),
    },
    explanation: {
      uz: `Oraliqlar boshlanish nuqtasi bo'yicha saralandi va birinchi oraliq [${sorted[0][0]}, ${sorted[0][1]}] \`merged\` ga qo'shildi.`,
      ru: `Интервалы отсортированы по началу, первый интервал [${sorted[0][0]}, ${sorted[0][1]}] добавлен в \`merged\`.`,
      en: `Sorted intervals by start time and initialized \`merged\` with [${sorted[0][0]}, ${sorted[0][1]}].`,
    },
    state: {
      sortedIntervals: sorted,
      currentIndex: 0,
      merged: merged.map((m) => [...m] as [number, number]),
      action: "sort",
      minCoord,
      maxCoord,
    },
  });

  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    const last = merged[merged.length - 1];

    if (start <= last[1]) {
      const nextEnd = Math.max(last[1], end);
      last[1] = nextEnd;
      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        variables: {
          current: `[${start}, ${end}]`,
          "merged[-1]": `[${last[0]}, ${last[1]}]`,
        },
        explanation: {
          uz: `Kesishish bor: ${start} <= ${last[1]}! Oxirgi oraliq tugashi max(${last[1]}, ${end}) = ${nextEnd} ga kengaytirildi.`,
          ru: `Пересечение: ${start} <= ${last[1]}! Расширяем последний интервал до [${last[0]}, ${nextEnd}].`,
          en: `Overlap detected (${start} <= ${last[1]}): merged into [${last[0]}, ${nextEnd}].`,
        },
        state: {
          sortedIntervals: sorted,
          currentIndex: i,
          merged: merged.map((m) => [...m] as [number, number]),
          action: "overlap",
          minCoord,
          maxCoord,
        },
      });
    } else {
      merged.push([start, end]);
      steps.push({
        stepNumber: stepNum++,
        activeLine: 8,
        variables: {
          current: `[${start}, ${end}]`,
          merged: JSON.stringify(merged),
        },
        explanation: {
          uz: `Kesishmaydi (${start} > ${last[1]}). [${start}, ${end}] alohida yangi oraliq sifatida qo'shildi.`,
          ru: `Нет пересечения (${start} > ${last[1]}). Добавляем [${start}, ${end}] как новый интервал.`,
          en: `No overlap (${start} > ${last[1]}): appended [${start}, ${end}] as a new interval.`,
        },
        state: {
          sortedIntervals: sorted,
          currentIndex: i,
          merged: merged.map((m) => [...m] as [number, number]),
          action: "append",
          minCoord,
          maxCoord,
        },
      });
    }
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 9,
    variables: { return: JSON.stringify(merged) },
    explanation: {
      uz: `Birlashish yakunlandi! Natija: ${JSON.stringify(merged)}.`,
      ru: `Слияние завершено! Результат: ${JSON.stringify(merged)}.`,
      en: `Merging complete! Returning ${JSON.stringify(merged)}.`,
    },
    state: {
      sortedIntervals: sorted,
      currentIndex: null,
      merged: merged.map((m) => [...m] as [number, number]),
      action: "done",
      minCoord,
      maxCoord,
    },
  });

  return steps;
}

/* ── 5. Climbing Stairs ──────────────────────────────────────────────────── */
export const CLIMBING_STAIRS_OPTIMAL_CODE = `def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`;

export interface ClimbingStairsState {
  n: number;
  dp: Array<number | null>;
  currentStep: number | null;
  fromOne: number | null;
  fromTwo: number | null;
}

export function buildClimbingStairsTrace(
  n: number
): Array<AlgorithmStep<ClimbingStairsState>> {
  const clamped = Math.max(1, Math.min(8, n));
  const steps: Array<AlgorithmStep<ClimbingStairsState>> = [];
  let stepNum = 1;

  if (clamped <= 2) {
    const dp: Array<number | null> = Array.from({ length: clamped + 1 }, (_, i) =>
      i === 0 ? 1 : i
    );
    steps.push({
      stepNumber: stepNum++,
      activeLine: 3,
      variables: { n: String(clamped), return: String(clamped) },
      explanation: {
        uz: `Asosiy holat: n = ${clamped} <= 2, shuning uchun javob ${clamped}.`,
        ru: `Базовый случай: n = ${clamped} <= 2, поэтому сразу возвращаем ${clamped}.`,
        en: `Base case: n = ${clamped} <= 2, so return ${clamped}.`,
      },
      state: { n: clamped, dp, currentStep: clamped, fromOne: null, fromTwo: null },
    });
    return steps;
  }

  const dp: Array<number | null> = Array(clamped + 1).fill(null);
  dp[0] = 1;
  dp[1] = 1;
  dp[2] = 2;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 5,
    variables: { n: String(clamped), "dp[1]": "1", "dp[2]": "2" },
    explanation: {
      uz: "Asosiy pog'onalar o'rnatildi: 1-pog'onaga 1 usul, 2-pog'onaga 2 usul (`1+1` yoki `2`).",
      ru: "Заданы базовые ступени: до 1-й — 1 способ, до 2-й — 2 способа (`1+1` или `2`).",
      en: "Initialized base cases: `dp[1] = 1` way, `dp[2] = 2` ways (`1+1` or `2`).",
    },
    state: { n: clamped, dp: [...dp], currentStep: 2, fromOne: 1, fromTwo: 0 },
  });

  for (let i = 3; i <= clamped; i++) {
    const prev1 = dp[i - 1] ?? 0;
    const prev2 = dp[i - 2] ?? 0;
    dp[i] = prev1 + prev2;

    steps.push({
      stepNumber: stepNum++,
      activeLine: 7,
      variables: {
        i: String(i),
        [`dp[${i - 1}]`]: String(prev1),
        [`dp[${i - 2}]`]: String(prev2),
        [`dp[${i}]`]: String(dp[i]),
      },
      explanation: {
        uz: `${i}-pog'onaga ${i - 1}-dan (+1 qadam) yoki ${i - 2}-dan (+2 qadam) kelish mumkin: dp[${i}] = ${prev1} + ${prev2} = ${dp[i]}.`,
        ru: `На ступень ${i} можно прийти с ${i - 1} (+1 шаг) или с ${i - 2} (+2 шага): dp[${i}] = ${prev1} + ${prev2} = ${dp[i]}.`,
        en: `Step ${i} can be reached from ${i - 1} (+1) or ${i - 2} (+2): dp[${i}] = ${prev1} + ${prev2} = ${dp[i]}.`,
      },
      state: {
        n: clamped,
        dp: [...dp],
        currentStep: i,
        fromOne: i - 1,
        fromTwo: i - 2,
      },
    });
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 8,
    variables: { [`dp[${clamped}]`]: String(dp[clamped]), return: String(dp[clamped]) },
    explanation: {
      uz: `Barcha ${clamped} pog'ona hisoblandi! Jami usullar soni: ${dp[clamped]}.`,
      ru: `Все ${clamped} ступеней вычислены! Итого способов: ${dp[clamped]}.`,
      en: `Completed DP table up to step ${clamped}! Total distinct ways: ${dp[clamped]}.`,
    },
    state: {
      n: clamped,
      dp: [...dp],
      currentStep: clamped,
      fromOne: clamped - 1,
      fromTwo: clamped - 2,
    },
  });

  return steps;
}
