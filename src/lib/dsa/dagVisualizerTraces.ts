import type { LocalizedText } from "../practice/types";
import type { GraphEdge, GraphVertex } from "./graphVisualizerTraces";

export type DagPresetId =
  | "simple-dag"
  | "complex-dag"
  | "disconnected-dag"
  | "cyclic-graph"
  | "single"
  | "empty";

export type DagAlgorithmId = "kahn" | "dfs-topo";

export type DagNodeState = 0 | 1 | 2; // 0=unvisited, 1=visiting (on DFS stack), 2=done

export interface DagGraphData {
  vertices: GraphVertex[];
  edges: GraphEdge[];
}

export interface DagAlgoSpec {
  id: DagAlgorithmId;
  codeLines: string[];
}

export interface DagTraceStep {
  codeLine: number;
  currVertex: string | null;
  activeEdge: [string, string] | null;
  indegrees: Record<string, number>;
  outdegrees: Record<string, number>;
  queue: string[];
  callStack: string[];
  nodeStates: Record<string, DagNodeState>;
  postOrder: string[];
  order: string[];
  processedVertices: string[];
  cycleDetected: boolean;
  cycleVertices: string[];
  cycleEdge: [string, string] | null;
  isComplete: boolean;
  statusNote?: LocalizedText;
  explanation: LocalizedText;
}

export const DAG_ALGORITHMS: Record<DagAlgorithmId, DagAlgoSpec> = {
  kahn: {
    id: "kahn",
    codeLines: [
      "q = deque([u for u in V if indegree[u] == 0])",
      "while q:",
      "    u = q.popleft(); order.append(u)",
      "    for v in sorted(adj[u]):",
      "        indegree[v] -= 1",
      "        if indegree[v] == 0: q.append(v)",
      "return order if len(order) == len(V) else 'CYCLE'",
    ],
  },
  "dfs-topo": {
    id: "dfs-topo",
    codeLines: [
      "def dfs(u):",
      "    state[u] = 1  # visiting (on call stack)",
      "    for v in sorted(adj[u]):",
      "        if state[v] == 1: raise CycleDetected",
      "        if state[v] == 0: dfs(v)",
      "    state[u] = 2; post.append(u)",
      "return list(reversed(post))",
    ],
  },
};

