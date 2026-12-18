import type { LocalizedText } from "../practice/types";

export type TreePresetId = "balanced-bst" | "skewed-bst" | "general-binary";

export type TreeOperationId =
  | "preorder"
  | "inorder"
  | "postorder"
  | "level-order"
  | "bst-search"
  | "bst-insert"
  | "bst-delete";

export interface VisualTreeNode {
  id: string;
  val: number;
  leftId: string | null;
  rightId: string | null;
  x: number; // normalized 0..100 inside SVG viewBox
  y: number; // normalized 0..100 inside SVG viewBox
  depth: number;
}

export interface TreeOperationSpec {
  id: TreeOperationId;
  codeLines: string[];
}

export const TREE_OPERATIONS: Record<TreeOperationId, TreeOperationSpec> = {
  preorder: {
    id: "preorder",
    codeLines: [
      "def preorder(node, out):",
      "    if node is None: return",
      "    out.append(node.val)      # Visit Root",
      "    preorder(node.left, out)  # Traverse Left",
      "    preorder(node.right, out) # Traverse Right",
    ],
  },
  inorder: {
    id: "inorder",
    codeLines: [
      "def inorder(node, out):",
      "    if node is None: return",
      "    inorder(node.left, out)   # Traverse Left",
      "    out.append(node.val)      # Visit Root",
      "    inorder(node.right, out)  # Traverse Right",
    ],
  },
  postorder: {
    id: "postorder",
    codeLines: [
      "def postorder(node, out):",
      "    if node is None: return",
      "    postorder(node.left, out)  # Traverse Left",
      "    postorder(node.right, out) # Traverse Right",
      "    out.append(node.val)       # Visit Root",
    ],
  },
  "level-order": {
    id: "level-order",
    codeLines: [
      "q = deque([root])",
      "while q:",
      "    curr = q.popleft()",
      "    out.append(curr.val)",
      "    if curr.left: q.append(curr.left)",
      "    if curr.right: q.append(curr.right)",
    ],
  },
  "bst-search": {
    id: "bst-search",
    codeLines: [
      "curr = root",
      "while curr is not None:",
      "    if target == curr.val: return curr",
      "    if target < curr.val: curr = curr.left",
      "    else: curr = curr.right",
      "return None",
    ],
  },
  "bst-insert": {
    id: "bst-insert",
    codeLines: [
      "if root is None: return TreeNode(val)",
      "if val < node.val:",
      "    node.left = bst_insert(node.left, val)",
      "elif val > node.val:",
      "    node.right = bst_insert(node.right, val)",
      "return node",
    ],
  },
  "bst-delete": {
    id: "bst-delete",
    codeLines: [
      "if key < node.val: node.left = delete(node.left, key)",
      "elif key > node.val: node.right = delete(node.right, key)",
      "else:  # node.val == key",
      "    if not node.left: return node.right   # 0 or 1 child",
      "    if not node.right: return node.left   # 1 child",
      "    succ = min_node(node.right)           # 2 children",
      "    node.val = succ.val",
      "    node.right = delete(node.right, succ.val)",
    ],
  },
};

interface InternalNode {
  id: string;
  val: number;
  left: InternalNode | null;
  right: InternalNode | null;
}

function cloneTree(node: InternalNode | null): InternalNode | null {
  if (!node) return null;
  return {
    id: node.id,
    val: node.val,
    left: cloneTree(node.left),
    right: cloneTree(node.right),
  };
}

let nextCustomId = 100;

function makeNode(val: number, id?: string): InternalNode {
  return {
    id: id ?? `n-${val}-${nextCustomId++}`,
    val,
    left: null,
    right: null,
  };
}

function insertPlainBst(root: InternalNode | null, val: number, idPrefix: string): InternalNode {
  if (!root) {
    return makeNode(val, `${idPrefix}-${val}`);
  }
  if (val < root.val) {
    root.left = insertPlainBst(root.left, val, idPrefix);
  } else if (val > root.val) {
    root.right = insertPlainBst(root.right, val, idPrefix);
  }
  return root;
}

