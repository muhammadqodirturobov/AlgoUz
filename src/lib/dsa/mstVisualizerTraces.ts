import type { LocalizedText } from "../practice/types";
import type { GraphEdge, GraphVertex } from "./graphVisualizerTraces";

export type MstPresetId =
  | "simple-connected"
  | "dense-graph"
  | "equal-weights"
  | "disconnected"
  | "single"
  | "empty";

export type MstAlgorithmId = "prim" | "kruskal";

export interface UndirectedWeightedGraph {
  vertices: GraphVertex[];
  edges: GraphEdge[];
}

export interface MstFrontierEntry {
  weight: number;
  from: string;
  to: string;
  stale?: boolean;
}

export interface MstSortedEdgeRow {
  id: string;
  from: string;
  to: string;
  weight: number;
  status: "pending" | "active" | "accepted" | "rejected";
}

export interface MstTraceStep {
  codeLine: number;
  currVertex: string | null;
  activeEdge: [string, string] | null;
  rejectedEdge: [string, string] | null;
  mstVertices: string[];
  mstEdges: Array<{ from: string; to: string; weight: number }>;
  rejectedEdges: Array<[string, string]>;
  totalWeight: number;
  pqSnapshot: MstFrontierEntry[];
  sortedEdges: MstSortedEdgeRow[];
  dsuParents: Record<string, string>;
  dsuSizes: Record<string, number>;
  componentCount: number;
  isForest: boolean;
  isComplete: boolean;
  statusNote?: LocalizedText;
  explanation: LocalizedText;
}

export const MST_ALGORITHMS: Record<
  MstAlgorithmId,
  { id: MstAlgorithmId; codeLines: string[] }
> = {
  prim: {
    id: "prim",
    codeLines: [
      "for start in vertices:",
      "    if start in in_mst: continue",
      "    in_mst.add(start); pq = [(w, start, nxt) for nxt, w in adj[start]]",
      "    while pq:",
      "        w, u, v = heapq.heappop(pq)",
      "        if v in in_mst: continue  # cycle rejected",
      "        in_mst.add(v); mst.append((u, v, w)); total += w",
      "        for nxt, nw in adj[v]: push_if_unvisited(pq, nw, v, nxt)",
      "return total, mst",
    ],
  },
  kruskal: {
    id: "kruskal",
    codeLines: [
      "dsu = DSU(vertices); mst = []; total = 0",
      "for u, v, w in sorted(edges, key=lambda e: e[2]):",
      "    if dsu.find(u) == dsu.find(v):",
      "        continue  # cycle detected -> reject",
      "    dsu.union(u, v)",
      "    mst.append((u, v, w)); total += w",
      "return total, mst",
    ],
  },
};