export function buildDagPreset(preset: DagPresetId): DagGraphData {
  if (preset === "complex-dag") {
    return {
      vertices: [
        { id: "A", label: "A", x: 90, y: 75 },
        { id: "B", label: "B", x: 90, y: 205 },
        { id: "C", label: "C", x: 230, y: 75 },
        { id: "D", label: "D", x: 230, y: 205 },
        { id: "E", label: "E", x: 375, y: 95 },
        { id: "F", label: "F", x: 375, y: 205 },
        { id: "G", label: "G", x: 515, y: 145 },
      ],
      edges: [
        { id: "e-A-C", from: "A", to: "C", weight: 1 },
        { id: "e-B-C", from: "B", to: "C", weight: 1 },
        { id: "e-B-D", from: "B", to: "D", weight: 1 },
        { id: "e-C-E", from: "C", to: "E", weight: 1 },
        { id: "e-D-E", from: "D", to: "E", weight: 1 },
        { id: "e-D-F", from: "D", to: "F", weight: 1 },
        { id: "e-E-G", from: "E", to: "G", weight: 1 },
        { id: "e-F-G", from: "F", to: "G", weight: 1 },
      ],
    };
  }

  if (preset === "disconnected-dag") {
    return {
      vertices: [
        { id: "A", label: "A", x: 95, y: 80 },
        { id: "B", label: "B", x: 225, y: 80 },
        { id: "C", label: "C", x: 355, y: 80 },
        { id: "D", label: "D", x: 145, y: 205 },
        { id: "E", label: "E", x: 305, y: 205 },
        { id: "F", label: "F", x: 495, y: 140 }, // Isolated node
      ],
      edges: [
        { id: "e-A-B", from: "A", to: "B", weight: 1 },
        { id: "e-B-C", from: "B", to: "C", weight: 1 },
        { id: "e-D-E", from: "D", to: "E", weight: 1 },
      ],
    };
  }

  if (preset === "cyclic-graph") {
    return {
      vertices: [
        { id: "A", label: "A", x: 95, y: 145 },
        { id: "B", label: "B", x: 225, y: 80 },
        { id: "C", label: "C", x: 365, y: 80 },
        { id: "D", label: "D", x: 295, y: 215 },
        { id: "E", label: "E", x: 505, y: 115 },
      ],
      edges: [
        { id: "e-A-B", from: "A", to: "B", weight: 1 },
        { id: "e-B-C", from: "B", to: "C", weight: 1 },
        { id: "e-C-D", from: "C", to: "D", weight: 1 },
        { id: "e-D-B", from: "D", to: "B", weight: 1 }, // Cycle B -> C -> D -> B
        { id: "e-C-E", from: "C", to: "E", weight: 1 },
      ],
    };
  }

  if (preset === "single") {
    return {
      vertices: [{ id: "A", label: "A", x: 300, y: 140 }],
      edges: [],
    };
  }

  if (preset === "empty") {
    return { vertices: [], edges: [] };
  }

  // Default "simple-dag": Diamond DAG A -> {B, C} -> D -> E
  return {
    vertices: [
      { id: "A", label: "A", x: 100, y: 140 },
      { id: "B", label: "B", x: 235, y: 70 },
      { id: "C", label: "C", x: 235, y: 210 },
      { id: "D", label: "D", x: 375, y: 140 },
      { id: "E", label: "E", x: 505, y: 140 },
    ],
    edges: [
      { id: "e-A-B", from: "A", to: "B", weight: 1 },
      { id: "e-A-C", from: "A", to: "C", weight: 1 },
      { id: "e-B-D", from: "B", to: "D", weight: 1 },
      { id: "e-C-D", from: "C", to: "D", weight: 1 },
      { id: "e-D-E", from: "D", to: "E", weight: 1 },
    ],
  };
}

export function computeDirectedAdjAndDegrees(graph: DagGraphData): {
  adj: Record<string, string[]>;
  indegrees: Record<string, number>;
  outdegrees: Record<string, number>;
} {
  const adj: Record<string, string[]> = {};
  const indegrees: Record<string, number> = {};
  const outdegrees: Record<string, number> = {};

  for (const v of graph.vertices) {
    adj[v.id] = [];
    indegrees[v.id] = 0;
    outdegrees[v.id] = 0;
  }

  for (const e of graph.edges) {
    if (!(e.from in adj) || !(e.to in adj)) continue;
    adj[e.from].push(e.to);
    indegrees[e.to] += 1;
    outdegrees[e.from] += 1;
  }

  for (const id of Object.keys(adj)) {
    adj[id].sort();
  }

  return { adj, indegrees, outdegrees };
}

/**
 * Computes an alternative valid topological ordering (if distinct from primary)
 * so learners can see why DAGs can have multiple valid linearizations.
 */
export function computeAlternativeTopologicalOrder(
  graph: DagGraphData,
  primaryOrder: string[]
): string[] | null {
  if (graph.vertices.length < 2) return null;
  const { adj, indegrees } = computeDirectedAdjAndDegrees(graph);
  const indeg = { ...indegrees };

  // Pick largest vertex ID among zero-indegree candidates to contrast alphabetical smallest
  const avail = graph.vertices
    .map((v) => v.id)
    .filter((id) => indeg[id] === 0)
    .sort()
    .reverse();
  const alt: string[] = [];

  while (avail.length > 0) {
    const u = avail.shift()!;
    alt.push(u);
    for (const v of adj[u] ?? []) {
      indeg[v] -= 1;
      if (indeg[v] === 0) {
        avail.push(v);
      }
    }
    avail.sort().reverse();
  }

  if (alt.length !== graph.vertices.length) return null;
  const isDifferent = alt.some((id, idx) => id !== primaryOrder[idx]);
  return isDifferent ? alt : null;
}

