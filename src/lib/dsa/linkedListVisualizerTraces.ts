import type { LocalizedText } from "../practice/types";

export type LinkedListOpKind =
  | "traverse"
  | "search"
  | "insert-head"
  | "insert-tail"
  | "insert-after"
  | "delete";

export interface VisualListNode {
  id: string;
  val: number;
  /** ID of next node in chain, or null for None */
  nextId: string | null;
  status?: "default" | "visited" | "new" | "removed" | "matched";
}

export interface LinkedListTraceStep {
  stepNumber: number;
  activeLine: number;
  nodes: VisualListNode[];
  headId: string | null;
  currId: string | null;
  prevId: string | null;
  newNodeId: string | null;
  /** Floating newly allocated node before it is linked into the chain */
  pendingNode: { id: string; val: number; nextId: string | null } | null;
  matchedId: string | null;
  removedId: string | null;
  /** Highlight a newly created or rewired link (fromId -> toId or null for None) */
  highlightedLink?: {
    fromId: string;
    toId: string | null;
    tone: "emerald" | "violet" | "coral";
  };
  variables: Record<string, string>;
  explanation: LocalizedText;
}

export interface LinkedListOperationConfig {
  id: LinkedListOpKind;
  codeLines: string[];
  defaultTarget?: number;
  defaultNewValue?: number;
}

export const LINKED_LIST_OPERATIONS: Record<
  LinkedListOpKind,
  LinkedListOperationConfig
> = {
  traverse: {
    id: "traverse",
    codeLines: [
      "curr = head",
      "visited = []",
      "while curr is not None:",
      "    visited.append(curr.val)",
      "    curr = curr.next",
      "return visited",
    ],
  },
  search: {
    id: "search",
    defaultTarget: 30,
    codeLines: [
      "curr = head",
      "while curr is not None:",
      "    if curr.val == target:",
      "        return curr",
      "    curr = curr.next",
      "return None",
    ],
  },
  "insert-head": {
    id: "insert-head",
    defaultNewValue: 5,
    codeLines: [
      "new_node = ListNode(val)",
      "new_node.next = head",
      "head = new_node",
      "return head",
    ],
  },
  "insert-tail": {
    id: "insert-tail",
    defaultNewValue: 50,
    codeLines: [
      "new_node = ListNode(val)",
      "curr = head",
      "while curr.next is not None:",
      "    curr = curr.next",
      "curr.next = new_node",
      "return head",
    ],
  },
  "insert-after": {
    id: "insert-after",
    defaultTarget: 20,
    defaultNewValue: 25,
    codeLines: [
      "prev_node = find(head, target)",
      "new_node = ListNode(val)",
      "new_node.next = prev_node.next",
      "prev_node.next = new_node",
      "return head",
    ],
  },
  delete: {
    id: "delete",
    defaultTarget: 20,
    codeLines: [
      "if head.val == target:",
      "    return head.next",
      "prev, curr = head, head.next",
      "while curr is not None:",
      "    if curr.val == target:",
      "        prev.next = curr.next",
      "        return head",
      "    prev, curr = curr, curr.next",
    ],
  },
};

function makeInitialChain(values: number[]): {
  nodes: VisualListNode[];
  headId: string | null;
} {
  const nodes: VisualListNode[] = values.map((val, idx) => ({
    id: `n-${idx}`,
    val,
    nextId: idx + 1 < values.length ? `n-${idx + 1}` : null,
    status: "default",
  }));
  return { nodes, headId: nodes[0]?.id ?? null };
}

function cloneNodes(nodes: VisualListNode[]): VisualListNode[] {
  return nodes.map((n) => ({ ...n }));
}

function nodeValLabel(
  nodes: VisualListNode[],
  id: string | null,
  pending?: { id: string; val: number } | null
): string {
  if (id === null) return "None";
  if (pending && pending.id === id) return `Node(${pending.val})`;
  const found = nodes.find((n) => n.id === id);
  return found ? `Node(${found.val})` : "None";
}

