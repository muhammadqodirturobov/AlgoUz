import type { LocalizedText } from "../practice/types";

export type GraphPresetId =
  | "connected-cycle"
  | "disconnected"
  | "dag-weighted"
  | "single"
  | "empty";

export type GraphAlgorithmId =
  | "bfs"
  | "dfs-recursive"
  | "dfs-iterative"
  | "bfs-shortest-path";

export interface GraphVertex {
  id: string;
  label: string;
  x: number; // 0..600
  y: number; // 0..280
}

export interface GraphEdge {
  id: string;
  from: string;
  to: string;
  weight: number;
}

export interface GraphData {
  vertices: GraphVertex[];
  edges: GraphEdge[];
}

export interface GraphAlgoSpec {
  id: GraphAlgorithmId;
  codeLines: string[];
}

export const GRAPH_ALGORITHMS: Record<GraphAlgorithmId, GraphAlgoSpec> = {
  bfs: {
    id: "bfs",
    codeLines: [
      "visited = {start}; q = deque([start])",
      "while q:",
      "    u = q.popleft(); out.append(u)",
      "    for v in sorted(adj[u]):",
      "        if v not in visited:",
      "            visited.add(v); q.append(v)",
    ],
  },
  "dfs-recursive": {
    id: "dfs-recursive",
    codeLines: [
      "def dfs(u):",
      "    visited.add(u); out.append(u)",
      "    for v in sorted(adj[u]):",
      "        if v not in visited:",
      "            dfs(v)",
    ],
  },
  "dfs-iterative": {
    id: "dfs-iterative",
    codeLines: [
      "visited = set(); stack = [start]",
      "while stack:",
      "    u = stack.pop()",
      "    if u in visited: continue",
      "    visited.add(u); out.append(u)",
      "    for v in reversed(sorted(adj[u])):",
      "        if v not in visited: stack.append(v)",
    ],
  },
  "bfs-shortest-path": {
    id: "bfs-shortest-path",
    codeLines: [
      "visited = {start}; parent = {start: None}; q = deque([start])",
      "while q:",
      "    u = q.popleft()",
      "    if u == target: break",
      "    for v in sorted(adj[u]):",
      "        if v not in visited:",
      "            visited.add(v); parent[v] = u; q.append(v)",
      "return reconstruct(parent, target)",
    ],
  },
};

