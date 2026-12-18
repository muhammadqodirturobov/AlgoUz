import type { LocalizedText } from "../practice/types";

export type HeapMode = "min" | "max";

export type HeapPresetId =
  | "unsorted"
  | "duplicates"
  | "negatives"
  | "single"
  | "empty";

export type HeapOperationId = "build-heap" | "insert" | "extract" | "peek";

export const HEAP_PRESET_ARRAYS: Record<HeapPresetId, number[]> = {
  unsorted: [35, 12, 48, 7, 25, 18, 9],
  duplicates: [10, 4, 10, 2, 4, 8],
  negatives: [-3, 14, -10, 5, 0, -3],
  single: [42],
  empty: [],
};

export interface HeapOperationSpec {
  id: HeapOperationId;
  codeLines: string[];
}

export const HEAP_OPERATIONS: Record<HeapOperationId, HeapOperationSpec> = {
  peek: {
    id: "peek",
    codeLines: [
      "def heap_peek(heap):",
      "    if not heap:",
      "        return None",
      "    return heap[0]",
    ],
  },
  insert: {
    id: "insert",
    codeLines: [
      "heap.append(val)                  # Place at next leaf",
      "i = len(heap) - 1",
      "while i > 0:",
      "    p = (i - 1) // 2              # Parent index",
      "    if beats(heap[i], heap[p]):   # Restore heap invariant",
      "        heap[i], heap[p] = heap[p], heap[i]",
      "        i = p",
      "    else: break",
    ],
  },
  extract: {
    id: "extract",
    codeLines: [
      "if not heap: return None",
      "root_val = heap[0]",
      "last = heap.pop()                 # Remove tail leaf",
      "if heap:",
      "    heap[0] = last                # Promote last leaf to root",
      "    # Sift down while best child beats heap[i]:",
      "    heap[i], heap[best] = heap[best], heap[i]",
      "return root_val",
    ],
  },
  "build-heap": {
    id: "build-heap",
    codeLines: [
      "n = len(arr)",
      "for i in range(n // 2 - 1, -1, -1):",
      "    # Sift down node i toward best child:",
      "    best = left_or_right_best(arr, i, n)",
      "    if beats(arr[best], arr[i]):",
      "        arr[i], arr[best] = arr[best], arr[i]",
      "return arr",
    ],
  },
};

export interface HeapTraceStep {
  stepNumber: number;
  activeLine: number;
  mode: HeapMode;
  array: number[];
  activeIndex: number | null;
  parentIndex: number | null;
  childIndices: number[];
  swapIndices: [number, number] | null;
  matchedIndex: number | null;
  extractedValue: number | null;
  comparisonText: string | null;
  explanation: LocalizedText;
}

export function beats(a: number, b: number, mode: HeapMode): boolean {
  return mode === "min" ? a < b : a > b;
}

export function isValidHeapArray(arr: number[], mode: HeapMode): boolean {
  const n = arr.length;
  for (let i = 0; i < Math.floor(n / 2); i++) {
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (left < n && beats(arr[left], arr[i], mode)) return false;
    if (right < n && beats(arr[right], arr[i], mode)) return false;
  }
  return true;
}

/** Ensures a clean valid heap array before insert/extract/peek operations start. */
export function buildValidHeapArray(input: number[], mode: HeapMode): number[] {
  const arr = [...input];
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    let cur = i;
    while (2 * cur + 1 < n) {
      let best = 2 * cur + 1;
      const right = 2 * cur + 2;
      if (right < n && beats(arr[right], arr[best], mode)) {
        best = right;
      }
      if (!beats(arr[best], arr[cur], mode)) break;
      [arr[cur], arr[best]] = [arr[best], arr[cur]];
      cur = best;
    }
  }
  return arr;
}

export interface HeapTreeNodeLayout {
  index: number;
  val: number;
  x: number; // 0..600
  y: number; // 0..265
  parentIndex: number | null;
}