export function buildLinkedListOperationTrace(
  op: LinkedListOpKind,
  initialValues: number[],
  options?: { target?: number; newValue?: number }
): LinkedListTraceStep[] {
  const baseValues = initialValues.length > 0 ? initialValues : [10, 20, 30, 40];
  const target = options?.target ?? LINKED_LIST_OPERATIONS[op].defaultTarget ?? 20;
  const newValue =
    options?.newValue ?? LINKED_LIST_OPERATIONS[op].defaultNewValue ?? 99;

  if (op === "traverse") {
    return buildTraverseTrace(baseValues);
  }
  if (op === "search") {
    return buildSearchTrace(baseValues, target);
  }
  if (op === "insert-head") {
    return buildInsertHeadTrace(baseValues, newValue);
  }
  if (op === "insert-tail") {
    return buildInsertTailTrace(baseValues, newValue);
  }
  if (op === "insert-after") {
    return buildInsertAfterTrace(baseValues, target, newValue);
  }
  return buildDeleteTrace(baseValues, target);
}

function buildTraverseTrace(values: number[]): LinkedListTraceStep[] {
  const { nodes: initNodes, headId } = makeInitialChain(values);
  const steps: LinkedListTraceStep[] = [];
  let stepNum = 1;
  const visited: number[] = [];

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    nodes: cloneNodes(initNodes),
    headId,
    currId: headId,
    prevId: null,
    newNodeId: null,
    pendingNode: null,
    matchedId: null,
    removedId: null,
    variables: {
      head: nodeValLabel(initNodes, headId),
      curr: nodeValLabel(initNodes, headId),
      visited: "[]",
    },
    explanation: {
      uz: `Boshlash: \`curr = head\` (${nodeValLabel(initNodes, headId)}). \`head\` o'zgaruvchisi joyida qoladi.`,
      ru: `Старт: \`curr = head\` (${nodeValLabel(initNodes, headId)}). Указатель \`head\` остаётся на месте.`,
      en: `Initialize \`curr = head\` (${nodeValLabel(initNodes, headId)}) so \`head\` stays anchored at the start.`,
    },
  });

  let currId = headId;
  const working = cloneNodes(initNodes);

  while (currId !== null) {
    const currNode = working.find((n) => n.id === currId)!;
    currNode.status = "visited";
    visited.push(currNode.val);

    steps.push({
      stepNumber: stepNum++,
      activeLine: 4,
      nodes: cloneNodes(working),
      headId,
      currId,
      prevId: null,
      newNodeId: null,
      pendingNode: null,
      matchedId: null,
      removedId: null,
      variables: {
        head: nodeValLabel(working, headId),
        curr: `Node(${currNode.val})`,
        "curr.next": nodeValLabel(working, currNode.nextId),
        visited: JSON.stringify(visited),
      },
      explanation: {
        uz: `Tugun \`${currNode.val}\` o'qildi va \`visited\` ro'yxatiga qo'shildi.`,
        ru: `Считано значение узла \`${currNode.val}\` и добавлено в \`visited\`.`,
        en: `Read \`curr.val = ${currNode.val}\` and append it to \`visited\`.`,
      },
    });

    const nextId = currNode.nextId;
    currId = nextId;

    steps.push({
      stepNumber: stepNum++,
      activeLine: currId ? 5 : 6,
      nodes: cloneNodes(working),
      headId,
      currId,
      prevId: null,
      newNodeId: null,
      pendingNode: null,
      matchedId: null,
      removedId: null,
      highlightedLink:
        currId !== null
          ? { fromId: currNode.id, toId: currId, tone: "emerald" }
          : undefined,
      variables: {
        head: nodeValLabel(working, headId),
        curr: nodeValLabel(working, currId),
        visited: JSON.stringify(visited),
      },
      explanation: currId
        ? {
            uz: `\`curr = curr.next\` — endi \`curr\` keyingi tugunga (${nodeValLabel(working, currId)}) o'tdi.`,
            ru: `\`curr = curr.next\` — указатель \`curr\` перешёл к ${nodeValLabel(working, currId)}.`,
            en: `Advance \`curr = curr.next\` to move to ${nodeValLabel(working, currId)}.`,
          }
        : {
            uz: "`curr` endi `None` ga yetdi. Yurish tugadi!",
            ru: "`curr` достиг `None`. Обход списка завершён!",
            en: "`curr` reached `None`. Traversal complete!",
          },
    });
  }

  return steps;
}