export function buildMstPreset(preset: MstPresetId): {
  graph: UndirectedWeightedGraph;
  defaultStart: string;
} {
  if (preset === "dense-graph") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 110, y: 80 },
          { id: "B", label: "B", x: 300, y: 50 },
          { id: "C", label: "C", x: 490, y: 80 },
          { id: "D", label: "D", x: 110, y: 215 },
          { id: "E", label: "E", x: 300, y: 240 },
          { id: "F", label: "F", x: 490, y: 215 },
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 4 },
          { id: "e-A-D", from: "A", to: "D", weight: 2 },
          { id: "e-A-E", from: "A", to: "E", weight: 7 },
          { id: "e-B-C", from: "B", to: "C", weight: 6 },
          { id: "e-B-D", from: "B", to: "D", weight: 3 },
          { id: "e-B-E", from: "B", to: "E", weight: 5 },
          { id: "e-B-F", from: "B", to: "F", weight: 8 },
          { id: "e-C-E", from: "C", to: "E", weight: 4 },
          { id: "e-C-F", from: "C", to: "F", weight: 2 },
          { id: "e-D-E", from: "D", to: "E", weight: 6 },
          { id: "e-E-F", from: "E", to: "F", weight: 3 },
        ],
      },
      defaultStart: "A",
    };
  }

  if (preset === "equal-weights") {
    // Ties: A--B(3), A--C(3), B--D(3), C--D(3) alongside B--C(2) and D--E(4)
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 95, y: 140 },
          { id: "B", label: "B", x: 235, y: 65 },
          { id: "C", label: "C", x: 235, y: 215 },
          { id: "D", label: "D", x: 380, y: 140 },
          { id: "E", label: "E", x: 515, y: 140 },
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 3 },
          { id: "e-A-C", from: "A", to: "C", weight: 3 },
          { id: "e-B-C", from: "B", to: "C", weight: 2 },
          { id: "e-B-D", from: "B", to: "D", weight: 3 },
          { id: "e-C-D", from: "C", to: "D", weight: 3 },
          { id: "e-D-E", from: "D", to: "E", weight: 4 },
        ],
      },
      defaultStart: "A",
    };
  }

  if (preset === "disconnected") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 95, y: 80 },
          { id: "B", label: "B", x: 225, y: 80 },
          { id: "C", label: "C", x: 160, y: 195 },
          { id: "D", label: "D", x: 375, y: 95 },
          { id: "E", label: "E", x: 485, y: 205 },
          { id: "F", label: "F", x: 510, y: 75 }, // Isolated node
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 2 },
          { id: "e-B-C", from: "B", to: "C", weight: 3 },
          { id: "e-A-C", from: "A", to: "C", weight: 5 },
          { id: "e-D-E", from: "D", to: "E", weight: 4 },
        ],
      },
      defaultStart: "A",
    };
  }

  if (preset === "single") {
    return {
      graph: {
        vertices: [{ id: "A", label: "A", x: 300, y: 140 }],
        edges: [],
      },
      defaultStart: "A",
    };
  }

  if (preset === "empty") {
    return { graph: { vertices: [], edges: [] }, defaultStart: "" };
  }

  // Default: "simple-connected"
  return {
    graph: {
      vertices: [
        { id: "A", label: "A", x: 90, y: 140 },
        { id: "B", label: "B", x: 225, y: 65 },
        { id: "C", label: "C", x: 225, y: 215 },
        { id: "D", label: "D", x: 375, y: 65 },
        { id: "E", label: "E", x: 375, y: 215 },
        { id: "F", label: "F", x: 515, y: 140 },
      ],
      edges: [
        { id: "e-A-B", from: "A", to: "B", weight: 4 },
        { id: "e-A-C", from: "A", to: "C", weight: 2 },
        { id: "e-B-C", from: "B", to: "C", weight: 1 },
        { id: "e-B-D", from: "B", to: "D", weight: 5 },
        { id: "e-C-E", from: "C", to: "E", weight: 8 },
        { id: "e-D-E", from: "D", to: "E", weight: 2 },
        { id: "e-D-F", from: "D", to: "F", weight: 6 },
        { id: "e-E-F", from: "E", to: "F", weight: 3 },
      ],
    },
    defaultStart: "A",
  };
}

/**
 * Checks whether reversing equal-weight tie-breaking produces a different edge set
 * with identical minimum total weight (i.e. multiple valid MSTs exist).
 */
export function hasAlternativeMstTie(graph: UndirectedWeightedGraph): boolean {
  if (graph.edges.length < 2 || graph.vertices.length < 2) return false;
  const nodes = graph.vertices.map((v) => v.id).sort();

  const runKruskalOrder = (edges: GraphEdge[]): string[] => {
    const parent: Record<string, string> = {};
    for (const id of nodes) parent[id] = id;
    const find = (x: string): string => {
      let cur = x;
      while (parent[cur] !== cur) cur = parent[cur];
      return cur;
    };
    const picked: string[] = [];
    for (const e of edges) {
      const ra = find(e.from);
      const rb = find(e.to);
      if (ra !== rb) {
        parent[rb] = ra;
        picked.push(e.id);
      }
    }
    return picked.sort();
  };

  const asc = [...graph.edges].sort(
    (a, b) => a.weight - b.weight || a.id.localeCompare(b.id)
  );
  const revTies = [...graph.edges].sort(
    (a, b) => a.weight - b.weight || b.id.localeCompare(a.id)
  );
  const res1 = runKruskalOrder(asc);
  const res2 = runKruskalOrder(revTies);
  return res1.some((id, i) => id !== res2[i]);
}