export function buildDagAlgorithmTrace(
  algorithm: DagAlgorithmId,
  graph: DagGraphData
): DagTraceStep[] {
  const { adj, indegrees: initIn, outdegrees } = computeDirectedAdjAndDegrees(graph);
  const allIds = graph.vertices.map((v) => v.id).sort();

  const blankStates = (): Record<string, DagNodeState> => {
    const s: Record<string, DagNodeState> = {};
    for (const id of allIds) s[id] = 0;
    return s;
  };

  if (allIds.length === 0) {
    return [
      {
        codeLine: 0,
        currVertex: null,
        activeEdge: null,
        indegrees: {},
        outdegrees: {},
        queue: [],
        callStack: [],
        nodeStates: {},
        postOrder: [],
        order: [],
        processedVertices: [],
        cycleDetected: false,
        cycleVertices: [],
        cycleEdge: null,
        isComplete: true,
        statusNote: { uz: "Bo'sh graf V = 0", ru: "Пустой граф V = 0", en: "Empty graph V = 0" },
        explanation: {
          uz: "Graf bo'sh (`V = 0`). Topologik tartib bo'sh ro'yxat `[]` ga teng va sikl mavjud emas.",
          ru: "Граф пуст (`V = 0`). Топологическая сортировка тривиально возвращает `[]`.",
          en: "Empty graph (`V = 0`). Topological sorting trivially yields `[]` with zero cycles.",
        },
      },
    ];
  }

  if (algorithm === "kahn") {
    const steps: DagTraceStep[] = [];
    const indeg = { ...initIn };
    const queue = allIds.filter((id) => indeg[id] === 0);
    const order: string[] = [];
    const states = blankStates();

    const snap = (
      codeLine: number,
      currVertex: string | null,
      activeEdge: [string, string] | null,
      explanation: LocalizedText,
      opts?: {
        cycleDetected?: boolean;
        cycleVertices?: string[];
        isComplete?: boolean;
        statusNote?: LocalizedText;
      }
    ) => {
      steps.push({
        codeLine,
        currVertex,
        activeEdge,
        indegrees: { ...indeg },
        outdegrees: { ...outdegrees },
        queue: [...queue],
        callStack: [],
        nodeStates: { ...states },
        postOrder: [],
        order: [...order],
        processedVertices: [...order],
        cycleDetected: opts?.cycleDetected ?? false,
        cycleVertices: opts?.cycleVertices ?? [],
        cycleEdge: null,
        isComplete: opts?.isComplete ?? false,
        statusNote: opts?.statusNote,
        explanation,
      });
    };

    snap(
      0,
      null,
      null,
      {
        uz: `Boshlang'ich kirish darajalari hisoblandi. \`indegree == 0\` tugunlar navbatga qo'shildi: [${queue.join(", ")}].`,
        ru: `Вычислены начальные полустепени захода. В очередь добавлены истоки (\`indegree == 0\`): [${queue.join(", ")}].`,
        en: `Computed initial indegrees. Enqueued all ready sources (\`indegree == 0\`): [${queue.join(", ") || "none"}].`,
      },
      {
        statusNote: {
          uz: `Boshlang'ich manbalar: ${queue.length}`,
          ru: `Начальных истоков: ${queue.length}`,
          en: `Init sources: ${queue.length}`,
        },
      }
    );

    let guard = 0;
    while (queue.length > 0 && guard < 120) {
      guard += 1;
      const u = queue.shift()!;
      states[u] = 2;
      order.push(u);

      snap(
        2,
        u,
        null,
        {
          uz: `Navbat boshidan \`${u}\` olindi (\`indegree == 0\`) va topologik natijaga qo'shildi.`,
          ru: `Из очереди извлечена вершина \`${u}\` (\`indegree == 0\`) и добавлена в результат.`,
          en: `Dequeued \`${u}\` (all prerequisites resolved) and appended it to topological \`order\`.`,
        },
        {
          statusNote: {
            uz: `Chiqarildi: ${u}`,
            ru: `Извлечена: ${u}`,
            en: `Pop ${u}`,
          },
        }
      );

      for (const v of adj[u] ?? []) {
        indeg[v] = Math.max(0, indeg[v] - 1);
        const becomesReady = indeg[v] === 0;
        if (becomesReady) {
          queue.push(v);
        }

        snap(
          becomesReady ? 5 : 4,
          u,
          [u, v],
          {
            uz: `\`${u} -> ${v}\` qirrasi olib tashlandi: \`indegree[${v}]\` -> ${indeg[v]}.${
              becomesReady ? ` \`${v}\` endi tayyor -> navbatga qo'shildi!` : ""
            }`,
            ru: `Ослаблено ребро \`${u} -> ${v}\`: \`indegree[${v}]\` -> ${indeg[v]}.${
              becomesReady ? ` Зависимости \`${v}\` выполнены -> в очередь!` : ""
            }`,
            en: `Relaxed \`${u} -> ${v}\`: \`indegree[${v}]\` drops to ${indeg[v]}.${
              becomesReady ? ` \`${v}\` is now ready -> enqueued!` : ""
            }`,
          },
          {
            statusNote: becomesReady
              ? { uz: `Navbatga: ${v}`, ru: `В очередь: ${v}`, en: `Enqueue ${v}` }
              : {
                  uz: `indeg[${v}] = ${indeg[v]}`,
                  ru: `indeg[${v}] = ${indeg[v]}`,
                  en: `indegree[${v}] = ${indeg[v]}`,
                },
          }
        );
      }
    }

    const remaining = allIds.filter((id) => !order.includes(id));
    if (remaining.length > 0) {
      snap(
        6,
        null,
        null,
        {
          uz: `Sikl aniqlandi! Navbat bo'shadi, lekin \`len(order) = ${order.length} < ${allIds.length}\`. Qolib ketgan [${remaining.join(", ")}] tugunlari siklda qulflangan.`,
          ru: `Обнаружен цикл! Очередь пуста, но \`len(order) = ${order.length} < ${allIds.length}\`. Вершины [${remaining.join(", ")}] заблокированы циклом.`,
          en: `CYCLE DETECTED: Queue emptied while \`len(order) = ${order.length} < V (${allIds.length})\`. Remaining nodes [${remaining.join(", ")}] lock each other with \`indegree > 0\`.`,
        },
        {
          cycleDetected: true,
          cycleVertices: remaining,
          isComplete: true,
          statusNote: {
            uz: `Sikl to'xtatdi: [${remaining.join(", ")}]`,
            ru: `Цикл заблокировал: [${remaining.join(", ")}]`,
            en: `Cycle blocked: [${remaining.join(", ")}]`,
          },
        }
      );
    } else {
      snap(
        6,
        null,
        null,
        {
          uz: `Muvaffaqiyatli yakunlandi! Barcha ${allIds.length} ta tugun tartiblandi -> [${order.join(", ")}].`,
          ru: `Готово! Все ${allIds.length} вершин отсортированы без циклов: [${order.join(", ")}].`,
          en: `Valid DAG confirmed! Processed all ${allIds.length} vertices: [${order.join(", ")}].`,
        },
        {
          isComplete: true,
          statusNote: {
            uz: `Tartib: [${order.join(", ")}]`,
            ru: `Порядок: [${order.join(", ")}]`,
            en: `DAG Order: [${order.join(", ")}]`,
          },
        }
      );
    }

    return steps;
  }

  // Algorithm 2: 3-State DFS Postorder Topological Sort
  const steps: DagTraceStep[] = [];
  const states = blankStates();
  const callStack: string[] = [];
  const postOrder: string[] = [];
  const processedVertices: string[] = [];
  let cycleFound = false;
  let cycleNodes: string[] = [];
  let cycleBackEdge: [string, string] | null = null;

  const snapDfs = (
    codeLine: number,
    currVertex: string | null,
    activeEdge: [string, string] | null,
    explanation: LocalizedText,
    opts?: {
      order?: string[];
      isComplete?: boolean;
      statusNote?: LocalizedText;
    }
  ) => {
    steps.push({
      codeLine,
      currVertex,
      activeEdge,
      indegrees: { ...initIn },
      outdegrees: { ...outdegrees },
      queue: [],
      callStack: [...callStack],
      nodeStates: { ...states },
      postOrder: [...postOrder],
      order: opts?.order ?? [],
      processedVertices: [...processedVertices],
      cycleDetected: cycleFound,
      cycleVertices: [...cycleNodes],
      cycleEdge: cycleBackEdge,
      isComplete: opts?.isComplete ?? false,
      statusNote: opts?.statusNote,
      explanation,
    });
  };

  snapDfs(
    0,
    null,
    null,
    {
      uz: `3-holatli DFS boshlandi (` + "`0=unvisited, 1=visiting, 2=done`" + `). Barcha ${allIds.length} ta tugun bo'yicha tekshiramiz.`,
      ru: `Запуск 3-цветного DFS (` + "`0=не посещена, 1=в стеке, 2=готова`" + `). Перебираем все ${allIds.length} вершин.`,
      en: `Starting 3-state DFS (` + "`0=unvisited, 1=visiting, 2=done`" + `) across all ${allIds.length} vertices to cover disconnected components.`,
    },
    {
      statusNote: {
        uz: "Boshlang'ich: state[V] = 0",
        ru: "Инициализация: state[V] = 0",
        en: "Init state[V] = 0",
      },
    }
  );

  function dfs(u: string): boolean {
    states[u] = 1;
    callStack.push(u);

    snapDfs(
      1,
      u,
      null,
      {
        uz: `\`dfs(${u})\` ga kirildi: \`state[${u}] = 1\` (hozirgi stek: [${callStack.join(" -> ")}]).`,
        ru: `Вход в \`dfs(${u})\`: \`state[${u}] = 1\` (стек: [${callStack.join(" -> ")}]).`,
        en: `Entered \`dfs(${u})\`: marked \`state[${u}] = 1\` (visiting on active call stack).`,
      },
      {
        statusNote: {
          uz: `Ko'rilmoqda: ${u}`,
          ru: `Посещаем: ${u}`,
          en: `Visiting ${u}`,
        },
      }
    );

    for (const v of adj[u] ?? []) {
      if (states[v] === 1) {
        cycleFound = true;
        const startIdx = callStack.indexOf(v);
        cycleNodes = startIdx >= 0 ? callStack.slice(startIdx) : [u, v];
        cycleBackEdge = [u, v];
        snapDfs(
          3,
          u,
          [u, v],
          {
            uz: `SIKL ANIQLANDI! \`${u} -> ${v}\` qirrasi hozirgina stekda turgan \`${v}\` (` + "`state == 1`" + `) ga qaytmoqda: [${[...cycleNodes, v].join(" -> ")}].`,
            ru: `ЦИКЛ ОБНАРУЖЕН! Ребро \`${u} -> ${v}\` ведёт в активную в стеке вершину \`${v}\` (` + "`state == 1`" + `): [${[...cycleNodes, v].join(" -> ")}].`,
            en: `CYCLE DETECTED! Back-edge \`${u} -> ${v}\` reaches \`${v}\` while it is still on the active call stack (\`state == 1\`): [${[...cycleNodes, v].join(" -> ")}].`,
          },
          {
            isComplete: true,
            statusNote: {
              uz: `Orqa qirra: ${u} -> ${v}`,
              ru: `Обратное ребро: ${u} -> ${v}`,
              en: `Back-edge ${u} -> ${v}`,
            },
          }
        );
        return false;
      }

      if (states[v] === 0) {
        snapDfs(
          4,
          u,
          [u, v],
          {
            uz: `\`${u} -> ${v}\`: qo'shni \`${v}\` hali ko'rilmagan (\`0\`), \`dfs(${v})\` ga tushamiz.`,
            ru: `\`${u} -> ${v}\`: сосед \`${v}\` ещё не посещён (\`0\`), углубляемся в \`dfs(${v})\`.`,
            en: `Edge \`${u} -> ${v}\`: \`${v}\` is unvisited (\`0\`), recursing into \`dfs(${v})\`.`,
          },
          {
            statusNote: {
              uz: `Chuqurlashuv: ${u} -> ${v}`,
              ru: `Рекурсия: ${u} -> ${v}`,
              en: `Recurse ${u} -> ${v}`,
            },
          }
        );
        if (!dfs(v)) return false;
      } else {
        snapDfs(
          2,
          u,
          [u, v],
          {
            uz: `\`${u} -> ${v}\`: \`${v}\` allaqachon \`2 (done)\` holatida — sikl emas, boshqa shox allaqachon tugatgan.`,
            ru: `\`${u} -> ${v}\`: \`${v}\` уже \`2 (done)\` — не цикл (сходящаяся ветвь DAG), пропускаем.`,
            en: `Edge \`${u} -> ${v}\`: \`${v}\` is already \`2 (done)\` (convergent DAG branch, NOT a cycle) — skipped safely.`,
          },
          {
            statusNote: {
              uz: `${v} allaqachon tugagan`,
              ru: `${v} уже завершена`,
              en: `${v} already done`,
            },
          }
        );
      }
    }

    states[u] = 2;
    callStack.pop();
    postOrder.push(u);
    processedVertices.push(u);

    snapDfs(
      5,
      u,
      null,
      {
        uz: `\`dfs(${u})\` tugadi: \`state[${u}] = 2\`, postorderga qo'shildi -> [${postOrder.join(", ")}].`,
        ru: `\`dfs(${u})\` завершён: \`state[${u}] = 2\`, добавлен в postorder -> [${postOrder.join(", ")}].`,
        en: `Finished \`dfs(${u})\`: marked \`state[${u}] = 2\` and appended to postorder -> [${postOrder.join(", ")}].`,
      },
      {
        statusNote: {
          uz: `Chiqish ${u} -> post`,
          ru: `Выход ${u} -> post`,
          en: `Exit ${u} -> post`,
        },
      }
    );

    return true;
  }

  for (const id of allIds) {
    if (states[id] === 0) {
      if (!dfs(id)) break;
    }
  }

  if (!cycleFound) {
    const finalOrder = [...postOrder].reverse();
    snapDfs(
      6,
      null,
      null,
      {
        uz: `Postorder [${postOrder.join(", ")}] teskari aylantirildi -> Topologik tartib: [${finalOrder.join(", ")}].`,
        ru: `Postorder [${postOrder.join(", ")}] перевёрнут -> Топологический порядок: [${finalOrder.join(", ")}].`,
        en: `Reversed postorder [${postOrder.join(", ")}] -> Valid topological order: [${finalOrder.join(", ")}].`,
      },
      {
        order: finalOrder,
        isComplete: true,
        statusNote: {
          uz: `Tartib: [${finalOrder.join(", ")}]`,
          ru: `Порядок: [${finalOrder.join(", ")}]`,
          en: `Order: [${finalOrder.join(", ")}]`,
        },
      }
    );
  }

  return steps;
}
