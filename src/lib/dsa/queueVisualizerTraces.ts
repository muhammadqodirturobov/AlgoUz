import type { LocalizedText } from "../practice/types";

export type QueueMode = "simple" | "circular" | "deque";

export type QueuePresetId =
  | "wraparound"
  | "standard"
  | "duplicatesNegs"
  | "single"
  | "empty";

export type QueueOperationId =
  | "enqueue"
  | "dequeue"
  | "peek"
  | "push-front"
  | "pop-back";

export interface QueueInitialState {
  slots: Array<number | null>;
  front: number;
  rear: number; // In circular: next write slot; in linear/deque: rear = length - 1 (or 0 if empty)
  size: number;
  capacity: number;
}

export interface QueueOperationSpec {
  id: QueueOperationId;
  codeLinesByMode: Record<QueueMode, string[]>;
}

export const QUEUE_OPERATIONS: Record<QueueOperationId, QueueOperationSpec> = {
  enqueue: {
    id: "enqueue",
    codeLinesByMode: {
      simple: [
        "q.append(val)             # O(1) push at rear",
        "rear = len(q) - 1",
      ],
      circular: [
        "if size == cap: return False    # Queue Full!",
        "rear = (front + size) % cap     # Wraparound index",
        "slots[rear] = val",
        "size += 1",
      ],
      deque: [
        "dq.append(val)            # O(1) push at rear/back",
        "rear = len(dq) - 1",
      ],
    },
  },
  dequeue: {
    id: "dequeue",
    codeLinesByMode: {
      simple: [
        "if not q: return None     # Queue Empty!",
        "val = q.popleft()         # O(1) pop from front",
        "return val",
      ],
      circular: [
        "if size == 0: return None       # Queue Empty!",
        "val = slots[front]",
        "slots[front] = None             # Clear front slot",
        "front = (front + 1) % cap       # Advance & wraparound",
        "size -= 1",
      ],
      deque: [
        "if not dq: return None    # Deque Empty!",
        "val = dq.popleft()        # O(1) pop from front",
        "return val",
      ],
    },
  },
  peek: {
    id: "peek",
    codeLinesByMode: {
      simple: [
        "if not q: return None",
        "return q[0]               # O(1) inspect front",
      ],
      circular: [
        "if size == 0: return None",
        "return slots[front]       # O(1) inspect front",
      ],
      deque: [
        "if not dq: return None",
        "return dq[0]              # front, or dq[-1] back",
      ],
    },
  },
  "push-front": {
    id: "push-front",
    codeLinesByMode: {
      simple: [
        "q.appendleft(val)         # Supported in deque mode",
      ],
      circular: [
        "front = (front - 1) % cap # Deque extension",
      ],
      deque: [
        "dq.appendleft(val)        # O(1) insert at front",
        "# Front pointer shifts to new index 0",
      ],
    },
  },
  "pop-back": {
    id: "pop-back",
    codeLinesByMode: {
      simple: [
        "val = q.pop()             # Supported in deque mode",
      ],
      circular: [
        "rear = (rear - 1) % cap   # Deque extension",
      ],
      deque: [
        "if not dq: return None    # Deque Empty!",
        "val = dq.pop()            # O(1) remove from rear",
        "return val",
      ],
    },
  },
};

export const CIRCULAR_CAPACITY = 5;

export function buildInitialQueueState(
  preset: QueuePresetId,
  mode: QueueMode
): QueueInitialState {
  if (mode === "circular") {
    const cap = CIRCULAR_CAPACITY;
    if (preset === "wraparound") {
      // Occupied indices 2, 3, 4 -> next write wraps around to index 0!
      return {
        slots: [null, null, 20, 30, 40],
        front: 2,
        rear: 0,
        size: 3,
        capacity: cap,
      };
    }
    if (preset === "duplicatesNegs") {
      return {
        slots: [-5, 12, -5, 0, null],
        front: 0,
        rear: 4,
        size: 4,
        capacity: cap,
      };
    }
    if (preset === "single") {
      return {
        slots: [42, null, null, null, null],
        front: 0,
        rear: 1,
        size: 1,
        capacity: cap,
      };
    }
    if (preset === "empty") {
      return {
        slots: [null, null, null, null, null],
        front: 0,
        rear: 0,
        size: 0,
        capacity: cap,
      };
    }
    // standard: 3 elements starting at index 0
    return {
      slots: [10, 20, 30, null, null],
      front: 0,
      rear: 3,
      size: 3,
      capacity: cap,
    };
  }

  // linear Simple Queue or Deque
  const linearValues: Record<QueuePresetId, number[]> = {
    wraparound: [20, 30, 40],
    standard: [10, 20, 30],
    duplicatesNegs: [-5, 12, -5, 0],
    single: [42],
    empty: [],
  };
  const items = linearValues[preset];
  return {
    slots: [...items],
    front: 0,
    rear: items.length > 0 ? items.length - 1 : 0,
    size: items.length,
    capacity: Math.max(items.length, 1),
  };
}