function buildSearchTrace(values: number[], target: number): LinkedListTraceStep[] {
  const { nodes: initNodes, headId } = makeInitialChain(values);
  const steps: LinkedListTraceStep[] = [];
  let stepNum = 1;
  const working = cloneNodes(initNodes);
  let currId = headId;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    nodes: cloneNodes(working),
    headId,
    currId,
    prevId: null,
    newNodeId: null,
    pendingNode: null,
    matchedId: null,
    removedId: null,
    variables: {
      head: nodeValLabel(working, headId),
      curr: nodeValLabel(working, currId),
      target: String(target),
    },
    explanation: {
      uz: `\`target = ${target}\` ni topish uchun \`curr = head\` dan boshlaymiz.`,
      ru: `Чтобы найти \`target = ${target}\`, начинаем с \`curr = head\`.`,
      en: `Start at \`curr = head\` to search for \`target = ${target}\`.`,
    },
  });

  while (currId !== null) {
    const currNode = working.find((n) => n.id === currId)!;

    if (currNode.val === target) {
      currNode.status = "matched";
      steps.push({
        stepNumber: stepNum++,
        activeLine: 4,
        nodes: cloneNodes(working),
        headId,
        currId,
        prevId: null,
        newNodeId: null,
        pendingNode: null,
        matchedId: currId,
        removedId: null,
        variables: {
          curr: `Node(${currNode.val})`,
          target: String(target),
          match: "True",
        },
        explanation: {
          uz: `Topildi! \`curr.val == ${target}\`. Qidiruv \`Node(${currNode.val})\` ni qaytaradi.`,
          ru: `Найдено! \`curr.val == ${target}\`. Возвращаем \`Node(${currNode.val})\`.`,
          en: `Match found! \`curr.val == ${target}\`. Return \`Node(${currNode.val})\`.`,
        },
      });
      return steps;
    }

    currNode.status = "visited";
    steps.push({
      stepNumber: stepNum++,
      activeLine: 3,
      nodes: cloneNodes(working),
      headId,
      currId,
      prevId: null,
      newNodeId: null,
      pendingNode: null,
      matchedId: null,
      removedId: null,
      variables: {
        curr: `Node(${currNode.val})`,
        target: String(target),
        match: "False",
      },
      explanation: {
        uz: `\`${currNode.val} != ${target}\`, shuning uchun \`curr.next\` ga o'tamiz.`,
        ru: `\`${currNode.val} != ${target}\`, поэтому идём дальше по \`curr.next\`.`,
        en: `\`${currNode.val} != ${target}\`, so keep walking via \`curr.next\`.`,
      },
    });

    currId = currNode.nextId;
    steps.push({
      stepNumber: stepNum++,
      activeLine: currId ? 5 : 6,
      nodes: cloneNodes(working),
      headId,
      currId,
      prevId: null,
      newNodeId: null,
      pendingNode: null,
      matchedId: null,
      removedId: null,
      variables: {
        curr: nodeValLabel(working, currId),
        target: String(target),
      },
      explanation: currId
        ? {
            uz: `\`curr\` endi ${nodeValLabel(working, currId)} ga ko'rsatmoqda.`,
            ru: `\`curr\` теперь указывает на ${nodeValLabel(working, currId)}.`,
            en: `\`curr\` moves to ${nodeValLabel(working, currId)}.`,
          }
        : {
            uz: `\`curr\` \`None\` ga yetdi — \`${target}\` ro'yxatda topilmadi.`,
            ru: `\`curr\` достиг \`None\` — значение \`${target}\` не найдено.`,
            en: `\`curr\` reached \`None\` — \`${target}\` is not in the list.`,
          },
    });
  }

  return steps;
}