export function buildPresetTree(preset: TreePresetId): InternalNode {
  if (preset === "balanced-bst") {
    // Values [50, 30, 70, 20, 40, 65] ->
    // 50 root, 30 has (20, 40) [2 children], 70 has left child 65 [1 child], 20 & 40 & 65 are leaves [0 children]
    let root: InternalNode | null = null;
    for (const v of [50, 30, 70, 20, 40, 65]) {
      root = insertPlainBst(root, v, "bst");
    }
    return root!;
  }
  if (preset === "skewed-bst") {
    let root: InternalNode | null = null;
    for (const v of [10, 25, 40, 55, 70]) {
      root = insertPlainBst(root, v, "skew");
    }
    return root!;
  }
  // General (non-BST) binary tree for Preorder / Inorder / Postorder / BFS comparison
  const n1 = makeNode(18, "gen-18");
  const n2 = makeNode(42, "gen-42");
  const n3 = makeNode(7, "gen-7");
  const n4 = makeNode(9, "gen-9");
  const n5 = makeNode(31, "gen-31");
  const n6 = makeNode(55, "gen-55");
  n1.left = n2;
  n1.right = n3;
  n2.left = n4;
  n2.right = n5;
  n3.right = n6;
  return n1;
}

function maxDepthOf(node: InternalNode | null): number {
  if (!node) return -1;
  return 1 + Math.max(maxDepthOf(node.left), maxDepthOf(node.right));
}

function countNodesOf(node: InternalNode | null): number {
  if (!node) return 0;
  return 1 + countNodesOf(node.left) + countNodesOf(node.right);
}

/**
 * Computes clean non-overlapping SVG coordinates (0..100 x 0..100) using inorder rank
 * for x spacing and tree depth for y spacing.
 */
export function layoutTree(root: InternalNode | null): VisualTreeNode[] {
  if (!root) return [];
  const total = countNodesOf(root);
  const maxD = Math.max(1, maxDepthOf(root));
  const out: VisualTreeNode[] = [];
  let rank = 0;

  function assign(node: InternalNode | null, depth: number) {
    if (!node) return;
    assign(node.left, depth + 1);
    const x =
      total === 1 ? 50 : 10 + (rank / Math.max(1, total - 1)) * 80;
    const y = 14 + (depth / maxD) * 70;
    rank += 1;
    out.push({
      id: node.id,
      val: node.val,
      leftId: node.left?.id ?? null,
      rightId: node.right?.id ?? null,
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      depth,
    });
    assign(node.right, depth + 1);
  }

  assign(root, 0);
  return out;
}

export interface TreeTraceStep {
  stepNumber: number;
  activeLine: number;
  nodes: VisualTreeNode[];
  rootId: string | null;
  currId: string | null;
  visitedIds: string[];
  matchedId: string | null;
  highlightEdge: [string, string] | null; // [fromId, toId]
  outputValues: number[];
  auxLabel: LocalizedText;
  auxItems: string[];
  comparisonNote: string | null;
  deleteCaseTag?: "leaf" | "one-child" | "two-children" | "not-found";
  explanation: LocalizedText;
}