function countConnectedComponents(graph: UndirectedWeightedGraph): number {
  const ids = graph.vertices.map((v) => v.id);
  if (ids.length === 0) return 0;
  const parent: Record<string, string> = {};
  for (const id of ids) parent[id] = id;
  const find = (x: string): string => {
    let cur = x;
    while (parent[cur] !== cur) cur = parent[cur];
    return cur;
  };
  for (const e of graph.edges) {
    if (!(e.from in parent) || !(e.to in parent)) continue;
    const ra = find(e.from);
    const rb = find(e.to);
    if (ra !== rb) parent[rb] = ra;
  }
  const roots = new Set(ids.map((id) => find(id)));
  return roots.size;
}

export function buildMstTrace(
  algorithm: MstAlgorithmId,
  graph: UndirectedWeightedGraph,
  startId: string
): MstTraceStep[] {
  const allIds = graph.vertices.map((v) => v.id).sort();
  const totalComponents = countConnectedComponents(graph);
  const isForest = totalComponents > 1;

  if (allIds.length === 0) {
    return [
      {
        codeLine: 0,
        currVertex: null,
        activeEdge: null,
        rejectedEdge: null,
        mstVertices: [],
        mstEdges: [],
        rejectedEdges: [],
        totalWeight: 0,
        pqSnapshot: [],
        sortedEdges: [],
        dsuParents: {},
        dsuSizes: {},
        componentCount: 0,
        isForest: false,
        isComplete: true,
        statusNote: { uz: "Bo'sh graf V = 0", ru: "Пустой граф V = 0", en: "Empty graph V = 0" },
        explanation: {
          uz: "Graf bo'sh (`V = 0`). MST umumiy vazni `0`, qirralar `[]`.",
          ru: "Граф пуст (`V = 0`). Остовное дерево пустое (`0`).",
          en: "Empty graph (`V = 0`). Trivial MST weight `0` with no edges.",
        },
      },
    ];
  }

  const orderedStarts = allIds.includes(startId)
    ? [startId, ...allIds.filter((id) => id !== startId)]
    : allIds;

  if (algorithm === "prim") {
    const adj: Record<string, Array<{ to: string; weight: number }>> = {};
    for (const id of allIds) adj[id] = [];
    for (const e of graph.edges) {
      if (!(e.from in adj) || !(e.to in adj)) continue;
      adj[e.from].push({ to: e.to, weight: e.weight });
      if (e.from !== e.to) adj[e.to].push({ to: e.from, weight: e.weight });
    }
    for (const id of allIds) {
      adj[id].sort((a, b) => a.weight - b.weight || a.to.localeCompare(b.to));
    }

    const steps: MstTraceStep[] = [];
    const inMst = new Set<string>();
    const mstEdges: Array<{ from: string; to: string; weight: number }> = [];
    const rejectedEdges: Array<[string, string]> = [];
    let totalWeight = 0;
    const pq: Array<{ weight: number; from: string; to: string }> = [];

    const snapPrim = (
      codeLine: number,
      currVertex: string | null,
      activeEdge: [string, string] | null,
      rejectedEdge: [string, string] | null,
      explanation: LocalizedText,
      opts?: { isComplete?: boolean; statusNote?: LocalizedText }
    ) => {
      steps.push({
        codeLine,
        currVertex,
        activeEdge,
        rejectedEdge,
        mstVertices: Array.from(inMst),
        mstEdges: [...mstEdges],
        rejectedEdges: [...rejectedEdges],
        totalWeight,
        pqSnapshot: [...pq]
          .sort((a, b) => a.weight - b.weight || a.to.localeCompare(b.to))
          .map((item) => ({ ...item, stale: inMst.has(item.to) })),
        sortedEdges: [],
        dsuParents: {},
        dsuSizes: {},
        componentCount: totalComponents,
        isForest,
        isComplete: opts?.isComplete ?? false,
        statusNote: opts?.statusNote,
        explanation,
      });
    };

    for (const root of orderedStarts) {
      if (inMst.has(root)) continue;
      inMst.add(root);
      pq.length = 0;
      for (const n of adj[root]) {
        pq.push({ weight: n.weight, from: root, to: n.to });
      }

      snapPrim(
        2,
        root,
        null,
        null,
        {
          uz: `${root === orderedStarts[0] ? "Boshlandi" : "Yangi komponenta boshlandi"}: \`${root}\` MST ga qo'shildi, qo'shni qirralar min-heapga solindi.`,
          ru: `${root === orderedStarts[0] ? "Старт Прима" : "Новая компонента"}: \`${root}\` в дереве, исходящие рёбра добавлены в кучу.`,
          en: `${root === orderedStarts[0] ? "Prim started" : "Next component"}: added \`${root}\` to MST and pushed its frontier edges into min-heap.`,
        },
        {
          statusNote: {
            uz: `Ildiz: ${root}`,
            ru: `Корень: ${root}`,
            en: `Seed ${root}`,
          },
        }
      );

      let guard = 0;
      while (pq.length > 0 && guard < 180) {
        guard += 1;
        pq.sort(
          (a, b) =>
            a.weight - b.weight ||
            a.from.localeCompare(b.from) ||
            a.to.localeCompare(b.to)
        );
        const { weight: w, from: u, to: v } = pq.shift()!;

        if (inMst.has(v)) {
          rejectedEdges.push([u, v]);
          snapPrim(
            5,
            v,
            null,
            [u, v],
            {
              uz: `\`${u} -- ${v}\` (vazn ${w}) rad etildi: \`${v}\` allaqachon daraxtda, aks holda sikl hosil bo'lardi!`,
              ru: `Ребро \`${u} -- ${v}\` (вес ${w}) отклонено: \`${v}\` уже в MST (цикл!).`,
              en: `Rejected \`${u} -- ${v}\` (w=${w}): \`${v}\` is already inside MST, so adding it creates a cycle!`,
            },
            {
              statusNote: {
                uz: `Sikl rad: ${u}-${v}`,
                ru: `Цикл: ${u}-${v}`,
                en: `Cycle skip ${u}-${v}`,
              },
            }
          );
          continue;
        }

        inMst.add(v);
        mstEdges.push({ from: u, to: v, weight: w });
        totalWeight += w;

        for (const nxt of adj[v]) {
          if (!inMst.has(nxt.to)) {
            pq.push({ weight: nxt.weight, from: v, to: nxt.to });
          }
        }

        snapPrim(
          6,
          v,
          [u, v],
          null,
          {
            uz: `Eng arzon chekka qirra \`${u} -- ${v}\` (w=${w}) qabul qilindi! \`${v}\` qo'shildi, jami vazn = \`${totalWeight}\`.`,
            ru: `Выбрано лёгкое ребро \`${u} -- ${v}\` (вес ${w})! Вершина \`${v}\` в дереве, сумма = \`${totalWeight}\`.`,
            en: `Selected cheapest frontier edge \`${u} -- ${v}\` (w=${w})! Added \`${v}\` to MST; running total = \`${totalWeight}\`.`,
          },
          {
            statusNote: {
              uz: `+${u}-${v} (w=${w})`,
              ru: `+${u}-${v} (вес=${w})`,
              en: `+${u}-${v} (w=${w})`,
            },
          }
        );
      }
    }

    snapPrim(
      8,
      null,
      null,
      null,
      isForest
        ? {
            uz: `Graf bog'lanmagan (${totalComponents} ta orol): Minimal Qamrovchi O'rmon qurildi (` + "`" + `${mstEdges.length}` + "`" + ` qirra, vazn = \`${totalWeight}\`).`,
            ru: `Граф несвязен (${totalComponents} компонент): построен минимальный остовный лес (${mstEdges.length} рёбер, сумма = \`${totalWeight}\`).`,
            en: `Disconnected graph (${totalComponents} components): built Minimum Spanning Forest with ${mstEdges.length} edges and total weight \`${totalWeight}\`.`,
          }
        : {
            uz: `Minimal qamrovchi daraxt yakunlandi! \`${mstEdges.length}\` ta qirra (\`V - 1\`), minimal umumiy vazn = \`${totalWeight}\`.`,
            ru: `MST завершено! Выбрано \`${mstEdges.length}\` рёбер (\`V - 1\`), минимальная сумма = \`${totalWeight}\`.`,
            en: `MST complete! Connected all ${allIds.length} vertices with \`${mstEdges.length}\` (\`V - 1\`) edges; minimum total weight = \`${totalWeight}\`.`,
          },
      {
        isComplete: true,
        statusNote: {
          uz: `${isForest ? "O'rmon" : "MST"}: ${totalWeight}`,
          ru: `${isForest ? "Лес" : "MST"}: ${totalWeight}`,
          en: `${isForest ? "Forest" : "MST"}: ${totalWeight}`,
        },
      }
    );

    return steps;
  }

  // Kruskal's Algorithm + DSU (Path Compression + Union by Size)
  const parent: Record<string, string> = {};
  const size: Record<string, number> = {};
  for (const id of allIds) {
    parent[id] = id;
    size[id] = 1;
  }

  const find = (x: string): string => {
    if (parent[x] !== x) {
      parent[x] = find(parent[x]);
    }
    return parent[x];
  };

  const sortedRaw = [...graph.edges].sort(
    (a, b) =>
      a.weight - b.weight ||
      a.from.localeCompare(b.from) ||
      a.to.localeCompare(b.to)
  );

  const statuses: Record<string, MstSortedEdgeRow["status"]> = {};
  for (const e of sortedRaw) statuses[e.id] = "pending";

  const steps: MstTraceStep[] = [];
  const mstVertices = new Set<string>();
  const mstEdges: Array<{ from: string; to: string; weight: number }> = [];
  const rejectedEdges: Array<[string, string]> = [];
  let totalWeight = 0;

  const snapKruskal = (
    codeLine: number,
    currVertex: string | null,
    activeEdge: [string, string] | null,
    rejectedEdge: [string, string] | null,
    explanation: LocalizedText,
    opts?: { activeRowId?: string; isComplete?: boolean; statusNote?: LocalizedText }
  ) => {
    const rows: MstSortedEdgeRow[] = sortedRaw.map((e) => ({
      id: e.id,
      from: e.from,
      to: e.to,
      weight: e.weight,
      status: opts?.activeRowId === e.id ? "active" : statuses[e.id],
    }));

    steps.push({
      codeLine,
      currVertex,
      activeEdge,
      rejectedEdge,
      mstVertices: Array.from(mstVertices),
      mstEdges: [...mstEdges],
      rejectedEdges: [...rejectedEdges],
      totalWeight,
      pqSnapshot: [],
      sortedEdges: rows,
      dsuParents: { ...parent },
      dsuSizes: { ...size },
      componentCount: totalComponents,
      isForest,
      isComplete: opts?.isComplete ?? false,
      statusNote: opts?.statusNote,
      explanation,
    });
  };

  snapKruskal(
    0,
    null,
    null,
    null,
    {
      uz: `Barcha ${sortedRaw.length} ta qirra vazni bo'yicha saralandi. Har bir tugun DSU da alohida to'plam sifatida boshlandi.`,
      ru: `Все ${sortedRaw.length} рёбер отсортированы по весу. Каждая вершина стартует как отдельное множество в DSU.`,
      en: `Sorted all ${sortedRaw.length} edges by weight. Initialized ${allIds.length} singleton DSU sets (\`parent[v] = v\`).`,
    },
    { statusNote: { uz: "Qirralar saralandi", ru: "Рёбра отсортированы", en: "Edges sorted" } }
  );

  for (const e of sortedRaw) {
    if (mstEdges.length === allIds.length - 1) break;
    const ra = find(e.from);
    const rb = find(e.to);

    if (ra === rb) {
      statuses[e.id] = "rejected";
      rejectedEdges.push([e.from, e.to]);
      snapKruskal(
        3,
        null,
        null,
        [e.from, e.to],
        {
          uz: `\`${e.from} -- ${e.to}\` (w=${e.weight}): \`find(${e.from}) == find(${e.to}) == ${ra}\` -> SIKL hosil qiladi, rad etildi!`,
          ru: `\`${e.from} -- ${e.to}\` (вес ${e.weight}): \`find(${e.from}) == find(${e.to}) == ${ra}\` -> цикл, отклоняем!`,
          en: `Rejected \`${e.from} -- ${e.to}\` (w=${e.weight}): both share DSU root \`${ra}\` -> cycle!`,
        },
        { statusNote: { uz: `Sikl rad: ${e.from}-${e.to}`, ru: `Цикл: ${e.from}-${e.to}`, en: `Cycle ${e.from}-${e.to}` } }
      );
      continue;
    }

    // Union by size
    let big = ra;
    let small = rb;
    if (size[big] < size[small]) {
      big = rb;
      small = ra;
    }
    parent[small] = big;
    size[big] += size[small];

    statuses[e.id] = "accepted";
    mstVertices.add(e.from);
    mstVertices.add(e.to);
    mstEdges.push({ from: e.from, to: e.to, weight: e.weight });
    totalWeight += e.weight;

    snapKruskal(
      5,
      e.to,
      [e.from, e.to],
      null,
      {
        uz: `\`${e.from} -- ${e.to}\` (w=${e.weight}) qabul qilindi: \`union(${ra}, ${rb})\` -> ildiz \`${big}\` (o'lcham ${size[big]}). Jami = \`${totalWeight}\`.`,
        ru: `Принято \`${e.from} -- ${e.to}\` (вес ${e.weight}): \`union(${ra}, ${rb})\` -> корень \`${big}\`. Сумма = \`${totalWeight}\`.`,
        en: `Accepted \`${e.from} -- ${e.to}\` (w=${e.weight}): merged \`${ra}\` + \`${rb}\` under root \`${big}\` (size ${size[big]}). Total = \`${totalWeight}\`.`,
      },
      { statusNote: { uz: `+${e.from}-${e.to} (w=${e.weight})`, ru: `+${e.from}-${e.to} (вес=${e.weight})`, en: `+${e.from}-${e.to} (w=${e.weight})` } }
    );
  }

  snapKruskal(
    6,
    null,
    null,
    null,
    isForest
      ? {
          uz: `Yakunlandi! Grafda ${totalComponents} komponenta bor -> Minimal Qamrovchi O'rmon: ${mstEdges.length} qirra, vazn = \`${totalWeight}\`.`,
          ru: `Готово! В графе ${totalComponents} компонент -> минимальный остовный лес: ${mstEdges.length} рёбер, сумма = \`${totalWeight}\`.`,
          en: `Complete! Graph has ${totalComponents} disconnected components -> Minimum Spanning Forest uses ${mstEdges.length} edges with total weight \`${totalWeight}\`.`,
        }
      : {
          uz: `Minimal qamrovchi daraxt tayyor! ${mstEdges.length} qirra (\`V - 1\`), eng kam umumiy vazn = \`${totalWeight}\`.`,
          ru: `MST построено! Выбрано ${mstEdges.length} рёбер (\`V - 1\`), минимальная сумма = \`${totalWeight}\`.`,
          en: `MST complete! Selected ${mstEdges.length} (\`V - 1\`) edges for minimum total weight \`${totalWeight}\`.`,
        },
    {
      isComplete: true,
      statusNote: {
        uz: `${isForest ? "O'rmon" : "MST"}: ${totalWeight}`,
        ru: `${isForest ? "Лес" : "MST"}: ${totalWeight}`,
        en: `${isForest ? "Forest" : "MST"}: ${totalWeight}`,
      },
    }
  );

  return steps;
}