function buildInsertHeadTrace(
  values: number[],
  newValue: number
): LinkedListTraceStep[] {
  const { nodes: initNodes, headId } = makeInitialChain(values);
  const steps: LinkedListTraceStep[] = [];
  let stepNum = 1;
  const newId = "n-new";

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    nodes: cloneNodes(initNodes),
    headId,
    currId: null,
    prevId: null,
    newNodeId: newId,
    pendingNode: { id: newId, val: newValue, nextId: null },
    matchedId: null,
    removedId: null,
    variables: {
      head: nodeValLabel(initNodes, headId),
      new_node: `Node(${newValue})`,
      "new_node.next": "None",
    },
    explanation: {
      uz: `Xotirada yangi \`new_node = ListNode(${newValue})\` tuguni ajratildi (hali zanjirga ulanmagan).`,
      ru: `Создан новый узел \`new_node = ListNode(${newValue})\` (пока не привязан к списку).`,
      en: `Allocated \`new_node = ListNode(${newValue})\` with \`new_node.next = None\`.`,
    },
  });

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    nodes: cloneNodes(initNodes),
    headId,
    currId: null,
    prevId: null,
    newNodeId: newId,
    pendingNode: { id: newId, val: newValue, nextId: headId },
    matchedId: null,
    removedId: null,
    highlightedLink: { fromId: newId, toId: headId, tone: "violet" },
    variables: {
      head: nodeValLabel(initNodes, headId),
      new_node: `Node(${newValue})`,
      "new_node.next": nodeValLabel(initNodes, headId),
    },
    explanation: {
      uz: `Avval \`new_node.next = head\` qilib eski bosh tugunga (${nodeValLabel(initNodes, headId)}) ulaymiz — zanjir uzilmaydi!`,
      ru: `Сначала связываем \`new_node.next = head\` (${nodeValLabel(initNodes, headId)}), чтобы не потерять список.`,
      en: `First set \`new_node.next = head\` (${nodeValLabel(initNodes, headId)}) so the existing list stays connected.`,
    },
  });

  const finalNodes: VisualListNode[] = [
    { id: newId, val: newValue, nextId: headId, status: "new" },
    ...cloneNodes(initNodes),
  ];

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    nodes: finalNodes,
    headId: newId,
    currId: null,
    prevId: null,
    newNodeId: newId,
    pendingNode: null,
    matchedId: newId,
    removedId: null,
    highlightedLink: { fromId: newId, toId: headId, tone: "emerald" },
    variables: {
      head: `Node(${newValue})`,
      "head.next": nodeValLabel(initNodes, headId),
    },
    explanation: {
      uz: `Endi \`head = new_node\`! Yangi tugun (${newValue}) O(1) vaqtda ro'yxat boshiga qo'shildi.`,
      ru: `Теперь \`head = new_node\`! Узел (${newValue}) добавлен в начало списка за O(1).`,
      en: `Now update \`head = new_node\`. \`Node(${newValue})\` is the new head in O(1) time!`,
    },
  });

  return steps;
}

function buildInsertTailTrace(
  values: number[],
  newValue: number
): LinkedListTraceStep[] {
  const { nodes: initNodes, headId } = makeInitialChain(values);
  const steps: LinkedListTraceStep[] = [];
  let stepNum = 1;
  const newId = "n-new";
  const working = cloneNodes(initNodes);

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    nodes: cloneNodes(working),
    headId,
    currId: null,
    prevId: null,
    newNodeId: newId,
    pendingNode: { id: newId, val: newValue, nextId: null },
    matchedId: null,
    removedId: null,
    variables: {
      head: nodeValLabel(working, headId),
      new_node: `Node(${newValue})`,
    },
    explanation: {
      uz: `Oxiriga ulash uchun \`new_node = ListNode(${newValue})\` yaratildi.`,
      ru: `Создан \`new_node = ListNode(${newValue})\` для вставки в конец списка.`,
      en: `Created \`new_node = ListNode(${newValue})\` with \`next = None\`.`,
    },
  });

  let currId = headId;
  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    nodes: cloneNodes(working),
    headId,
    currId,
    prevId: null,
    newNodeId: newId,
    pendingNode: { id: newId, val: newValue, nextId: null },
    matchedId: null,
    removedId: null,
    variables: {
      head: nodeValLabel(working, headId),
      curr: nodeValLabel(working, currId),
      new_node: `Node(${newValue})`,
    },
    explanation: {
      uz: `\`curr = head\` bilan oxirgi tugunni izlashni boshlaymiz.`,
      ru: `Начинаем с \`curr = head\`, чтобы дойти до последнего узла.`,
      en: `Start \`curr = head\` to walk to the tail node.`,
    },
  });

  while (currId !== null) {
    const currNode = working.find((n) => n.id === currId)!;
    if (currNode.nextId === null) {
      break;
    }
    currNode.status = "visited";
    const nextId = currNode.nextId;
    currId = nextId;
    steps.push({
      stepNumber: stepNum++,
      activeLine: 4,
      nodes: cloneNodes(working),
      headId,
      currId,
      prevId: null,
      newNodeId: newId,
      pendingNode: { id: newId, val: newValue, nextId: null },
      matchedId: null,
      removedId: null,
      variables: {
        curr: nodeValLabel(working, currId),
        "curr.next": nodeValLabel(
          working,
          working.find((n) => n.id === currId)?.nextId ?? null
        ),
      },
      explanation: {
        uz: `\`curr.next\` hali \`None\` emas — \`curr\` keyingi tugunga (${nodeValLabel(working, currId)}) siljidi.`,
        ru: `\`curr.next\` ещё не \`None\` — переходим к ${nodeValLabel(working, currId)}.`,
        en: `\`curr.next\` is not \`None\` yet, so advance \`curr\` to ${nodeValLabel(working, currId)}.`,
      },
    });
  }

  const tailNode = working.find((n) => n.id === currId)!;
  tailNode.nextId = newId;
  const finalNodes: VisualListNode[] = [
    ...cloneNodes(working),
    { id: newId, val: newValue, nextId: null, status: "new" },
  ];

  steps.push({
    stepNumber: stepNum++,
    activeLine: 5,
    nodes: finalNodes,
    headId,
    currId,
    prevId: null,
    newNodeId: newId,
    pendingNode: null,
    matchedId: newId,
    removedId: null,
    highlightedLink: { fromId: tailNode.id, toId: newId, tone: "emerald" },
    variables: {
      curr: `Node(${tailNode.val})`,
      "curr.next": `Node(${newValue})`,
      "new_node.next": "None",
    },
    explanation: {
      uz: `Oxirgi tugun topildi (\`curr.next is None\`). \`curr.next = new_node\` bilan \`${newValue}\` oxiriga ulandi!`,
      ru: `Последний узел найден (\`curr.next is None\`). Устанавливаем \`curr.next = new_node\` (${newValue})!`,
      en: `Found the tail (\`curr.next is None\`). Set \`curr.next = new_node\` to link \`Node(${newValue})\`!`,
    },
  });

  return steps;
}