export function buildTreeOperationTrace(
  operation: TreeOperationId,
  preset: TreePresetId,
  options?: { value?: number }
): TreeTraceStep[] {
  // General binary trees do not enforce BST ordering, so BST operations run on balanced-bst automatically if needed.
  const effectivePreset: TreePresetId =
    operation.startsWith("bst-") && preset === "general-binary"
      ? "balanced-bst"
      : preset;

  const root = buildPresetTree(effectivePreset);
  const targetVal = options?.value ?? (operation === "bst-insert" ? 35 : operation === "bst-delete" ? 30 : 65);
  const steps: TreeTraceStep[] = [];
  let stepNum = 1;

  const pushStep = (
    treeRoot: InternalNode | null,
    partial: Omit<TreeTraceStep, "stepNumber" | "nodes" | "rootId">
  ) => {
    steps.push({
      stepNumber: stepNum++,
      nodes: layoutTree(treeRoot),
      rootId: treeRoot?.id ?? null,
      ...partial,
    });
  };

  if (operation === "preorder" || operation === "inorder" || operation === "postorder") {
    const visitedIds: string[] = [];
    const outputValues: number[] = [];
    const stack: string[] = [];
    const auxLabel: LocalizedText = {
      uz: "Rekursiya steki",
      ru: "Стек вызовов",
      en: "Call Stack",
    };

    const visitOrderName: Record<"preorder" | "inorder" | "postorder", LocalizedText> = {
      preorder: { uz: "Preorder", ru: "Preorder", en: "Preorder" },
      inorder: { uz: "Inorder", ru: "Inorder", en: "Inorder" },
      postorder: { uz: "Postorder", ru: "Postorder", en: "Postorder" },
    };

    const runDfs = (node: InternalNode | null, parentId: string | null) => {
      if (!node) return;
      stack.push(String(node.val));

      if (operation === "preorder") {
        visitedIds.push(node.id);
        outputValues.push(node.val);
        pushStep(root, {
          activeLine: 3,
          currId: node.id,
          visitedIds: [...visitedIds],
          matchedId: node.id,
          highlightEdge: parentId ? [parentId, node.id] : null,
          outputValues: [...outputValues],
          auxLabel,
          auxItems: [...stack],
          comparisonNote: `visit(${node.val}) -> out`,
          explanation: {
            uz: `Preorder: ildiz sifatida \`${node.val}\` tuguni darhol \`out\` ga qo'shiladi, so'ng chap va o'ng qism daraxtlar tekshiriladi.`,
            ru: `Preorder: сначала добавляем узел \`${node.val}\` в результат, затем идём в левое и правое поддеревья.`,
            en: `Preorder: append \`${node.val}\` to output first, before visiting its left and right subtrees.`,
          },
        });
        if (node.left) runDfs(node.left, node.id);
        if (node.right) runDfs(node.right, node.id);
      } else if (operation === "inorder") {
        pushStep(root, {
          activeLine: 3,
          currId: node.id,
          visitedIds: [...visitedIds],
          matchedId: null,
          highlightEdge: parentId ? [parentId, node.id] : null,
          outputValues: [...outputValues],
          auxLabel,
          auxItems: [...stack],
          comparisonNote: `descend(${node.val})`,
          explanation: {
            uz: `\`${node.val}\` ga kirdik, ammo Inorder avval chap farzandni tugatishni kutadi.`,
            ru: `Вошли в \`${node.val}\`, но Inorder сначала спускается в левое поддерево.`,
            en: `Entered \`${node.val}\`; Inorder defers recording it until the left subtree completes.`,
          },
        });
        if (node.left) runDfs(node.left, node.id);
        visitedIds.push(node.id);
        outputValues.push(node.val);
        pushStep(root, {
          activeLine: 4,
          currId: node.id,
          visitedIds: [...visitedIds],
          matchedId: node.id,
          highlightEdge: null,
          outputValues: [...outputValues],
          auxLabel,
          auxItems: [...stack],
          comparisonNote: `visit(${node.val}) -> out`,
          explanation: {
            uz: `Chap qism daraxt tugadi -> \`${node.val}\` natijaga yoziladi${effectivePreset !== "general-binary" ? " (BST da o'suvchi tartib!)" : ""}.`,
            ru: `Левое поддерево завершено -> записываем \`${node.val}\`${effectivePreset !== "general-binary" ? " (в BST идёт по возрастанию!)" : ""}.`,
            en: `Left subtree finished -> record \`${node.val}\`${effectivePreset !== "general-binary" ? " (strictly sorted on a BST!)" : ""}, then visit right.`,
          },
        });
        if (node.right) runDfs(node.right, node.id);
      } else {
        pushStep(root, {
          activeLine: 3,
          currId: node.id,
          visitedIds: [...visitedIds],
          matchedId: null,
          highlightEdge: parentId ? [parentId, node.id] : null,
          outputValues: [...outputValues],
          auxLabel,
          auxItems: [...stack],
          comparisonNote: `childrenFirst(${node.val})`,
          explanation: {
            uz: `Postorder \`${node.val}\` dan oldin ikkala farzand (chap va o'ng) tugashini kutadi.`,
            ru: `Postorder ждёт завершения обоих поддеревьев, прежде чем записать \`${node.val}\`.`,
            en: `Entered \`${node.val}\`; Postorder finishes both left and right children before recording it.`,
          },
        });
        if (node.left) runDfs(node.left, node.id);
        if (node.right) runDfs(node.right, node.id);
        visitedIds.push(node.id);
        outputValues.push(node.val);
        pushStep(root, {
          activeLine: 5,
          currId: node.id,
          visitedIds: [...visitedIds],
          matchedId: node.id,
          highlightEdge: null,
          outputValues: [...outputValues],
          auxLabel,
          auxItems: [...stack],
          comparisonNote: `visit(${node.val}) -> out`,
          explanation: {
            uz: `Chap va o'ng qism daraxtlar tugadi -> \`${node.val}\` eng oxirida natijaga qo'shiladi.`,
            ru: `Оба поддерева обработаны -> добавляем \`${node.val}\` в результат.`,
            en: `Both subtrees done -> record \`${node.val}\` last.`,
          },
        });
      }

      stack.pop();
    };

    runDfs(root, null);

    pushStep(root, {
      activeLine: operation === "preorder" ? 5 : operation === "inorder" ? 5 : 5,
      currId: null,
      visitedIds: [...visitedIds],
      matchedId: null,
      highlightEdge: null,
      outputValues: [...outputValues],
      auxLabel,
      auxItems: [],
      comparisonNote: `${visitOrderName[operation].en} = [${outputValues.join(", ")}]`,
      explanation: {
        uz: `${visitOrderName[operation].uz} aylanish yakunlandi: [${outputValues.join(", ")}].`,
        ru: `Обход ${visitOrderName[operation].ru} завершён: [${outputValues.join(", ")}].`,
        en: `${visitOrderName[operation].en} traversal complete: [${outputValues.join(", ")}].`,
      },
    });
    return steps;
  }

  if (operation === "level-order") {
    const queue: Array<{ node: InternalNode; parentId: string | null }> = [
      { node: root, parentId: null },
    ];
    const visitedIds: string[] = [];
    const outputValues: number[] = [];
    const auxLabel: LocalizedText = {
      uz: "BFS Navbat (Queue)",
      ru: "Очередь BFS (Queue)",
      en: "BFS Queue (deque)",
    };

    pushStep(root, {
      activeLine: 1,
      currId: root.id,
      visitedIds: [],
      matchedId: null,
      highlightEdge: null,
      outputValues: [],
      auxLabel,
      auxItems: [String(root.val)],
      comparisonNote: `enqueue(${root.val})`,
      explanation: {
        uz: `Level-order BFS navbatga ildiz \`${root.val}\` ni qo'shish bilan boshlanadi.`,
        ru: `Level-order BFS начинается с добавления корня \`${root.val}\` в очередь.`,
        en: `Level-order BFS seeds the queue with root \`${root.val}\`.`,
      },
    });

    while (queue.length > 0) {
      const { node, parentId } = queue.shift()!;
      visitedIds.push(node.id);
      outputValues.push(node.val);
      if (node.left) queue.push({ node: node.left, parentId: node.id });
      if (node.right) queue.push({ node: node.right, parentId: node.id });

      pushStep(root, {
        activeLine: node.left || node.right ? 5 : 4,
        currId: node.id,
        visitedIds: [...visitedIds],
        matchedId: node.id,
        highlightEdge: parentId ? [parentId, node.id] : null,
        outputValues: [...outputValues],
        auxLabel,
        auxItems: queue.map((q) => String(q.node.val)),
        comparisonNote: `pop(${node.val}) -> out`,
        explanation: {
          uz: `Navbat boshidan \`${node.val}\` olindi va chiqishga yozildi; uning mavjud farzandlari navbat oxiriga qo'shildi.`,
          ru: `Извлекли \`${node.val}\` из начала очереди, а его существующие потомки добавлены в конец очереди.`,
          en: `Popped \`${node.val}\` from queue front into output and enqueued its existing children at the back.`,
        },
      });
    }

    pushStep(root, {
      activeLine: 2,
      currId: null,
      visitedIds: [...visitedIds],
      matchedId: null,
      highlightEdge: null,
      outputValues: [...outputValues],
      auxLabel,
      auxItems: [],
      comparisonNote: `BFS = [${outputValues.join(", ")}]`,
      explanation: {
        uz: `Level-order (BFS) yakunlandi: [${outputValues.join(", ")}].`,
        ru: `Обход Level-order (BFS) завершён: [${outputValues.join(", ")}].`,
        en: `Level-order traversal complete: [${outputValues.join(", ")}].`,
      },
    });
    return steps;
  }

  if (operation === "bst-search") {
    let curr: InternalNode | null = root;
    let parentId: string | null = null;
    const visitedIds: string[] = [];
    const pathVals: number[] = [];
    const auxLabel: LocalizedText = {
      uz: "Solishtirish yo'li",
      ru: "Путь поиска",
      en: "Search Path",
    };

    pushStep(root, {
      activeLine: 1,
      currId: root.id,
      visitedIds: [],
      matchedId: null,
      highlightEdge: null,
      outputValues: [],
      auxLabel,
      auxItems: [`target=${targetVal}`],
      comparisonNote: `curr = ${root.val}, target = ${targetVal}`,
      explanation: {
        uz: `\`${targetVal}\` qiymatini topish uchun ildiz \`${root.val}\` dan qidiruv boshlanadi.`,
        ru: `Начинаем поиск \`${targetVal}\` от корня \`${root.val}\`.`,
        en: `Starting BST search for \`${targetVal}\` at root \`${root.val}\`.`,
      },
    });

    while (curr) {
      visitedIds.push(curr.id);
      pathVals.push(curr.val);

      if (targetVal === curr.val) {
        pushStep(root, {
          activeLine: 3,
          currId: curr.id,
          visitedIds: [...visitedIds],
          matchedId: curr.id,
          highlightEdge: parentId ? [parentId, curr.id] : null,
          outputValues: [...pathVals],
          auxLabel,
          auxItems: pathVals.map(String),
          comparisonNote: `${targetVal} == ${curr.val} (FOUND)`,
          explanation: {
            uz: `\`${targetVal} == ${curr.val}\`! Maqsadli tugun ${visitedIds.length} ta taqqoslashda topildi.`,
            ru: `\`${targetVal} == ${curr.val}\`! Узел найден за ${visitedIds.length} сравн.`,
            en: `Match! \`${targetVal} == ${curr.val}\` found in ${visitedIds.length} comparison(s).`,
          },
        });
        return steps;
      }

      const goLeft: boolean = targetVal < curr.val;
      const nextNode: InternalNode | null = goLeft ? curr.left : curr.right;
      pushStep(root, {
        activeLine: goLeft ? 4 : 5,
        currId: curr.id,
        visitedIds: [...visitedIds],
        matchedId: null,
        highlightEdge: parentId ? [parentId, curr.id] : null,
        outputValues: [...pathVals],
        auxLabel,
        auxItems: pathVals.map(String),
        comparisonNote: goLeft
          ? `${targetVal} < ${curr.val} -> left`
          : `${targetVal} > ${curr.val} -> right`,
        explanation: goLeft
          ? {
              uz: `\`${targetVal} < ${curr.val}\` bo'lgani uchun o'ng qism daraxt butunlay tashlab ketiladi va \`curr = curr.left\` ga o'tamiz.`,
              ru: `Так как \`${targetVal} < ${curr.val}\`, правое поддерево отбрасывается и переходим в \`curr.left\`.`,
              en: `Since \`${targetVal} < ${curr.val}\`, discard the entire right subtree and branch to \`curr.left\`.`,
            }
          : {
              uz: `\`${targetVal} > ${curr.val}\` bo'lgani uchun chap qism daraxt tashlab ketiladi va \`curr = curr.right\` ga o'tamiz.`,
              ru: `Так как \`${targetVal} > ${curr.val}\`, левое поддерево отбрасывается и переходим в \`curr.right\`.`,
              en: `Since \`${targetVal} > ${curr.val}\`, discard the entire left subtree and branch to \`curr.right\`.`,
            },
      });
      parentId = curr.id;
      curr = nextNode;
    }

    pushStep(root, {
      activeLine: 6,
      currId: null,
      visitedIds: [...visitedIds],
      matchedId: null,
      highlightEdge: null,
      outputValues: [...pathVals],
      auxLabel,
      auxItems: [...pathVals.map(String), "None"],
      comparisonNote: `${targetVal} not found (None)`,
      explanation: {
        uz: `Bo'sh \`None\` havolaga yetib keldik — \`${targetVal}\` bu BST da mavjud emas (\`return None\`).`,
        ru: `Дошли до \`None\` — значения \`${targetVal}\` нет в этом BST (\`return None\`).`,
        en: `Reached \`None\` — \`${targetVal}\` does not exist in this BST (\`return None\`).`,
      },
    });
    return steps;
  }

  if (operation === "bst-insert") {
    const working = cloneTree(root)!;
    let curr: InternalNode | null = working;
    let parent: InternalNode | null = null;
    const visitedIds: string[] = [];
    const pathVals: number[] = [];
    const auxLabel: LocalizedText = {
      uz: "Qo'shish yo'li",
      ru: "Путь вставки",
      en: "Insertion Path",
    };

    while (curr) {
      visitedIds.push(curr.id);
      pathVals.push(curr.val);
      if (targetVal === curr.val) {
        pushStep(working, {
          activeLine: 6,
          currId: curr.id,
          visitedIds: [...visitedIds],
          matchedId: curr.id,
          highlightEdge: null,
          outputValues: [...pathVals],
          auxLabel,
          auxItems: pathVals.map(String),
          comparisonNote: `${targetVal} == ${curr.val} (already exists)`,
          explanation: {
            uz: `\`${targetVal}\` tuguni daraxtda allaqachon mavjud, dublikat qo'shilmaydi.`,
            ru: `Ключ \`${targetVal}\` уже есть в дереве, дубликат не вставляется.`,
            en: `Key \`${targetVal}\` already exists in the BST; no duplicate inserted.`,
          },
        });
        return steps;
      }

      const goLeft: boolean = targetVal < curr.val;
      const nextNode: InternalNode | null = goLeft ? curr.left : curr.right;
      pushStep(working, {
        activeLine: goLeft ? 2 : 4,
        currId: curr.id,
        visitedIds: [...visitedIds],
        matchedId: null,
        highlightEdge: parent ? [parent.id, curr.id] : null,
        outputValues: [...pathVals],
        auxLabel,
        auxItems: pathVals.map(String),
        comparisonNote: goLeft
          ? `${targetVal} < ${curr.val} -> left`
          : `${targetVal} > ${curr.val} -> right`,
        explanation: goLeft
          ? {
              uz: `\`${targetVal} < ${curr.val}\`: chap farzandga qarab tushamiz.`,
              ru: `\`${targetVal} < ${curr.val}\`: спускаемся в левое поддерево.`,
              en: `\`${targetVal} < ${curr.val}\`: descend into the left branch.`,
            }
          : {
              uz: `\`${targetVal} > ${curr.val}\`: o'ng farzandga qarab tushamiz.`,
              ru: `\`${targetVal} > ${curr.val}\`: спускаемся в правое поддерево.`,
              en: `\`${targetVal} > ${curr.val}\`: descend into the right branch.`,
            },
      });
      parent = curr;
      curr = nextNode;
    }

    const created = makeNode(targetVal, `ins-${targetVal}`);
    if (parent) {
      if (targetVal < parent.val) parent.left = created;
      else parent.right = created;
    }
    visitedIds.push(created.id);
    pathVals.push(created.val);

    pushStep(working, {
      activeLine: 1,
      currId: created.id,
      visitedIds: [...visitedIds],
      matchedId: created.id,
      highlightEdge: parent ? [parent.id, created.id] : null,
      outputValues: [...pathVals],
      auxLabel,
      auxItems: [...pathVals.map(String)],
      comparisonNote: `inserted ${targetVal} under ${parent?.val ?? "root"}`,
      explanation: {
        uz: `Bo'sh o'rin topildi! \`${created.val}\` tuguni \`${parent?.val}\` ning ${targetVal < (parent?.val ?? 0) ? "chap" : "o'ng"} farzandi sifatida ulandi.`,
        ru: `Найдено пустое место! Новый узел \`${created.val}\` присоединён как ${targetVal < (parent?.val ?? 0) ? "левый" : "правый"} потомок \`${parent?.val}\`.`,
        en: `Reached \`None\`! Attached new leaf \`${created.val}\` as the ${targetVal < (parent?.val ?? 0) ? "left" : "right"} child of \`${parent?.val}\`.`,
      },
    });
    return steps;
  }

  // bst-delete (covers leaf, one child, two children + not-found cleanly!)
  const working = cloneTree(root)!;
  let curr: InternalNode | null = working;
  let parent: InternalNode | null = null;
  let cameFromLeft = false;
  const visitedIds: string[] = [];
  const pathVals: number[] = [];
  const auxLabel: LocalizedText = {
    uz: "O'chirish holati",
    ru: "Случай удаления",
    en: "Deletion State",
  };

  while (curr && curr.val !== targetVal) {
    visitedIds.push(curr.id);
    pathVals.push(curr.val);
    const goLeft: boolean = targetVal < curr.val;
    pushStep(working, {
      activeLine: goLeft ? 1 : 2,
      currId: curr.id,
      visitedIds: [...visitedIds],
      matchedId: null,
      highlightEdge: parent ? [parent.id, curr.id] : null,
      outputValues: [...pathVals],
      auxLabel,
      auxItems: pathVals.map(String),
      comparisonNote: goLeft
        ? `${targetVal} < ${curr.val} -> left`
        : `${targetVal} > ${curr.val} -> right`,
      explanation: {
        uz: `O'chiriladigan \`${targetVal}\` ni qidiryapmiz: \`${targetVal} ${goLeft ? "<" : ">"} ${curr.val}\` -> ${goLeft ? "chapga" : "o'ngga"} o'tamiz.`,
        ru: `Ищем узел \`${targetVal}\` для удаления: \`${targetVal} ${goLeft ? "<" : ">"} ${curr.val}\` -> идём ${goLeft ? "влево" : "вправо"}.`,
        en: `Searching for \`${targetVal}\` to delete: \`${targetVal} ${goLeft ? "<" : ">"} ${curr.val}\`, descend ${goLeft ? "left" : "right"}.`,
      },
    });
    parent = curr;
    cameFromLeft = goLeft;
    curr = goLeft ? curr.left : curr.right;
  }

  if (!curr) {
    pushStep(working, {
      activeLine: 1,
      currId: null,
      visitedIds: [...visitedIds],
      matchedId: null,
      highlightEdge: null,
      outputValues: [...pathVals],
      auxLabel,
      auxItems: ["not-found"],
      deleteCaseTag: "not-found",
      comparisonNote: `${targetVal} not found`,
      explanation: {
        uz: `\`${targetVal}\` tuguni BST da topilmadi — daraxt o'zgarishsiz qoladi.`,
        ru: `Узел \`${targetVal}\` не найден в BST — дерево остаётся без изменений.`,
        en: `Key \`${targetVal}\` not found in the BST — tree unchanged.`,
      },
    });
    return steps;
  }

  visitedIds.push(curr.id);
  pathVals.push(curr.val);

  // Case 1: Leaf
  if (!curr.left && !curr.right) {
    pushStep(working, {
      activeLine: 4,
      currId: curr.id,
      visitedIds: [...visitedIds],
      matchedId: curr.id,
      highlightEdge: parent ? [parent.id, curr.id] : null,
      outputValues: [...pathVals],
      auxLabel,
      auxItems: ["Leaf (0 children)"],
      deleteCaseTag: "leaf",
      comparisonNote: `Case 1 (Leaf): unlink ${curr.val} -> None`,
      explanation: {
        uz: `\`${curr.val}\` topildi! Bu 1-holat (barg tugun — 0 ta farzand). Ota havolasi shunchaki \`None\` qilinadi.`,
        ru: `Узел \`${curr.val}\` найден! Случай 1 (лист, 0 потомков): ссылка родителя просто обнуляется до \`None\`.`,
        en: `Found \`${curr.val}\`! Case 1 (Leaf — 0 children): simply unlink it so the parent points to \`None\`.`,
      },
    });

    if (!parent) {
      pushStep(null, {
        activeLine: 4,
        currId: null,
        visitedIds: [],
        matchedId: null,
        highlightEdge: null,
        outputValues: [],
        auxLabel,
        auxItems: ["empty tree"],
        deleteCaseTag: "leaf",
        comparisonNote: `Removed leaf ${curr.val}`,
        explanation: {
          uz: `Ildiz barg \`${curr.val}\` o'chirildi, daraxt bo'sh qoldi.`,
          ru: `Единственный корень \`${curr.val}\` удалён, дерево теперь пустое.`,
          en: `Deleted leaf root \`${curr.val}\`; tree is now empty.`,
        },
      });
      return steps;
    }

    if (cameFromLeft) parent.left = null;
    else parent.right = null;

    pushStep(working, {
      activeLine: 4,
      currId: parent.id,
      visitedIds: [],
      matchedId: null,
      highlightEdge: null,
      outputValues: [],
      auxLabel,
      auxItems: [`removed ${targetVal}`],
      deleteCaseTag: "leaf",
      comparisonNote: `Leaf ${targetVal} removed cleanly`,
      explanation: {
        uz: `1-holat yakunlandi: barg \`${targetVal}\` o'chirildi va BST invarianti saqlanib qoldi.`,
        ru: `Случай 1 завершён: лист \`${targetVal}\` удалён с сохранением инварианта BST.`,
        en: `Case 1 complete: leaf \`${targetVal}\` removed and BST invariant preserved.`,
      },
    });
    return steps;
  }

  // Case 2: One child
  if (!curr.left || !curr.right) {
    const onlyChild = curr.left ?? curr.right!;
    pushStep(working, {
      activeLine: !curr.left ? 4 : 5,
      currId: curr.id,
      visitedIds: [...visitedIds],
      matchedId: curr.id,
      highlightEdge: [curr.id, onlyChild.id],
      outputValues: [...pathVals],
      auxLabel,
      auxItems: [`1 child -> ${onlyChild.val}`],
      deleteCaseTag: "one-child",
      comparisonNote: `Case 2 (1 Child): bypass ${curr.val} -> ${onlyChild.val}`,
      explanation: {
        uz: `\`${curr.val}\` topildi! Bu 2-holat (1 ta farzand: \`${onlyChild.val}\`). Tugun o'rniga to'g'ridan-to'g'ri \`${onlyChild.val}\` ko'tariladi.`,
        ru: `Узел \`${curr.val}\` найден! Случай 2 (один потомок \`${onlyChild.val}\`): подтягиваем \`${onlyChild.val}\` прямо на место \`${curr.val}\`.`,
        en: `Found \`${curr.val}\`! Case 2 (1 child \`${onlyChild.val}\`): bypass \`${curr.val}\` and promote child \`${onlyChild.val}\`.`,
      },
    });

    let updatedRoot: InternalNode = working;
    if (!parent) {
      updatedRoot = onlyChild;
    } else if (cameFromLeft) {
      parent.left = onlyChild;
    } else {
      parent.right = onlyChild;
    }

    pushStep(updatedRoot, {
      activeLine: 5,
      currId: onlyChild.id,
      visitedIds: [onlyChild.id],
      matchedId: onlyChild.id,
      highlightEdge: parent ? [parent.id, onlyChild.id] : null,
      outputValues: [],
      auxLabel,
      auxItems: [`promoted ${onlyChild.val}`],
      deleteCaseTag: "one-child",
      comparisonNote: `${onlyChild.val} promoted to replace ${targetVal}`,
      explanation: {
        uz: `2-holat yakunlandi: \`${targetVal}\` o'rnini \`${onlyChild.val}\` egalladi, barcha tartib saqlandi.`,
        ru: `Случай 2 завершён: потомок \`${onlyChild.val}\` занял место \`${targetVal}\`, порядок BST сохранён.`,
        en: `Case 2 complete: promoted \`${onlyChild.val}\` into \`${targetVal}\`'s slot.`,
      },
    });
    return steps;
  }

  // Case 3: Two children -> Inorder Successor (minimum in right subtree)
  let succParent = curr;
  let succ = curr.right!;
  const succPathIds = [succ.id];

  while (succ.left) {
    succParent = succ;
    succ = succ.left;
    succPathIds.push(succ.id);
  }

  pushStep(working, {
    activeLine: 6,
    currId: curr.id,
    visitedIds: [...visitedIds, ...succPathIds],
    matchedId: succ.id,
    highlightEdge: [succParent.id, succ.id],
    outputValues: [...pathVals, succ.val],
    auxLabel,
    auxItems: [`2 children`, `succ=${succ.val}`],
    deleteCaseTag: "two-children",
    comparisonNote: `Case 3 (2 Children): inorder successor = ${succ.val}`,
    explanation: {
      uz: `\`${curr.val}\` ning 2 ta farzandi bor (3-holat)! O'ng qism daraxtning eng kichik tuguni \`inorder successor = ${succ.val}\` topildi.`,
      ru: `У узла \`${curr.val}\` два потомка (Случай 3)! Найден \`inorder successor = ${succ.val}\` — минимум в правом поддереве.`,
      en: `Case 3 (\`${curr.val}\` has 2 children)! Located its inorder successor \`${succ.val}\` (minimum in right subtree).`,
    },
  });

  const originalVal = curr.val;
  const successorVal = succ.val;
  curr.val = successorVal;

  pushStep(working, {
    activeLine: 7,
    currId: curr.id,
    visitedIds: [curr.id, succ.id],
    matchedId: curr.id,
    highlightEdge: null,
    outputValues: [],
    auxLabel,
    auxItems: [`copied ${successorVal}`],
    deleteCaseTag: "two-children",
    comparisonNote: `node.val = ${successorVal}; delete old ${successorVal} from right subtree`,
    explanation: {
      uz: `\`${originalVal}\` o'rniga \`${successorVal}\` ko'chirildi. Endi o'ng qism daraxtdan asl \`${successorVal}\` tugunini o'chiramiz.`,
      ru: `Заменили \`${originalVal}\` значением \`${successorVal}\`. Теперь удаляем исходный узел \`${successorVal}\` из правого поддерева.`,
      en: `Copied \`${successorVal}\` over \`${originalVal}\`. Next, unlink the original \`${successorVal}\` node from the right subtree.`,
    },
  });

  if (succParent === curr) {
    curr.right = succ.right;
  } else {
    succParent.left = succ.right;
  }

  pushStep(working, {
    activeLine: 8,
    currId: curr.id,
    visitedIds: [curr.id],
    matchedId: curr.id,
    highlightEdge: null,
    outputValues: [],
    auxLabel,
    auxItems: [`deleted ${originalVal}`],
    deleteCaseTag: "two-children",
    comparisonNote: `BST invariant intact after replacing ${originalVal} with ${successorVal}`,
    explanation: {
      uz: `3-holat yakunlandi! \`${originalVal}\` o'chirildi va \`${successorVal}\` BST tartibini saqlab qoldi.`,
      ru: `Случай 3 завершён! Узел \`${originalVal}\` удалён, а \`${successorVal}\` сохраняет строгий порядок BST.`,
      en: `Case 3 complete! Removed \`${originalVal}\` cleanly while preserving the BST ordering invariant.`,
    },
  });

  return steps;
}