export function buildPresetGraph(preset: GraphPresetId): {
  graph: GraphData;
  defaultDirected: boolean;
  defaultWeighted: boolean;
  defaultStart: string;
  defaultTarget: string;
} {
  if (preset === "disconnected") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 110, y: 75 },
          { id: "B", label: "B", x: 215, y: 75 },
          { id: "C", label: "C", x: 162, y: 185 },
          { id: "D", label: "D", x: 375, y: 80 },
          { id: "E", label: "E", x: 475, y: 175 },
          { id: "F", label: "F", x: 515, y: 70 }, // Isolated vertex!
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 1 },
          { id: "e-B-C", from: "B", to: "C", weight: 2 },
          { id: "e-C-A", from: "C", to: "A", weight: 3 },
          { id: "e-D-E", from: "D", to: "E", weight: 4 },
        ],
      },
      defaultDirected: false,
      defaultWeighted: false,
      defaultStart: "A",
      defaultTarget: "F",
    };
  }

  if (preset === "dag-weighted") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 90, y: 140 },
          { id: "B", label: "B", x: 230, y: 62 },
          { id: "C", label: "C", x: 230, y: 218 },
          { id: "D", label: "D", x: 390, y: 72 },
          { id: "E", label: "E", x: 390, y: 212 },
          { id: "F", label: "F", x: 520, y: 140 },
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 2 },
          { id: "e-A-C", from: "A", to: "C", weight: 4 },
          { id: "e-B-D", from: "B", to: "D", weight: 5 },
          { id: "e-B-E", from: "B", to: "E", weight: 1 },
          { id: "e-C-E", from: "C", to: "E", weight: 3 },
          { id: "e-D-F", from: "D", to: "F", weight: 2 },
          { id: "e-E-F", from: "E", to: "F", weight: 6 },
        ],
      },
      defaultDirected: true,
      defaultWeighted: true,
      defaultStart: "A",
      defaultTarget: "F",
    };
  }

  if (preset === "single") {
    return {
      graph: {
        vertices: [{ id: "A", label: "A", x: 300, y: 140 }],
        edges: [],
      },
      defaultDirected: false,
      defaultWeighted: false,
      defaultStart: "A",
      defaultTarget: "A",
    };
  }

  if (preset === "empty") {
    return {
      graph: { vertices: [], edges: [] },
      defaultDirected: false,
      defaultWeighted: false,
      defaultStart: "",
      defaultTarget: "",
    };
  }

  // connected-cycle (default)
  return {
    graph: {
      vertices: [
        { id: "A", label: "A", x: 95, y: 140 },
        { id: "B", label: "B", x: 225, y: 60 },
        { id: "C", label: "C", x: 225, y: 220 },
        { id: "D", label: "D", x: 365, y: 140 },
        { id: "E", label: "E", x: 485, y: 65 },
        { id: "F", label: "F", x: 495, y: 215 },
      ],
      edges: [
        { id: "e-A-B", from: "A", to: "B", weight: 1 },
        { id: "e-A-C", from: "A", to: "C", weight: 1 },
        { id: "e-B-D", from: "B", to: "D", weight: 1 },
        { id: "e-C-D", from: "C", to: "D", weight: 1 },
        { id: "e-D-E", from: "D", to: "E", weight: 1 },
        { id: "e-C-F", from: "C", to: "F", weight: 1 },
      ],
    },
    defaultDirected: false,
    defaultWeighted: false,
    defaultStart: "A",
    defaultTarget: "F",
  };
}

export function buildAdjacencyList(
  graph: GraphData,
  directed: boolean
): Record<string, Array<{ to: string; weight: number; edgeId: string }>> {
  const adj: Record<string, Array<{ to: string; weight: number; edgeId: string }>> = {};
  for (const v of graph.vertices) {
    adj[v.id] = [];
  }
  for (const e of graph.edges) {
    if (!adj[e.from] || !adj[e.to]) continue;
    adj[e.from].push({ to: e.to, weight: e.weight, edgeId: e.id });
    if (!directed && e.from !== e.to) {
      adj[e.to].push({ to: e.from, weight: e.weight, edgeId: e.id });
    }
  }
  for (const key of Object.keys(adj)) {
    adj[key].sort((a, b) => a.to.localeCompare(b.to));
  }
  return adj;
}

export interface GraphTraceStep {
  stepNumber: number;
  activeLine: number;
  currVertex: string | null;
  visitedVertices: string[];
  activeEdge: [string, string] | null;
  pathVertices: string[];
  pathEdges: Array<[string, string]>;
  traversalOrder: string[];
  structureLabel: LocalizedText;
  structureItems: string[];
  statusNote: string | null;
  explanation: LocalizedText;
}