export function computeHeapTreeLayout(array: number[]): HeapTreeNodeLayout[] {
  const n = array.length;
  if (n === 0) return [];
  const maxDepth = Math.floor(Math.log2(n));
  const out: HeapTreeNodeLayout[] = [];

  for (let i = 0; i < n; i++) {
    const depth = Math.floor(Math.log2(i + 1));
    const levelStart = Math.pow(2, depth) - 1;
    const posInLevel = i - levelStart;
    const slotsInLevel = Math.pow(2, depth);
    const x = ((posInLevel + 0.5) / slotsInLevel) * 560 + 20;
    const y =
      maxDepth === 0
        ? 90
        : 34 + (depth / maxDepth) * 192;

    out.push({
      index: i,
      val: array[i],
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      parentIndex: i === 0 ? null : Math.floor((i - 1) / 2),
    });
  }
  return out;
}

export function buildHeapOperationTrace(
  operation: HeapOperationId,
  mode: HeapMode,
  rawArray: number[],
  options?: { value?: number }
): HeapTraceStep[] {
  const steps: HeapTraceStep[] = [];
  let stepNum = 1;
  const cmpSymbol = mode === "min" ? "<" : ">";
  const extremeWord: Record<"uz" | "ru" | "en", string> =
    mode === "min"
      ? { uz: "eng kichik", ru: "наименьший", en: "minimum" }
      : { uz: "eng katta", ru: "наибольший", en: "maximum" };

  if (operation === "peek") {
    const arr = isValidHeapArray(rawArray, mode)
      ? [...rawArray]
      : buildValidHeapArray(rawArray, mode);

    if (arr.length === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 3,
        mode,
        array: [],
        activeIndex: null,
        parentIndex: null,
        childIndices: [],
        swapIndices: null,
        matchedIndex: null,
        extractedValue: null,
        comparisonText: "heap is empty -> None",
        explanation: {
          uz: "Heap bo'sh (`len(heap) == 0`), shuning uchun `heap_peek` darhol `None` qaytaradi.",
          ru: "Куча пуста (`len(heap) == 0`), поэтому `heap_peek` сразу возвращает `None`.",
          en: "Heap is empty (`len(heap) == 0`), so `heap_peek` returns `None` immediately.",
        },
      });
      return steps;
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      array: [...arr],
      activeIndex: 0,
      parentIndex: null,
      childIndices: [1, 2].filter((idx) => idx < arr.length),
      swapIndices: null,
      matchedIndex: null,
      extractedValue: null,
      comparisonText: `len(heap) = ${arr.length}`,
      explanation: {
        uz: "Heap bo'sh emas — ildiz element `heap[0]` ni o'qishga tayyormiz.",
        ru: "Куча не пуста — читаем корневой элемент `heap[0]`.",
        en: "Heap is non-empty; prepare to inspect root slot `heap[0]`.",
      },
    });

    steps.push({
      stepNumber: stepNum++,
      activeLine: 4,
      mode,
      array: [...arr],
      activeIndex: 0,
      parentIndex: null,
      childIndices: [],
      swapIndices: null,
      matchedIndex: 0,
      extractedValue: arr[0],
      comparisonText: `heap[0] = ${arr[0]} (${extremeWord.en})`,
      explanation: {
        uz: `O(1) Peek: ${mode === "min" ? "Min" : "Max"}-Heap da ${extremeWord.uz} qiymat doim \`heap[0] = ${arr[0]}\` da turadi.`,
        ru: `Peek за O(1): в ${mode === "min" ? "Min" : "Max"}-Heap ${extremeWord.ru} элемент всегда находится в \`heap[0] = ${arr[0]}\`.`,
        en: `O(1) Peek: the ${extremeWord.en} key always sits directly at \`heap[0] = ${arr[0]}\` with zero mutations.`,
      },
    });
    return steps;
  }

  if (operation === "insert") {
    const arr = isValidHeapArray(rawArray, mode)
      ? [...rawArray]
      : buildValidHeapArray(rawArray, mode);
    const val = options?.value ?? (mode === "min" ? 5 : 52);

    arr.push(val);
    let i = arr.length - 1;

    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      mode,
      array: [...arr],
      activeIndex: i,
      parentIndex: i > 0 ? Math.floor((i - 1) / 2) : null,
      childIndices: [],
      swapIndices: null,
      matchedIndex: i === 0 ? 0 : null,
      extractedValue: null,
      comparisonText: `append(${val}) at index [${i}]`,
      explanation: {
        uz: `\`${val}\` massiv oxiriga (\`index ${i}\`) qo'shildi — tugallangan daraxt shakli saqlandi.`,
        ru: `Добавили \`${val}\` в конец массива (\`индекс ${i}\`) с сохранением формы завершённого дерева.`,
        en: `Appended \`${val}\` at tail index \`${i}\` (next complete-tree leaf slot).`,
      },
    });

    if (i === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 3,
        mode,
        array: [...arr],
        activeIndex: 0,
        parentIndex: null,
        childIndices: [],
        swapIndices: null,
        matchedIndex: 0,
        extractedValue: null,
        comparisonText: `${val} is the sole root [0]`,
        explanation: {
          uz: `Yagona tugun ildiz \`0\` da — \`sift-up\` shart emas!`,
          ru: `Единственный элемент уже находится в корне \`0\` — подъём не требуется.`,
          en: `Single node sits at root index \`0\` — heap invariant already satisfied!`,
        },
      });
      return steps;
    }

    while (i > 0) {
      const p = Math.floor((i - 1) / 2);
      const shouldSwap = beats(arr[i], arr[p], mode);

      steps.push({
        stepNumber: stepNum++,
        activeLine: 5,
        mode,
        array: [...arr],
        activeIndex: i,
        parentIndex: p,
        childIndices: [],
        swapIndices: shouldSwap ? [i, p] : null,
        matchedIndex: shouldSwap ? null : i,
        extractedValue: null,
        comparisonText: `${arr[i]} ${shouldSwap ? cmpSymbol : mode === "min" ? ">=" : "<="} parent[${p}]=${arr[p]}`,
        explanation: shouldSwap
          ? {
              uz: `\`arr[${i}] (${arr[i]}) ${cmpSymbol} arr[${p}] (${arr[p]})\` — invariant buzilgan, ota bilan almashtiramiz!`,
              ru: `\`arr[${i}] (${arr[i]}) ${cmpSymbol} arr[${p}] (${arr[p]})\` — меняем местами с родителем!`,
              en: `\`arr[${i}] (${arr[i]}) ${cmpSymbol} parent[${p}] (${arr[p]})\` — swap child upward!`,
            }
          : {
              uz: `\`arr[${i}] (${arr[i]})\` ota \`arr[${p}] (${arr[p]})\` dan ustun emas — invariant tiklandi, to'xtaymiz.`,
              ru: `\`arr[${i}] (${arr[i]})\` не нарушает порядок с родителем \`arr[${p}] (${arr[p]})\` — просеивание завершено.`,
              en: `\`arr[${i}] (${arr[i]})\` already satisfies invariant against parent \`arr[${p}] (${arr[p]})\` — stop!`,
            },
      });

      if (!shouldSwap) {
        return steps;
      }

      [arr[i], arr[p]] = [arr[p], arr[i]];
      i = p;

      steps.push({
        stepNumber: stepNum++,
        activeLine: 7,
        mode,
        array: [...arr],
        activeIndex: i,
        parentIndex: i > 0 ? Math.floor((i - 1) / 2) : null,
        childIndices: [],
        swapIndices: null,
        matchedIndex: i === 0 ? 0 : null,
        extractedValue: null,
        comparisonText: `moved to index [${i}]`,
        explanation: {
          uz: `Almashtirildi: \`${arr[i]}\` endi \`[${i}]\` indeksida.${i === 0 ? " Ildizga yetib keldik!" : ""}`,
          ru: `Обмен выполнен: \`${arr[i]}\` теперь на позиции \`[${i}]\`.${i === 0 ? " Достигли корня!" : ""}`,
          en: `Swapped! \`${arr[i]}\` now sits at index \`[${i}]\`.${i === 0 ? " Reached root `0`!" : ""}`,
        },
      });
    }

    return steps;
  }

  if (operation === "extract") {
    const arr = isValidHeapArray(rawArray, mode)
      ? [...rawArray]
      : buildValidHeapArray(rawArray, mode);

    if (arr.length === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 1,
        mode,
        array: [],
        activeIndex: null,
        parentIndex: null,
        childIndices: [],
        swapIndices: null,
        matchedIndex: null,
        extractedValue: null,
        comparisonText: "heap empty -> return None",
        explanation: {
          uz: "Heap bo'sh — ajratib oladigan element yo'q (`return None`).",
          ru: "Куча пуста — извлекать нечего (`return None`).",
          en: "Heap is empty — nothing to extract (`return None`).",
        },
      });
      return steps;
    }

    const rootVal = arr[0];
    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      array: [...arr],
      activeIndex: 0,
      parentIndex: null,
      childIndices: [],
      swapIndices: arr.length > 1 ? [0, arr.length - 1] : null,
      matchedIndex: 0,
      extractedValue: rootVal,
      comparisonText: `extract root = ${rootVal}`,
      explanation: {
        uz: `Eng ustuvor ildiz \`heap[0] = ${rootVal}\` olindi.${arr.length > 1 ? ` Endi oxirgi element \`${arr[arr.length - 1]}\` ni ildizga ko'chiramiz.` : ""}`,
        ru: `Извлекаем корень \`heap[0] = ${rootVal}\`.${arr.length > 1 ? ` Переносим последний лист \`${arr[arr.length - 1]}\` наверх.` : ""}`,
        en: `Popping root \`heap[0] = ${rootVal}\`.${arr.length > 1 ? ` Move tail leaf \`${arr[arr.length - 1]}\` into index \`0\` next.` : ""}`,
      },
    });

    const last = arr.pop()!;
    if (arr.length === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 8,
        mode,
        array: [],
        activeIndex: null,
        parentIndex: null,
        childIndices: [],
        swapIndices: null,
        matchedIndex: null,
        extractedValue: rootVal,
        comparisonText: `popped ${rootVal} -> heap now empty`,
        explanation: {
          uz: `Yagona element \`${rootVal}\` olindi — endi heap bo'sh.`,
          ru: `Единственный элемент \`${rootVal}\` извлечён — куча стала пустой.`,
          en: `Extracted sole node \`${rootVal}\` — heap is now empty.`,
        },
      });
      return steps;
    }

    arr[0] = last;
    steps.push({
      stepNumber: stepNum++,
      activeLine: 5,
      mode,
      array: [...arr],
      activeIndex: 0,
      parentIndex: null,
      childIndices: [1, 2].filter((c) => c < arr.length),
      swapIndices: null,
      matchedIndex: null,
      extractedValue: rootVal,
      comparisonText: `heap[0] = ${last}; start sift-down`,
      explanation: {
        uz: `Oxirgi barg \`${last}\` ildizga o'tdi. Endi \`sift-down\` bilan uning to'g'ri joyini topamiz.`,
        ru: `Последний лист \`${last}\` стал корнем. Запускаем \`sift-down\`, чтобы восстановить порядок.`,
        en: `Placed tail \`${last}\` at \`heap[0]\`; now sift down until the heap invariant holds.`,
      },
    });

    let i = 0;
    const n = arr.length;
    while (2 * i + 1 < n) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      const best =
        right < n && beats(arr[right], arr[left], mode) ? right : left;
      const shouldSwap = beats(arr[best], arr[i], mode);
      const children = right < n ? [left, right] : [left];

      steps.push({
        stepNumber: stepNum++,
        activeLine: 7,
        mode,
        array: [...arr],
        activeIndex: i,
        parentIndex: null,
        childIndices: children,
        swapIndices: shouldSwap ? [i, best] : null,
        matchedIndex: shouldSwap ? null : i,
        extractedValue: rootVal,
        comparisonText: shouldSwap
          ? `best child[${best}]=${arr[best]} ${cmpSymbol} ${arr[i]} -> swap`
          : `${arr[i]} settles at [${i}]`,
        explanation: shouldSwap
          ? {
              uz: `Eng yaxshi farzand \`arr[${best}] (${arr[best]}) ${cmpSymbol} arr[${i}] (${arr[i]})\` — almashtirib pastga tushamiz.`,
              ru: `Лучший потомок \`arr[${best}] (${arr[best]}) ${cmpSymbol} arr[${i}] (${arr[i]})\` — меняем местами и идём вниз.`,
              en: `Best child \`arr[${best}] (${arr[best]}) ${cmpSymbol} arr[${i}] (${arr[i]})\` — swap downward.`,
            }
          : {
              uz: `\`arr[${i}] (${arr[i]})\` barcha farzandlaridan ustun — \`sift-down\` yakunlandi!`,
              ru: `\`arr[${i}] (${arr[i]})\` уже удовлетворяет инварианту с потомками — спуск завершён!`,
              en: `\`arr[${i}] (${arr[i]})\` beats its child(ren) — \`sift-down\` finished!`,
            },
      });

      if (!shouldSwap) break;
      [arr[i], arr[best]] = [arr[best], arr[i]];
      i = best;
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 8,
      mode,
      array: [...arr],
      activeIndex: null,
      parentIndex: null,
      childIndices: [],
      swapIndices: null,
      matchedIndex: 0,
      extractedValue: rootVal,
      comparisonText: `returned ${rootVal}; new root = ${arr[0]}`,
      explanation: {
        uz: `\`extract\` tugadi: \`${rootVal}\` qaytarildi, yangi ildiz \`heap[0] = ${arr[0]}\`.`,
        ru: `\`extract\` завершён: вернули \`${rootVal}\`, новый корень \`heap[0] = ${arr[0]}\`.`,
        en: `\`extract\` complete: returned \`${rootVal}\`; new root is \`heap[0] = ${arr[0]}\`.`,
      },
    });
    return steps;
  }

  // build-heap (Floyd's bottom-up O(n))
  const arr = [...rawArray];
  const n = arr.length;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    mode,
    array: [...arr],
    activeIndex: null,
    parentIndex: null,
    childIndices: [],
    swapIndices: null,
    matchedIndex: null,
    extractedValue: null,
    comparisonText: n === 0 ? "empty array" : `n = ${n}, start from parent ${(Math.floor(n / 2) - 1)}`,
    explanation:
      n <= 1
        ? {
            uz: `\`n = ${n}\` — 0 yoki 1 ta elementli massiv allaqachon to'g'ri heap!`,
            ru: `\`n = ${n}\` — массив из 0 или 1 элемента уже является корректной кучей!`,
            en: `With \`n = ${n}\`, there are no internal parent-child pairs — already a valid heap!`,
          }
        : {
            uz: `Floyd algoritmi: \`${Math.floor(n / 2)}..${n - 1}\` indekslardagi barglarni o'tkazib yuborib, \`i = ${Math.floor(n / 2) - 1}\` dan \`0\` gacha \`sift-down\` qilamiz.`,
            ru: `Алгоритм Флойда: пропускаем листья \`${Math.floor(n / 2)}..${n - 1}\` и запускаем \`sift-down\` от \`i = ${Math.floor(n / 2) - 1}\` до \`0\`.`,
            en: `Floyd's bottom-up heapify skips leaves (\`${Math.floor(n / 2)}..${n - 1}\`) and sifts down parents \`${Math.floor(n / 2) - 1}\` down to \`0\`.`,
          },
  });

  if (n <= 1) return steps;

  for (let start = Math.floor(n / 2) - 1; start >= 0; start--) {
    let i = start;
    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      array: [...arr],
      activeIndex: i,
      parentIndex: null,
      childIndices: [2 * i + 1, 2 * i + 2].filter((c) => c < n),
      swapIndices: null,
      matchedIndex: null,
      extractedValue: null,
      comparisonText: `heapify subtree at i = ${i} (val=${arr[i]})`,
      explanation: {
        uz: `Ichki tugun \`i = ${i}\` (qiymati \`${arr[i]}\`) ostidagi kichik daraxtni tartiblaymiz.`,
        ru: `Восстанавливаем поддерево с корнем \`i = ${i}\` (значение \`${arr[i]}\`).`,
        en: `Heapifying subtree rooted at internal node \`i = ${i}\` (\`${arr[i]}\`).`,
      },
    });

    while (2 * i + 1 < n) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      const best = right < n && beats(arr[right], arr[left], mode) ? right : left;
      const shouldSwap = beats(arr[best], arr[i], mode);
      const children = right < n ? [left, right] : [left];

      if (!shouldSwap) {
        steps.push({
          stepNumber: stepNum++,
          activeLine: 5,
          mode,
          array: [...arr],
          activeIndex: i,
          parentIndex: null,
          childIndices: children,
          swapIndices: null,
          matchedIndex: i,
          extractedValue: null,
          comparisonText: `arr[${i}]=${arr[i]} already beats children`,
          explanation: {
            uz: `\`arr[${i}] (${arr[i]})\` farzandlaridan ustun — o'z o'rnida qoldi.`,
            ru: `\`arr[${i}] (${arr[i]})\` уже меньше/больше своих потомков по правилу — без обмена.`,
            en: `\`arr[${i}] (${arr[i]})\` already satisfies heap order over its children.`,
          },
        });
        break;
      }

      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        mode,
        array: [...arr],
        activeIndex: i,
        parentIndex: null,
        childIndices: children,
        swapIndices: [i, best],
        matchedIndex: null,
        extractedValue: null,
        comparisonText: `swap arr[${i}]=${arr[i]} <-> arr[${best}]=${arr[best]}`,
        explanation: {
          uz: `\`arr[${best}] (${arr[best]}) ${cmpSymbol} arr[${i}] (${arr[i]})\` -> almashtirib pastga tushamiz.`,
          ru: `\`arr[${best}] (${arr[best]}) ${cmpSymbol} arr[${i}] (${arr[i]})\` -> меняем местами.`,
          en: `\`arr[${best}] (${arr[best]}) ${cmpSymbol} arr[${i}] (${arr[i]})\` -> swap downward.`,
        },
      });

      [arr[i], arr[best]] = [arr[best], arr[i]];
      i = best;
    }
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 7,
    mode,
    array: [...arr],
    activeIndex: null,
    parentIndex: null,
    childIndices: [],
    swapIndices: null,
    matchedIndex: 0,
    extractedValue: null,
    comparisonText: `${mode === "min" ? "Min" : "Max"}-Heap ready: root = ${arr[0]}`,
    explanation: {
      uz: `\`build_heap\` \`O(n)\` da yakunlandi! Tayyor ${mode === "min" ? "Min" : "Max"}-Heap ildizi \`arr[0] = ${arr[0]}\`.`,
      ru: `\`build_heap\` завершён за \`O(n)\`! Готовый корень кучи: \`arr[0] = ${arr[0]}\`.`,
      en: `\`build_heap\` complete in \`O(n)\`! Root extremum is \`arr[0] = ${arr[0]}\`.`,
    },
  });

  return steps;
}