function buildInsertAfterTrace(
  values: number[],
  target: number,
  newValue: number
): LinkedListTraceStep[] {
  const { nodes: initNodes, headId } = makeInitialChain(values);
  const steps: LinkedListTraceStep[] = [];
  let stepNum = 1;
  const newId = "n-new";
  const working = cloneNodes(initNodes);

  const targetNode = working.find((n) => n.val === target) ?? working[0];
  const oldNextId = targetNode.nextId;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    nodes: cloneNodes(working),
    headId,
    currId: targetNode.id,
    prevId: null,
    newNodeId: null,
    pendingNode: null,
    matchedId: null,
    removedId: null,
    variables: {
      head: nodeValLabel(working, headId),
      prev_node: `Node(${targetNode.val})`,
      "prev_node.next": nodeValLabel(working, oldNextId),
    },
    explanation: {
      uz: `\`prev_node\` sifatida \`Node(${targetNode.val})\` tanlandi. Undan keyingi tugun: ${nodeValLabel(working, oldNextId)}.`,
      ru: `Выбран \`prev_node = Node(${targetNode.val})\`. За ним следует ${nodeValLabel(working, oldNextId)}.`,
      en: `Located \`prev_node = Node(${targetNode.val})\`. Its current next node is ${nodeValLabel(working, oldNextId)}.`,
    },
  });

  steps.push({
    stepNumber: stepNum++,
    activeLine: 2,
    nodes: cloneNodes(working),
    headId,
    currId: targetNode.id,
    prevId: null,
    newNodeId: newId,
    pendingNode: { id: newId, val: newValue, nextId: null },
    matchedId: null,
    removedId: null,
    variables: {
      prev_node: `Node(${targetNode.val})`,
      new_node: `Node(${newValue})`,
      "new_node.next": "None",
    },
    explanation: {
      uz: `Yangi \`new_node = ListNode(${newValue})\` yaratildi.`,
      ru: `Создан новый узел \`new_node = ListNode(${newValue})\`.`,
      en: `Allocated \`new_node = ListNode(${newValue})\`.`,
    },
  });

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    nodes: cloneNodes(working),
    headId,
    currId: targetNode.id,
    prevId: null,
    newNodeId: newId,
    pendingNode: { id: newId, val: newValue, nextId: oldNextId },
    matchedId: null,
    removedId: null,
    highlightedLink: { fromId: newId, toId: oldNextId, tone: "violet" },
    variables: {
      prev_node: `Node(${targetNode.val})`,
      "new_node.next": nodeValLabel(working, oldNextId),
      "prev_node.next": nodeValLabel(working, oldNextId),
    },
    explanation: {
      uz: `Xavfsiz qadam (1-bo'lib): \`new_node.next = prev_node.next\` (${nodeValLabel(working, oldNextId)}) ga ulandi, shunda dum qismi saqlanib qoladi!`,
      ru: `Безопасный порядок (шаг 1): \`new_node.next = prev_node.next\` (${nodeValLabel(working, oldNextId)}), хвост списка сохранён!`,
      en: `Safe step 1: set \`new_node.next = prev_node.next\` (${nodeValLabel(working, oldNextId)}) BEFORE altering \`prev_node.next\`.`,
    },
  });

  const targetIdx = working.findIndex((n) => n.id === targetNode.id);
  working[targetIdx].nextId = newId;
  const finalNodes = [
    ...working.slice(0, targetIdx + 1),
    { id: newId, val: newValue, nextId: oldNextId, status: "new" as const },
    ...working.slice(targetIdx + 1),
  ];

  steps.push({
    stepNumber: stepNum++,
    activeLine: 4,
    nodes: finalNodes,
    headId,
    currId: targetNode.id,
    prevId: null,
    newNodeId: newId,
    pendingNode: null,
    matchedId: newId,
    removedId: null,
    highlightedLink: { fromId: targetNode.id, toId: newId, tone: "emerald" },
    variables: {
      prev_node: `Node(${targetNode.val})`,
      "prev_node.next": `Node(${newValue})`,
      "new_node.next": nodeValLabel(finalNodes, oldNextId),
    },
    explanation: {
      uz: `Xavfsiz qadam (2-bo'lib): \`prev_node.next = new_node\`. Endi \`${targetNode.val} -> ${newValue} -> ${
        oldNextId ? finalNodes.find((n) => n.id === oldNextId)?.val : "None"
      }\` zanjiri tayyor!`,
      ru: `Шаг 2: \`prev_node.next = new_node\`. Цепочка \`${targetNode.val} -> ${newValue} -> ${
        oldNextId ? finalNodes.find((n) => n.id === oldNextId)?.val : "None"
      }\` готова!`,
      en: `Step 2: set \`prev_node.next = new_node\`. The chain is now \`${targetNode.val} -> ${newValue} -> ${
        oldNextId ? finalNodes.find((n) => n.id === oldNextId)?.val : "None"
      }\`!`,
    },
  });

  return steps;
}