export function buildGraphAlgorithmTrace(
  algorithm: GraphAlgorithmId,
  graph: GraphData,
  directed: boolean,
  startId: string,
  targetId?: string
): GraphTraceStep[] {
  const steps: GraphTraceStep[] = [];
  let stepNum = 1;

  if (graph.vertices.length === 0 || !graph.vertices.some((v) => v.id === startId)) {
    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      currVertex: null,
      visitedVertices: [],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [],
      structureLabel: { uz: "Holat", ru: "Состояние", en: "State" },
      structureItems: [],
      statusNote: "Empty graph (V = 0)",
      explanation: {
        uz: "Graf bo'sh (`V = 0` tugun) — aylanish darhol tugaydi.",
        ru: "Граф пуст (`V = 0` вершин) — обход нечего выполнять.",
        en: "Graph has `0` vertices (`V = 0`) — traversal returns `[]` immediately.",
      },
    });
    return steps;
  }

  const adj = buildAdjacencyList(graph, directed);

  if (algorithm === "bfs") {
    const visited = new Set<string>([startId]);
    const q: string[] = [startId];
    const order: string[] = [];
    const auxLabel: LocalizedText = {
      uz: "BFS Navbat (Queue)",
      ru: "Очередь BFS",
      en: "BFS Queue (deque)",
    };

    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      currVertex: startId,
      visitedVertices: [...visited],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [],
      structureLabel: auxLabel,
      structureItems: [...q],
      statusNote: `start = ${startId}`,
      explanation: {
        uz: `BFS \`${startId}\` tugunidan boshlanadi: \`visited\` ga qo'shib navbatga kiritamiz.`,
        ru: `BFS начинается с \`${startId}\`: сразу помечаем \`visited\` и кладём в очередь.`,
        en: `Seed BFS at \`${startId}\`: mark it visited and enqueue into \`q\`.`,
      },
    });

    while (q.length > 0) {
      const u = q.shift()!;
      order.push(u);

      steps.push({
        stepNumber: stepNum++,
        activeLine: 3,
        currVertex: u,
        visitedVertices: [...visited],
        activeEdge: null,
        pathVertices: [],
        pathEdges: [],
        traversalOrder: [...order],
        structureLabel: auxLabel,
        structureItems: [...q],
        statusNote: `popleft() -> ${u}`,
        explanation: {
          uz: `Navbat boshidan \`${u}\` olindi va chiqish ro'yxatiga qo'shildi.`,
          ru: `Извлекли \`${u}\` из начала очереди и записали в порядок обхода.`,
          en: `Popped \`${u}\` from queue front and recorded it in traversal output.`,
        },
      });

      for (const edge of adj[u] ?? []) {
        const v = edge.to;
        const fresh = !visited.has(v);
        if (fresh) {
          visited.add(v);
          q.push(v);
        }
        steps.push({
          stepNumber: stepNum++,
          activeLine: fresh ? 6 : 5,
          currVertex: u,
          visitedVertices: [...visited],
          activeEdge: [u, v],
          pathVertices: [],
          pathEdges: [],
          traversalOrder: [...order],
          structureLabel: auxLabel,
          structureItems: [...q],
          statusNote: fresh
            ? `${u} -> ${v}: new -> enqueue`
            : `${u} -> ${v}: already visited`,
          explanation: fresh
            ? {
                uz: `Qo'shni \`${v}\` hali ziyorat qilinmagan — darhol \`visited\` va navbatga qo'shamiz.`,
                ru: `Сосед \`${v}\` ещё не посещён — сразу добавляем в \`visited\` и в очередь.`,
                en: `Neighbor \`${v}\` is unvisited — mark visited now and enqueue.`,
              }
            : {
                uz: `Qo'shni \`${v}\` allaqachon \`visited\` ichida — siklga tushmaslik uchun o'tkazib yuboramiz.`,
                ru: `Сосед \`${v}\` уже в \`visited\` — пропускаем, чтобы избежать цикла.`,
                en: `Neighbor \`${v}\` is already visited — skip to avoid revisiting or looping.`,
              },
        });
      }
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      currVertex: null,
      visitedVertices: [...visited],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [...order],
      structureLabel: auxLabel,
      structureItems: [],
      statusNote: `BFS order: [${order.join(", ")}]`,
      explanation: {
        uz: `BFS yakunlandi! Tashrif tartibi: [${order.join(", ")}]. (${visited.size}/${graph.vertices.length} tugun qamraldi.)`,
        ru: `BFS завершён! Порядок обхода: [${order.join(", ")}]. (Посещено ${visited.size}/${graph.vertices.length} вершин.)`,
        en: `BFS complete! Visited [${order.join(", ")}] (${visited.size}/${graph.vertices.length} vertex/vertices reachable from \`${startId}\`).`,
      },
    });
    return steps;
  }

  if (algorithm === "dfs-recursive") {
    const visited = new Set<string>();
    const stack: string[] = [];
    const order: string[] = [];
    const auxLabel: LocalizedText = {
      uz: "Rekursiya steki (Call Stack)",
      ru: "Стек вызовов рекурсии",
      en: "DFS Call Stack",
    };

    const dfs = (u: string, fromId: string | null) => {
      visited.add(u);
      order.push(u);
      stack.push(u);

      steps.push({
        stepNumber: stepNum++,
        activeLine: 2,
        currVertex: u,
        visitedVertices: [...visited],
        activeEdge: fromId ? [fromId, u] : null,
        pathVertices: [],
        pathEdges: [],
        traversalOrder: [...order],
        structureLabel: auxLabel,
        structureItems: [...stack],
        statusNote: `dfs(${u})`,
        explanation: {
          uz: `Rekursiya \`dfs(${u})\` ga kirdi: \`visited\` ga qo'shib natijaga yozamiz.`,
          ru: `Вошли в \`dfs(${u})\`: помечаем \`visited\` и записываем в вывод.`,
          en: `Entered \`dfs(${u})\`: mark visited and append \`${u}\` to traversal order.`,
        },
      });

      for (const edge of adj[u] ?? []) {
        const v = edge.to;
        if (!visited.has(v)) {
          steps.push({
            stepNumber: stepNum++,
            activeLine: 5,
            currVertex: u,
            visitedVertices: [...visited],
            activeEdge: [u, v],
            pathVertices: [],
            pathEdges: [],
            traversalOrder: [...order],
            structureLabel: auxLabel,
            structureItems: [...stack],
            statusNote: `${u} -> ${v} (recurse)`,
            explanation: {
              uz: `Qo'shni \`${v}\` ko'rilmagan -> chuqurroq \`dfs(${v})\` ga tushamiz.`,
              ru: `Сосед \`${v}\` не посещён -> углубляемся в \`dfs(${v})\`.`,
              en: `Neighbor \`${v}\` is unvisited -> recurse deeper into \`dfs(${v})\`.`,
            },
          });
          dfs(v, u);
        } else {
          steps.push({
            stepNumber: stepNum++,
            activeLine: 4,
            currVertex: u,
            visitedVertices: [...visited],
            activeEdge: [u, v],
            pathVertices: [],
            pathEdges: [],
            traversalOrder: [...order],
            structureLabel: auxLabel,
            structureItems: [...stack],
            statusNote: `${v} already visited (skip)`,
            explanation: {
              uz: `\`${v}\` allaqachon \`visited\` — sikl cheklanadi.`,
              ru: `\`${v}\` уже в \`visited\` — пропускаем ребро.`,
              en: `\`${v}\` is already visited — skip back/cross edge.`,
            },
          });
        }
      }

      stack.pop();
    };

    dfs(startId, null);

    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      currVertex: null,
      visitedVertices: [...visited],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [...order],
      structureLabel: auxLabel,
      structureItems: [],
      statusNote: `DFS order: [${order.join(", ")}]`,
      explanation: {
        uz: `Rekursiv DFS yakunlandi: [${order.join(", ")}] (${visited.size}/${graph.vertices.length} tugun).`,
        ru: `Рекурсивный DFS завершён: [${order.join(", ")}] (${visited.size}/${graph.vertices.length} вершин).`,
        en: `Recursive DFS complete: [${order.join(", ")}] (${visited.size}/${graph.vertices.length} reachable).`,
      },
    });
    return steps;
  }

  if (algorithm === "dfs-iterative") {
    const visited = new Set<string>();
    const stack: string[] = [startId];
    const order: string[] = [];
    const auxLabel: LocalizedText = {
      uz: "Aniq Stek (Explicit Stack)",
      ru: "Явный стек (Stack)",
      en: "Explicit LIFO Stack",
    };

    steps.push({
      stepNumber: stepNum++,
      activeLine: 1,
      currVertex: startId,
      visitedVertices: [],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [],
      structureLabel: auxLabel,
      structureItems: [...stack],
      statusNote: `stack = [${startId}]`,
      explanation: {
        uz: `Stekli DFS \`stack = [${startId}]\` bilan boshlanadi.`,
        ru: `Итеративный DFS начинается со стека \`[${startId}]\`.`,
        en: `Iterative DFS starts with \`stack = [${startId}]\`.`,
      },
    });

    while (stack.length > 0) {
      const u = stack.pop()!;
      if (visited.has(u)) {
        steps.push({
          stepNumber: stepNum++,
          activeLine: 4,
          currVertex: u,
          visitedVertices: [...visited],
          activeEdge: null,
          pathVertices: [],
          pathEdges: [],
          traversalOrder: [...order],
          structureLabel: auxLabel,
          structureItems: [...stack],
          statusNote: `pop ${u}: skip duplicate`,
          explanation: {
            uz: `Stekdan \`${u}\` olindi, lekin u allaqachon \`visited\` — \`continue\`.`,
            ru: `Извлекли \`${u}\`, но он уже в \`visited\` — пропускаем.`,
            en: `Popped \`${u}\`, already visited earlier — \`continue\`.`,
          },
        });
        continue;
      }

      visited.add(u);
      order.push(u);

      const neighborsDesc = [...(adj[u] ?? [])].reverse().map((e) => e.to);
      for (const v of neighborsDesc) {
        if (!visited.has(v)) {
          stack.push(v);
        }
      }

      steps.push({
        stepNumber: stepNum++,
        activeLine: 7,
        currVertex: u,
        visitedVertices: [...visited],
        activeEdge: null,
        pathVertices: [],
        pathEdges: [],
        traversalOrder: [...order],
        structureLabel: auxLabel,
        structureItems: [...stack],
        statusNote: `visit ${u}; push unvisited neighbors`,
        explanation: {
          uz: `\`${u}\` ziyorat qilindi; qo'shnilar teskari tartibda stekka qo'yildi (shunda eng birinchisi tepada turadi).`,
          ru: `Посетили \`${u}\`; непосещённые соседи добавлены в стек в обратном порядке (первый — на вершине).`,
          en: `Visited \`${u}\`; pushed unvisited neighbors in reverse order so the alphabetically first sits on top.`,
        },
      });
    }

    steps.push({
      stepNumber: stepNum++,
      activeLine: 2,
      currVertex: null,
      visitedVertices: [...visited],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [...order],
      structureLabel: auxLabel,
      structureItems: [],
      statusNote: `Iterative DFS: [${order.join(", ")}]`,
      explanation: {
        uz: `Stekli DFS yakunlandi: [${order.join(", ")}].`,
        ru: `Итеративный DFS завершён: [${order.join(", ")}].`,
        en: `Explicit-stack DFS complete: [${order.join(", ")}].`,
      },
    });
    return steps;
  }

  // bfs-shortest-path (unweighted BFS shortest path start -> target)
  const effectiveTarget =
    targetId && graph.vertices.some((v) => v.id === targetId) ? targetId : startId;
  const visited = new Set<string>([startId]);
  const parent: Record<string, string | null> = { [startId]: null };
  const q: string[] = [startId];
  const order: string[] = [];
  const auxLabel: LocalizedText = {
    uz: "BFS Navbat (Eng qisqa yo'l)",
    ru: "Очередь BFS (Кратчайший путь)",
    en: "BFS Queue (Shortest Path)",
  };

  steps.push({
    stepNumber: stepNum++,
    activeLine: 1,
    currVertex: startId,
    visitedVertices: [...visited],
    activeEdge: null,
    pathVertices: [],
    pathEdges: [],
    traversalOrder: [],
    structureLabel: auxLabel,
    structureItems: [...q],
    statusNote: `find shortest ${startId} -> ${effectiveTarget}`,
    explanation: {
      uz: `\`${startId}\` dan \`${effectiveTarget}\` gacha vaznsiz eng qisqa yo'lni topamiz (\`parent = {${startId}: None}\`).`,
      ru: `Ищем кратчайший путь от \`${startId}\` до \`${effectiveTarget}\` с помощью BFS и словаря \`parent\`.`,
      en: `Finding shortest unweighted path \`${startId} -> ${effectiveTarget}\` using BFS and \`parent\`.`,
    },
  });

  let foundTarget = false;
  while (q.length > 0) {
    const u = q.shift()!;
    order.push(u);

    if (u === effectiveTarget) {
      foundTarget = true;
      steps.push({
        stepNumber: stepNum++,
        activeLine: 4,
        currVertex: u,
        visitedVertices: [...visited],
        activeEdge: null,
        pathVertices: [],
        pathEdges: [],
        traversalOrder: [...order],
        structureLabel: auxLabel,
        structureItems: [...q],
        statusNote: `reached ${effectiveTarget}!`,
        explanation: {
          uz: `Maqsad \`${effectiveTarget}\` birinchi marta topildi — qidiruvni to'xtatamiz!`,
          ru: `Цель \`${effectiveTarget}\` достигнута впервые — останавливаем поиск!`,
          en: `Reached \`${effectiveTarget}\` on the shallowest wave — break!`,
        },
      });
      break;
    }

    for (const edge of adj[u] ?? []) {
      const v = edge.to;
      if (!visited.has(v)) {
        visited.add(v);
        parent[v] = u;
        q.push(v);

        steps.push({
          stepNumber: stepNum++,
          activeLine: 7,
          currVertex: u,
          visitedVertices: [...visited],
          activeEdge: [u, v],
          pathVertices: [],
          pathEdges: [],
          traversalOrder: [...order],
          structureLabel: auxLabel,
          structureItems: [...q],
          statusNote: `parent[${v}] = ${u}`,
          explanation: {
            uz: `\`${u} -> ${v}\` qirrasi orqali \`${v}\` kashf etildi (\`parent[${v}] = ${u}\`).`,
            ru: `Открыли \`${v}\` из \`${u}\` (\`parent[${v}] = ${u}\`).`,
            en: `Discovered \`${v}\` via \`${u}\`; recorded \`parent[${v}] = ${u}\`.`,
          },
        });
      }
    }
  }

  if (!foundTarget) {
    steps.push({
      stepNumber: stepNum++,
      activeLine: 8,
      currVertex: null,
      visitedVertices: [...visited],
      activeEdge: null,
      pathVertices: [],
      pathEdges: [],
      traversalOrder: [...order],
      structureLabel: auxLabel,
      structureItems: [],
      statusNote: `Unreachable: ${startId} !-> ${effectiveTarget}`,
      explanation: {
        uz: `\`${startId}\` dan \`${effectiveTarget}\` ga yo'l yo'q (graf bog'lanmagan yoki ajralgan tugun).`,
        ru: `Путь из \`${startId}\` в \`${effectiveTarget}\` не существует (разные компоненты связности).`,
        en: `No path exists from \`${startId}\` to \`${effectiveTarget}\` (disconnected component or isolated node).`,
      },
    });
    return steps;
  }

  const shortestPath: string[] = [];
  let cur: string | null = effectiveTarget;
  while (cur !== null) {
    shortestPath.push(cur);
    cur = parent[cur] ?? null;
  }
  shortestPath.reverse();

  const pathEdges: Array<[string, string]> = [];
  for (let i = 0; i < shortestPath.length - 1; i++) {
    pathEdges.push([shortestPath[i], shortestPath[i + 1]]);
  }

  steps.push({
    stepNumber: stepNum++,
    activeLine: 8,
    currVertex: effectiveTarget,
    visitedVertices: [...visited],
    activeEdge: null,
    pathVertices: shortestPath,
    pathEdges,
    traversalOrder: [...order],
    structureLabel: { uz: "Eng qisqa yo'l", ru: "Кратчайший путь", en: "Shortest Path" },
    structureItems: shortestPath,
    statusNote: `${shortestPath.join(" -> ")} (${pathEdges.length} edge${pathEdges.length === 1 ? "" : "s"})`,
    explanation: {
      uz: `Eng qisqa yo'l tiklandi: ${shortestPath.join(" -> ")} (${pathEdges.length} ta qirra)!`,
      ru: `Восстановлен кратчайший путь: ${shortestPath.join(" -> ")} (${pathEdges.length} рёбер)!`,
      en: `Shortest unweighted path reconstructed: ${shortestPath.join(" -> ")} (${pathEdges.length} edge(s))!`,
    },
  });

  return steps;
}