export interface QueueTraceStep {
  stepNumber: number;
  activeLine: number;
  mode: QueueMode;
  slots: Array<number | null>;
  front: number;
  rear: number;
  size: number;
  capacity: number;
  activeIdx: number | null;
  matchedIdx: number | null;
  statusTag: "normal" | "full" | "empty" | "wrapped" | "ok";
  returnValue: string | null;
  formulaNote: string | null;
  explanation: LocalizedText;
}

export function buildQueueOperationTrace(
  operation: QueueOperationId,
  mode: QueueMode,
  initial: QueueInitialState,
  options?: { value?: number }
): QueueTraceStep[] {
  const effectiveOp: QueueOperationId =
    mode !== "deque" && (operation === "push-front" || operation === "pop-back")
      ? operation === "push-front"
        ? "enqueue"
        : "dequeue"
      : operation;

  const val = options?.value ?? 55;
  const steps: QueueTraceStep[] = [];
  let stepNum = 1;

  // Clone mutable working fields
  const slots = [...initial.slots];
  let front = initial.front;
  let rear = initial.rear;
  let size = initial.size;
  const cap = initial.capacity;

  if (mode === "circular") {
    if (effectiveOp === "enqueue") {
      if (size === cap) {
        steps.push({
          stepNumber: stepNum++,
          activeLine: 1,
          mode,
          slots: [...slots],
          front,
          rear,
          size,
          capacity: cap,
          activeIdx: null,
          matchedIdx: null,
          statusTag: "full",
          returnValue: "False (Full)",
          formulaNote: `size (${size}) == cap (${cap})`,
          explanation: {
            uz: `Navbat to'la (\`size == ${cap}\`)! Yangi \`${val}\` qo'shilmaydi — \`return False\`.`,
            ru: `Очередь переполнена (\`size == ${cap}\`)! Элемент \`${val}\` отклонён — \`return False\`.`,
            en: `Queue is full (\`size == ${cap}\`)! Cannot enqueue \`${val}\` without overwriting active data — \`return False\`.`,
          },
        });
        return steps;
      }

      const writeIdx = (front + size) % cap;
      const wrapped = front + size >= cap;
      steps.push({
        stepNumber: stepNum++,
        activeLine: 2,
        mode,
        slots: [...slots],
        front,
        rear: writeIdx,
        size,
        capacity: cap,
        activeIdx: writeIdx,
        matchedIdx: null,
        statusTag: wrapped ? "wrapped" : "normal",
        returnValue: null,
        formulaNote: `rear = (${front} + ${size}) % ${cap} = ${writeIdx}`,
        explanation: wrapped
          ? {
              uz: `Wraparound! \`(${front} + ${size}) % ${cap} = ${writeIdx}\` — oxirgi katakdan \`[${writeIdx}]\` boshiga aylanib o'tamiz!`,
              ru: `Перенос (Wraparound)! \`(${front} + ${size}) % ${cap} = ${writeIdx}\` — заворачиваемся в свободный слот \`[${writeIdx}]\`!`,
              en: `Wraparound! \`(${front} + ${size}) % ${cap} = ${writeIdx}\` — wraps from array end back into open slot \`[${writeIdx}]\`!`,
            }
          : {
              uz: `Keyingi bo'sh o'rin hisoblandi: \`rear = (${front} + ${size}) % ${cap} = ${writeIdx}\`.`,
              ru: `Вычислили индекс записи: \`rear = (${front} + ${size}) % ${cap} = ${writeIdx}\`.`,
              en: `Computed next write slot: \`rear = (${front} + ${size}) % ${cap} = ${writeIdx}\`.`,
            },
      });

      slots[writeIdx] = val;
      size += 1;
      rear = (front + size) % cap;

      steps.push({
        stepNumber: stepNum++,
        activeLine: 4,
        mode,
        slots: [...slots],
        front,
        rear,
        size,
        capacity: cap,
        activeIdx: null,
        matchedIdx: writeIdx,
        statusTag: size === cap ? "full" : "ok",
        returnValue: "True",
        formulaNote: `slots[${writeIdx}] = ${val}; size = ${size}/${cap}`,
        explanation: {
          uz: `\`${val}\` \`slots[${writeIdx}]\` ga yozildi va \`size = ${size}/${cap}\` bo'ldi.${size === cap ? " Endi navbat to'la!" : ""}`,
          ru: `Записали \`${val}\` в \`slots[${writeIdx}]\`, теперь \`size = ${size}/${cap}\`.${size === cap ? " Очередь теперь полная!" : ""}`,
          en: `Inserted \`${val}\` at \`slots[${writeIdx}]\`; \`size = ${size}/${cap}\`.${size === cap ? " Buffer is now full!" : ""}`,
        },
      });
      return steps;
    }

    if (effectiveOp === "dequeue") {
      if (size === 0) {
        steps.push({
          stepNumber: stepNum++,
          activeLine: 1,
          mode,
          slots: [...slots],
          front,
          rear,
          size,
          capacity: cap,
          activeIdx: null,
          matchedIdx: null,
          statusTag: "empty",
          returnValue: "None (Empty)",
          formulaNote: "size == 0",
          explanation: {
            uz: "Aylana navbat bo'sh (`size == 0`) — chiqaradigan element yo'q (`return None`).",
            ru: "Кольцевая очередь пуста (`size == 0`) — возвращаем `None`.",
            en: "Circular queue is empty (`size == 0`) — nothing to dequeue (`return None`).",
          },
        });
        return steps;
      }

      const oldFront = front;
      const removed = slots[oldFront];
      steps.push({
        stepNumber: stepNum++,
        activeLine: 2,
        mode,
        slots: [...slots],
        front: oldFront,
        rear,
        size,
        capacity: cap,
        activeIdx: oldFront,
        matchedIdx: null,
        statusTag: "normal",
        returnValue: String(removed),
        formulaNote: `val = slots[${oldFront}] = ${removed}`,
        explanation: {
          uz: `Oldingi uch \`slots[${oldFront}]\` dan \`${removed}\` qiymati olindi.`,
          ru: `Читаем значение \`${removed}\` из текущей головы \`slots[${oldFront}]\`.`,
          en: `Read \`${removed}\` from current \`front\` slot \`[${oldFront}]\`.`,
        },
      });

      slots[oldFront] = null;
      const wrappedFront = oldFront + 1 >= cap;
      front = (oldFront + 1) % cap;
      size -= 1;

      steps.push({
        stepNumber: stepNum++,
        activeLine: 5,
        mode,
        slots: [...slots],
        front,
        rear,
        size,
        capacity: cap,
        activeIdx: null,
        matchedIdx: size > 0 ? front : null,
        statusTag: wrappedFront ? "wrapped" : size === 0 ? "empty" : "ok",
        returnValue: String(removed),
        formulaNote: `front = (${oldFront} + 1) % ${cap} = ${front}; size = ${size}/${cap}`,
        explanation: {
          uz: `\`slots[${oldFront}]\` tozalandi, \`front\` endi \`${front}\` ga o'tdi (\`size = ${size}/${cap}\`).`,
          ru: `Слот \`[${oldFront}]\` очищен, \`front\` сдвинулся по кольцу на \`${front}\` (\`size = ${size}/${cap}\`).`,
          en: `Cleared slot \`[${oldFront}]\`; \`front\` advanced to \`${front}\` (\`size = ${size}/${cap}\`).`,
        },
      });
      return steps;
    }

    // peek in circular
    if (size === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 1,
        mode,
        slots: [...slots],
        front,
        rear,
        size,
        capacity: cap,
        activeIdx: null,
        matchedIdx: null,
        statusTag: "empty",
        returnValue: "None",
        formulaNote: "size == 0",
        explanation: {
          uz: "Navbat bo'sh (`size == 0`) -> `peek` `None` qaytaradi.",
          ru: "Очередь пуста (`size == 0`) -> `peek` возвращает `None`.",
          en: "Circular queue is empty (`size == 0`) -> `peek` returns `None`.",
        },
      });
      return steps;
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      slots: [...slots],
      front,
      rear,
      size,
      capacity: cap,
      activeIdx: front,
      matchedIdx: front,
      statusTag: "ok",
      returnValue: String(slots[front]),
      formulaNote: `slots[${front}] = ${slots[front]}`,
      explanation: {
        uz: `O(1) Peek: \`front\` indeks \`${front}\` dagi qiymat \`${slots[front]}\`.`,
        ru: `Peek за O(1): элемент в голове \`slots[${front}] = ${slots[front]}\`.`,
        en: `O(1) Peek: reading \`slots[${front}] = ${slots[front]}\` without mutating \`size\`.`,
      },
    });
    return steps;
  }

  // Linear Simple Queue or Deque
  const arr = slots.filter((v): v is number => v !== null);

  if (effectiveOp === "enqueue") {
    arr.push(val);
    const newRear = arr.length - 1;
    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      mode,
      slots: [...arr],
      front: 0,
      rear: newRear,
      size: arr.length,
      capacity: arr.length,
      activeIdx: newRear,
      matchedIdx: newRear,
      statusTag: "ok",
      returnValue: null,
      formulaNote: `append(${val}) at index [${newRear}]`,
      explanation: {
        uz: `\`${val}\` orqa uchga (\`[${newRear}]\`) O(1) da qo'shildi. Endi \`size = ${arr.length}\`.`,
        ru: `Добавили \`${val}\` в конец (\`[${newRear}]\`) за O(1). Теперь длина \`${arr.length}\`.`,
        en: `Appended \`${val}\` at rear index \`[${newRear}]\` in O(1); length is now \`${arr.length}\`.`,
      },
    });
    return steps;
  }

  if (effectiveOp === "push-front") {
    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      mode,
      slots: [...arr],
      front: 0,
      rear: Math.max(0, arr.length - 1),
      size: arr.length,
      capacity: Math.max(1, arr.length),
      activeIdx: 0,
      matchedIdx: null,
      statusTag: "normal",
      returnValue: null,
      formulaNote: `appendleft(${val})`,
      explanation: {
        uz: `Deque ning chap (\`front\`) uchiga \`${val}\` ni O(1) da qo'shamiz.`,
        ru: `Вставляем \`${val}\` в левый край (\`front\`) дека за O(1).`,
        en: `Preparing to insert \`${val}\` at the front of the deque in O(1).`,
      },
    });
    arr.unshift(val);
    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      slots: [...arr],
      front: 0,
      rear: arr.length - 1,
      size: arr.length,
      capacity: arr.length,
      activeIdx: null,
      matchedIdx: 0,
      statusTag: "ok",
      returnValue: null,
      formulaNote: `dq[0] = ${val}; len = ${arr.length}`,
      explanation: {
        uz: `\`${val}\` endi eng oldingi \`[0]\` o'rinda! Orqa elementlar tartibi o'zgarmadi.`,
        ru: `Теперь \`${val}\` стоит первым на позиции \`[0]\`!`,
        en: `\`${val}\` now leads at \`front [0]\`! All existing elements keep relative order.`,
      },
    });
    return steps;
  }

  if (effectiveOp === "dequeue") {
    if (arr.length === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 1,
        mode,
        slots: [],
        front: 0,
        rear: 0,
        size: 0,
        capacity: 1,
        activeIdx: null,
        matchedIdx: null,
        statusTag: "empty",
        returnValue: "None",
        formulaNote: "len == 0",
        explanation: {
          uz: "Navbat bo'sh — oldindan oladigan element yo'q (`return None`).",
          ru: "Очередь пуста — `popleft()` невозможен (`return None`).",
          en: "Queue is empty — nothing to dequeue (`return None`).",
        },
      });
      return steps;
    }

    const removed = arr[0];
    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      slots: [...arr],
      front: 0,
      rear: arr.length - 1,
      size: arr.length,
      capacity: arr.length,
      activeIdx: 0,
      matchedIdx: 0,
      statusTag: "normal",
      returnValue: String(removed),
      formulaNote: `popleft() -> ${removed}`,
      explanation: {
        uz: `Oldingi uch \`[0]\` dan \`${removed}\` elementini \`popleft()\` bilan olamiz.`,
        ru: `Извлекаем передний элемент \`${removed}\` через \`popleft()\`.`,
        en: `Dequeuing front item \`${removed}\` via O(1) \`popleft()\`.`,
      },
    });

    arr.shift();
    steps.push({
      stepNumber: stepNum++,
      activeLine: 3,
      mode,
      slots: [...arr],
      front: 0,
      rear: Math.max(0, arr.length - 1),
      size: arr.length,
      capacity: Math.max(1, arr.length),
      activeIdx: null,
      matchedIdx: arr.length > 0 ? 0 : null,
      statusTag: arr.length === 0 ? "empty" : "ok",
      returnValue: String(removed),
      formulaNote: `returned ${removed}; len = ${arr.length}`,
      explanation: {
        uz: `\`${removed}\` qaytarildi.${arr.length === 0 ? " Endi navbat bo'sh!" : ` Yangi \`front\` = \`${arr[0]}\`.`}`,
        ru: `Вернули \`${removed}\`.${arr.length === 0 ? " Теперь очередь пуста!" : ` Новый \`front\` = \`${arr[0]}\`.`}`,
        en: `Returned \`${removed}\`.${arr.length === 0 ? " Queue is now empty!" : ` New \`front\` = \`${arr[0]}\`.`}`,
      },
    });
    return steps;
  }

  if (effectiveOp === "pop-back") {
    if (arr.length === 0) {
      steps.push({
        stepNumber: stepNum++,
        activeLine: 1,
        mode,
        slots: [],
        front: 0,
        rear: 0,
        size: 0,
        capacity: 1,
        activeIdx: null,
        matchedIdx: null,
        statusTag: "empty",
        returnValue: "None",
        formulaNote: "len == 0",
        explanation: {
          uz: "Deque bo'sh — orqadan oladigan element yo'q (`return None`).",
          ru: "Дек пуст — `pop()` возвращает `None`.",
          en: "Deque is empty — cannot pop from rear (`return None`).",
        },
      });
      return steps;
    }

    const removed = arr[arr.length - 1];
    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      mode,
      slots: [...arr],
      front: 0,
      rear: arr.length - 1,
      size: arr.length,
      capacity: arr.length,
      activeIdx: arr.length - 1,
      matchedIdx: arr.length - 1,
      statusTag: "normal",
      returnValue: String(removed),
      formulaNote: `pop() -> ${removed}`,
      explanation: {
        uz: `Deque ning orqa uchidan (\`[${arr.length - 1}]\`) \`${removed}\` ni \`pop()\` qilamiz.`,
        ru: `Удаляем последний элемент \`${removed}\` с хвоста (\`[${arr.length - 1}]\`) через \`pop()\`.`,
        en: `Popping rear element \`${removed}\` from back index \`[${arr.length - 1}]\` in O(1).`,
      },
    });

    arr.pop();
    steps.push({
      stepNumber: stepNum++,
      activeLine: 3,
      mode,
      slots: [...arr],
      front: 0,
      rear: Math.max(0, arr.length - 1),
      size: arr.length,
      capacity: Math.max(1, arr.length),
      activeIdx: null,
      matchedIdx: arr.length > 0 ? arr.length - 1 : null,
      statusTag: arr.length === 0 ? "empty" : "ok",
      returnValue: String(removed),
      formulaNote: `returned ${removed}; len = ${arr.length}`,
      explanation: {
        uz: `\`${removed}\` orqadan olindi.${arr.length === 0 ? " Endi deque bo'sh!" : ` Yangi orqa uch = \`${arr[arr.length - 1]}\`.`}`,
        ru: `Вернули \`${removed}\` с конца.${arr.length === 0 ? " Теперь дек пуст!" : ` Новый хвост = \`${arr[arr.length - 1]}\`.`}`,
        en: `Returned \`${removed}\` from rear.${arr.length === 0 ? " Deque is now empty!" : ` New rear = \`${arr[arr.length - 1]}\`.`}`,
      },
    });
    return steps;
  }

  // peek (simple / deque)
  if (arr.length === 0) {
    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      mode,
      slots: [],
      front: 0,
      rear: 0,
      size: 0,
      capacity: 1,
      activeIdx: null,
      matchedIdx: null,
      statusTag: "empty",
      returnValue: "None",
      formulaNote: "len == 0",
      explanation: {
        uz: "Navbat bo'sh (`len == 0`) — `peek` `None` qaytaradi.",
        ru: "Очередь пуста (`len == 0`) — `peek` возвращает `None`.",
        en: "Queue is empty (`len == 0`) — `peek` returns `None`.",
      },
    });
    return steps;
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    mode,
    slots: [...arr],
    front: 0,
    rear: arr.length - 1,
    size: arr.length,
    capacity: arr.length,
    activeIdx: 0,
    matchedIdx: 0,
    statusTag: "ok",
    returnValue: String(arr[0]),
    formulaNote: `q[0] = ${arr[0]}`,
    explanation: {
      uz: `O(1) Peek: navbat boshidagi birinchi element \`${arr[0]}\`.`,
      ru: `Peek за O(1): первый элемент в голове \`${arr[0]}\`.`,
      en: `O(1) Peek: front element is \`${arr[0]}\` (queue unchanged).`,
    },
  });
  return steps;
}