function buildDeleteTrace(values: number[], target: number): LinkedListTraceStep[] {
  const { nodes: initNodes, headId } = makeInitialChain(values);
  const steps: LinkedListTraceStep[] = [];
  let stepNum = 1;
  const working = cloneNodes(initNodes);

  if (headId === null) return steps;
  const headNode = working[0];

  if (headNode.val === target) {
    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      nodes: cloneNodes(working),
      headId,
      currId: headId,
      prevId: null,
      newNodeId: null,
      pendingNode: null,
      matchedId: headId,
      removedId: null,
      variables: {
        head: `Node(${headNode.val})`,
        target: String(target),
      },
      explanation: {
        uz: `O'chiriladigan qiymat (${target}) aynan \`head\` da joylashgan!`,
        ru: `Удаляемое значение (${target}) находится прямо в \`head\`!`,
        en: `Target (${target}) is right at \`head\`!`,
      },
    });

    const nextHeadId = headNode.nextId;
    working[0].status = "removed";
    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      nodes: cloneNodes(working),
      headId: nextHeadId,
      currId: null,
      prevId: null,
      newNodeId: null,
      pendingNode: null,
      matchedId: null,
      removedId: headId,
      highlightedLink: { fromId: headId, toId: nextHeadId, tone: "coral" },
      variables: {
        head: nodeValLabel(working, nextHeadId),
        removed: `Node(${headNode.val})`,
      },
      explanation: {
        uz: `\`head = head.next\` bilan bosh tugun zanjirdan chiqarildi. Yangi \`head\`: ${nodeValLabel(working, nextHeadId)}.`,
        ru: `Выполняем \`head = head.next\`. Узел удалён, новый \`head\`: ${nodeValLabel(working, nextHeadId)}.`,
        en: `Advance \`head = head.next\`. Old head is unlinked; new \`head\` is ${nodeValLabel(working, nextHeadId)}.`,
      },
    });
    return steps;
  }

  let prevId: string | null = headId;
  let currId: string | null = headNode.nextId;

  steps.push({
    stepNumber: stepNum++,
    activeLine: 3,
    nodes: cloneNodes(working),
    headId,
    currId,
    prevId,
    newNodeId: null,
    pendingNode: null,
    matchedId: null,
    removedId: null,
    variables: {
      head: `Node(${headNode.val})`,
      prev: nodeValLabel(working, prevId),
      curr: nodeValLabel(working, currId),
      target: String(target),
    },
    explanation: {
      uz: `\`head.val != ${target}\`, shuning uchun \`prev = head\` va \`curr = head.next\` bilan qidiramiz.`,
      ru: `\`head.val != ${target}\`, поэтому запускаем пару \`prev = head\` и \`curr = head.next\`.`,
      en: `\`head.val != ${target}\`, so start \`prev = head\` and \`curr = head.next\`.`,
    },
  });

  while (currId !== null) {
    const currNode = working.find((n) => n.id === currId)!;
    if (currNode.val === target) {
      currNode.status = "matched";
      steps.push({
        stepNumber: stepNum++,
        activeLine: 5,
        nodes: cloneNodes(working),
        headId,
        currId,
        prevId,
        newNodeId: null,
        pendingNode: null,
        matchedId: currId,
        removedId: null,
        variables: {
          prev: nodeValLabel(working, prevId),
          curr: `Node(${currNode.val})`,
          "curr.next": nodeValLabel(working, currNode.nextId),
        },
        explanation: {
          uz: `\`curr.val == ${target}\` topildi! Endi \`prev\` (${nodeValLabel(working, prevId)}) uni chetlab o'tishi kerak.`,
          ru: `Узел \`${target}\` найден! Теперь \`prev\` (${nodeValLabel(working, prevId)}) должен перешагнуть через него.`,
          en: `Found \`curr.val == ${target}\`! Now \`prev\` (${nodeValLabel(working, prevId)}) will bypass it.`,
        },
      });

      const prevNode = working.find((n) => n.id === prevId)!;
      prevNode.nextId = currNode.nextId;
      currNode.status = "removed";

      steps.push({
        stepNumber: stepNum++,
        activeLine: 6,
        nodes: cloneNodes(working),
        headId,
        currId: null,
        prevId,
        newNodeId: null,
        pendingNode: null,
        matchedId: null,
        removedId: currId,
        highlightedLink: {
          fromId: prevNode.id,
          toId: currNode.nextId,
          tone: "emerald",
        },
        variables: {
          prev: `Node(${prevNode.val})`,
          "prev.next": nodeValLabel(working, prevNode.nextId),
          removed: `Node(${currNode.val})`,
        },
        explanation: {
          uz: `\`prev.next = curr.next\` bajarildi! \`Node(${currNode.val})\` zanjirdan uzildi va ${nodeValLabel(working, prevNode.nextId)} bilan ulandi.`,
          ru: `Выполнено \`prev.next = curr.next\`! \`Node(${currNode.val})\` исключён, а \`prev\` соединён с ${nodeValLabel(working, prevNode.nextId)}.`,
          en: `Executed \`prev.next = curr.next\`! \`Node(${currNode.val})\` is bypassed and \`prev\` now links to ${nodeValLabel(working, prevNode.nextId)}.`,
        },
      });
      return steps;
    }

    currNode.status = "visited";
    prevId = currId;
    currId = currNode.nextId;

    steps.push({
      stepNumber: stepNum++,
      activeLine: 8,
      nodes: cloneNodes(working),
      headId,
      currId,
      prevId,
      newNodeId: null,
      pendingNode: null,
      matchedId: null,
      removedId: null,
      variables: {
        prev: nodeValLabel(working, prevId),
        curr: nodeValLabel(working, currId),
        target: String(target),
      },
      explanation: currId
        ? {
            uz: `Mos kelmadi — \`prev\` va \`curr\` bir qadam oldinga siljidi.`,
            ru: `Не совпало — \`prev\` и \`curr\` сдвинулись на шаг вперёд.`,
            en: `Not a match — advance both \`prev\` and \`curr\` one step forward.`,
          }
        : {
            uz: `\`curr\` \`None\` ga yetdi — \`${target}\` topilmadi, ro'yxat o'zgarmadi.`,
            ru: `\`curr\` достиг \`None\` — значение \`${target}\` не найдено, список не изменился.`,
            en: `\`curr\` reached \`None\` — \`${target}\` not found; list remains unchanged.`,
          },
    });
  }

  return steps;
}
