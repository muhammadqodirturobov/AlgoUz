import type { LocalizedText } from "../practice/types";
import type { GraphEdge, GraphVertex } from "./graphVisualizerTraces";

export type ShortestPathPresetId =
  | "positive-weighted"
  | "negative-no-cycle"
  | "disconnected"
  | "negative-cycle"
  | "single"
  | "empty";

export type ShortestPathAlgorithmId = "dijkstra" | "bellman-ford";

export interface WeightedGraphData {
  vertices: GraphVertex[];
  edges: GraphEdge[];
}

export interface ShortestPathHeapEntry {
  dist: number;
  vertex: string;
  stale?: boolean;
}

export interface ShortestPathTraceStep {
  codeLine: number;
  currVertex: string | null;
  activeEdge: [string, string] | null;
  distances: Record<string, number | null>; // null represents infinity
  parents: Record<string, string | null>;
  finalizedVertices: string[];
  pqSnapshot: ShortestPathHeapEntry[];
  passNumber: number | null;
  totalPasses: number | null;
  pathVertices: string[];
  pathEdges: Array<[string, string]>;
  dijkstraBlocked: boolean;
  negativeEdgeIds: string[];
  negativeCycleDetected: boolean;
  cycleVertices: string[];
  isComplete: boolean;
  statusNote?: LocalizedText;
  explanation: LocalizedText;
}

export const SHORTEST_PATH_ALGORITHMS: Record<
  ShortestPathAlgorithmId,
  { id: ShortestPathAlgorithmId; codeLines: string[] }
> = {
  dijkstra: {
    id: "dijkstra",
    codeLines: [
      "dist = {v: inf for v in V}; dist[start] = 0",
      "pq = [(0, start)]",
      "while pq:",
      "    d, u = heapq.heappop(pq)",
      "    if d > dist[u]: continue  # stale heap entry",
      "    for v, w in sorted(adj[u]):",
      "        if d + w < dist[v]:",
      "            dist[v] = d + w; parent[v] = u; heapq.heappush(pq, (dist[v], v))",
      "return reconstruct(parent, target)",
    ],
  },
  "bellman-ford": {
    id: "bellman-ford",
    codeLines: [
      "dist = {v: inf for v in V}; dist[start] = 0",
      "for _ in range(len(V) - 1):",
      "    for u, v, w in edges:",
      "        if dist[u] != inf and dist[u] + w < dist[v]:",
      "            dist[v] = dist[u] + w; parent[v] = u",
      "for u, v, w in edges:  # Pass V check",
      "    if dist[u] != inf and dist[u] + w < dist[v]: return 'NEGATIVE_CYCLE'",
      "return reconstruct(parent, target)",
    ],
  },
};

export function buildShortestPathPreset(preset: ShortestPathPresetId): {
  graph: WeightedGraphData;
  defaultDirected: boolean;
  defaultStart: string;
  defaultTarget: string;
} {
  if (preset === "negative-no-cycle") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 95, y: 145 },
          { id: "B", label: "B", x: 245, y: 70 },
          { id: "C", label: "C", x: 245, y: 215 },
          { id: "D", label: "D", x: 410, y: 145 },
          { id: "E", label: "E", x: 525, y: 145 },
        ],
        edges: [
          { id: "e-A-C", from: "A", to: "C", weight: 2 },
          { id: "e-A-B", from: "A", to: "B", weight: 5 },
          { id: "e-B-C", from: "B", to: "C", weight: -6 },
          { id: "e-B-D", from: "B", to: "D", weight: 4 },
          { id: "e-C-D", from: "C", to: "D", weight: 3 },
          { id: "e-D-E", from: "D", to: "E", weight: 2 },
        ],
      },
      defaultDirected: true,
      defaultStart: "A",
      defaultTarget: "E",
    };
  }

  if (preset === "disconnected") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 95, y: 85 },
          { id: "B", label: "B", x: 235, y: 85 },
          { id: "C", label: "C", x: 165, y: 195 },
          { id: "D", label: "D", x: 390, y: 95 },
          { id: "E", label: "E", x: 515, y: 185 },
          { id: "F", label: "F", x: 495, y: 70 },
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 3 },
          { id: "e-B-C", from: "B", to: "C", weight: 4 },
          { id: "e-A-C", from: "A", to: "C", weight: 9 },
          { id: "e-D-E", from: "D", to: "E", weight: 2 },
        ],
      },
      defaultDirected: true,
      defaultStart: "A",
      defaultTarget: "F",
    };
  }

  if (preset === "negative-cycle") {
    return {
      graph: {
        vertices: [
          { id: "A", label: "A", x: 95, y: 145 },
          { id: "B", label: "B", x: 230, y: 75 },
          { id: "C", label: "C", x: 375, y: 75 },
          { id: "D", label: "D", x: 300, y: 215 },
          { id: "E", label: "E", x: 515, y: 115 },
        ],
        edges: [
          { id: "e-A-B", from: "A", to: "B", weight: 2 },
          { id: "e-B-C", from: "B", to: "C", weight: 3 },
          { id: "e-C-D", from: "C", to: "D", weight: -7 },
          { id: "e-D-B", from: "D", to: "B", weight: 1 }, // Cycle sum: 3 - 7 + 1 = -3
          { id: "e-C-E", from: "C", to: "E", weight: 4 },
        ],
      },
      defaultDirected: true,
      defaultStart: "A",
      defaultTarget: "E",
    };
  }

  if (preset === "single") {
    return {
      graph: {
        vertices: [{ id: "A", label: "A", x: 300, y: 140 }],
        edges: [],
      },
      defaultDirected: true,
      defaultStart: "A",
      defaultTarget: "A",
    };
  }

  if (preset === "empty") {
    return {
      graph: { vertices: [], edges: [] },
      defaultDirected: true,
      defaultStart: "",
      defaultTarget: "",
    };
  }

  // Default "positive-weighted":
  // Includes stale heap push (A->B:4 then C->B:1 = 3) AND equal-cost optimal paths A->F = 8
  return {
    graph: {
      vertices: [
        { id: "A", label: "A", x: 85, y: 140 },
        { id: "B", label: "B", x: 235, y: 70 },
        { id: "C", label: "C", x: 235, y: 210 },
        { id: "D", label: "D", x: 390, y: 70 },
        { id: "E", label: "E", x: 390, y: 210 },
        { id: "F", label: "F", x: 525, y: 140 },
      ],
      edges: [
        { id: "e-A-B", from: "A", to: "B", weight: 4 },
        { id: "e-A-C", from: "A", to: "C", weight: 2 },
        { id: "e-C-B", from: "C", to: "B", weight: 1 },
        { id: "e-B-D", from: "B", to: "D", weight: 3 },
        { id: "e-C-E", from: "C", to: "E", weight: 5 },
        { id: "e-D-F", from: "D", to: "F", weight: 2 }, // A->C->B->D->F = 2+1+3+2 = 8
        { id: "e-E-F", from: "E", to: "F", weight: 1 }, // A->C->E->F    = 2+5+1   = 8 (equal cost tie!)
      ],
    },
    defaultDirected: true,
    defaultStart: "A",
    defaultTarget: "F",
  };
}

function reconstructPathFromParent(
  parent: Record<string, string | null>,
  dist: Record<string, number | null>,
  startId: string,
  targetId: string
): { pathVertices: string[]; pathEdges: Array<[string, string]> } {
  if (!startId || !targetId || dist[targetId] === null || dist[targetId] === undefined) {
    return { pathVertices: [], pathEdges: [] };
  }
  const pathVertices: string[] = [];
  const seen = new Set<string>();
  let curr: string | null = targetId;
  while (curr !== null && !seen.has(curr)) {
    seen.add(curr);
    pathVertices.push(curr);
    if (curr === startId) break;
    curr = parent[curr] ?? null;
  }
  pathVertices.reverse();
  if (pathVertices[0] !== startId) {
    return { pathVertices: [], pathEdges: [] };
  }
  const pathEdges: Array<[string, string]> = [];
  for (let i = 0; i < pathVertices.length - 1; i++) {
    pathEdges.push([pathVertices[i], pathVertices[i + 1]]);
  }
  return { pathVertices, pathEdges };
}

function buildExpandedDirectedEdges(
  graph: WeightedGraphData,
  isDirected: boolean
): Array<{ from: string; to: string; weight: number }> {
  const out: Array<{ from: string; to: string; weight: number }> = [];
  for (const e of graph.edges) {
    out.push({ from: e.from, to: e.to, weight: e.weight });
    if (!isDirected && e.from !== e.to) {
      out.push({ from: e.to, to: e.from, weight: e.weight });
    }
  }
  return out;
}

export function buildShortestPathTrace(
  algorithm: ShortestPathAlgorithmId,
  graph: WeightedGraphData,
  isDirected: boolean,
  startId: string,
  targetId: string
): ShortestPathTraceStep[] {
  const allIds = graph.vertices.map((v) => v.id).sort();
  if (allIds.length === 0) {
    return [
      {
        codeLine: 0,
        currVertex: null,
        activeEdge: null,
        distances: {},
        parents: {},
        finalizedVertices: [],
        pqSnapshot: [],
        passNumber: null,
        totalPasses: null,
        pathVertices: [],
        pathEdges: [],
        dijkstraBlocked: false,
        negativeEdgeIds: [],
        negativeCycleDetected: false,
        cycleVertices: [],
        isComplete: true,
        statusNote: {
          uz: "Bo'sh graf V = 0",
          ru: "Пустой граф V = 0",
          en: "Empty graph V = 0",
        },
        explanation: {
          uz: "Graf bo'sh (`V = 0`). Yo'l hisoblash uchun avval tugun va qirralar qo'shing.",
          ru: "Граф пуст (`V = 0`). Добавьте вершины и рёбра для поиска пути.",
          en: "Empty graph (`V = 0`). Add vertices or load a preset to trace shortest paths.",
        },
      },
    ];
  }

  const start = allIds.includes(startId) ? startId : allIds[0];
  const target = allIds.includes(targetId) ? targetId : allIds[allIds.length - 1];

  const initDist: Record<string, number | null> = {};
  const initParent: Record<string, string | null> = {};
  for (const id of allIds) {
    initDist[id] = id === start ? 0 : null;
    initParent[id] = null;
  }

  const negEdges = graph.edges.filter((e) => e.weight < 0);

  // Guard: refuse misleading Dijkstra trace whenever any edge weight < 0
  if (algorithm === "dijkstra" && negEdges.length > 0) {
    return [
      {
        codeLine: 6,
        currVertex: null,
        activeEdge: [negEdges[0].from, negEdges[0].to],
        distances: { ...initDist },
        parents: { ...initParent },
        finalizedVertices: [],
        pqSnapshot: [],
        passNumber: null,
        totalPasses: null,
        pathVertices: [],
        pathEdges: [],
        dijkstraBlocked: true,
        negativeEdgeIds: negEdges.map((e) => e.id),
        negativeCycleDetected: false,
        cycleVertices: [],
        isComplete: true,
        statusNote: {
          uz: `Manfiy qirra (${negEdges[0].from}->${negEdges[0].to}: ${negEdges[0].weight}) Dijkstra uchun yaroqsiz`,
          ru: `Ребро ${negEdges[0].from}->${negEdges[0].to} (${negEdges[0].weight}) ломает Дейкстру`,
          en: `Dijkstra blocked: negative edge (${negEdges[0].weight})`,
        },
        explanation: {
          uz: `Dijkstra bloklandi! Grafda manfiy vaznli qirra bor (${negEdges
            .map((e) => `${e.from}->${e.to}: ${e.weight}`)
            .join(", ")}). Dijkstra bir marta yakunlagan tugun keyinchalik arzonlasha olmaydi deb faraz qiladi — to'g'ri yechim uchun Bellman-Ford ga o'ting!`,
          ru: `Дейкстра заблокирована! В графе есть отрицательные веса (${negEdges
            .map((e) => `${e.from}->${e.to}: ${e.weight}`)
            .join(", ")}). Жадное закрытие вершин в Дейкстре здесь даёт неверный ответ — переключитесь на Беллмана — Форда!`,
          en: `Dijkstra refused to run on this graph because negative weights exist (${negEdges
            .map((e) => `${e.from}->${e.to}: ${e.weight}`)
            .join(", ")}). Negative edges break Dijkstra's greedy finality assumption — switch to Bellman-Ford!`,
        },
      },
    ];
  }

  const directedEdges = buildExpandedDirectedEdges(graph, isDirected);

  if (algorithm === "dijkstra") {
    const adj: Record<string, Array<{ to: string; weight: number }>> = {};
    for (const id of allIds) adj[id] = [];
    for (const e of directedEdges) {
      adj[e.from]?.push({ to: e.to, weight: e.weight });
    }
    for (const id of allIds) {
      adj[id].sort((a, b) => a.to.localeCompare(b.to));
    }

    const steps: ShortestPathTraceStep[] = [];
    const dist = { ...initDist };
    const parent = { ...initParent };
    const finalized: string[] = [];
    const pq: Array<{ dist: number; vertex: string }> = [{ dist: 0, vertex: start }];

    const snapD = (
      codeLine: number,
      currVertex: string | null,
      activeEdge: [string, string] | null,
      explanation: LocalizedText,
      opts?: {
        isComplete?: boolean;
        pathVertices?: string[];
        pathEdges?: Array<[string, string]>;
        statusNote?: LocalizedText;
        pqOverlay?: ShortestPathHeapEntry[];
      }
    ) => {
      steps.push({
        codeLine,
        currVertex,
        activeEdge,
        distances: { ...dist },
        parents: { ...parent },
        finalizedVertices: [...finalized],
        pqSnapshot:
          opts?.pqOverlay ??
          [...pq]
            .sort((a, b) => a.dist - b.dist || a.vertex.localeCompare(b.vertex))
            .map((e) => ({
              dist: e.dist,
              vertex: e.vertex,
              stale: dist[e.vertex] !== null && e.dist > dist[e.vertex]!,
            })),
        passNumber: null,
        totalPasses: null,
        pathVertices: opts?.pathVertices ?? [],
        pathEdges: opts?.pathEdges ?? [],
        dijkstraBlocked: false,
        negativeEdgeIds: [],
        negativeCycleDetected: false,
        cycleVertices: [],
        isComplete: opts?.isComplete ?? false,
        statusNote: opts?.statusNote,
        explanation,
      });
    };

    snapD(
      1,
      start,
      null,
      {
        uz: `Boshlandi: \`dist[${start}] = 0\`, boshqa tugunlar \`∞\`. Min-heapga \`(0, ${start})\` qo'shildi.`,
        ru: `Старт: \`dist[${start}] = 0\`, остальные \`∞\`. В кучу добавлена пара \`(0, ${start})\`.`,
        en: `Initialized \`dist[${start}] = 0\` and all others to \`∞\`. Min-heap starts with \`(0, ${start})\`.`,
      },
      { statusNote: { uz: `Boshlash: ${start}`, ru: `Старт: ${start}`, en: `Init: ${start}` } }
    );

    let guard = 0;
    while (pq.length > 0 && guard < 180) {
      guard += 1;
      pq.sort((a, b) => a.dist - b.dist || a.vertex.localeCompare(b.vertex));
      const { dist: d, vertex: u } = pq.shift()!;

      if (dist[u] !== null && d > dist[u]!) {
        snapD(
          4,
          u,
          null,
          {
            uz: `Eskirgan yozuv \`(${d}, ${u})\` chiqdi, chunki \`${d} > dist[${u}] (${dist[u]})\` -> tashlab yuborildi.`,
            ru: `Устаревшая запись \`(${d}, ${u})\` отброшена: \`${d} > dist[${u}] (${dist[u]})\`.`,
            en: `Skipped stale heap entry \`(${d}, ${u})\` since \`${d} > dist[${u}] (${dist[u]})\`.`,
          },
          { statusNote: { uz: `Eskirgan (${d}, ${u})`, ru: `Устарело (${d}, ${u})`, en: `Skip stale (${d}, ${u})` } }
        );
        continue;
      }

      if (!finalized.includes(u)) finalized.push(u);

      if (u === target) {
        const rec = reconstructPathFromParent(parent, dist, start, target);
        snapD(
          8,
          u,
          null,
          {
            uz: `Maqsad \`${target}\` eng kichik qiymat (\`${d}\`) bilan chiqdi va yakunlandi! Eng qisqa yo'l: [${rec.pathVertices.join(" -> ")}].`,
            ru: `Цель \`${target}\` извлечена с минимальной ценой \`${d}\`! Маршрут: [${rec.pathVertices.join(" -> ")}].`,
            en: `Popped target \`${target}\` with optimal distance \`${d}\`! Shortest path: [${rec.pathVertices.join(" -> ")}].`,
          },
          {
            isComplete: true,
            pathVertices: rec.pathVertices,
            pathEdges: rec.pathEdges,
            statusNote: {
              uz: `Yo'l: ${rec.pathVertices.join("->")} (${d})`,
              ru: `Путь: ${rec.pathVertices.join("->")} (${d})`,
              en: `Path: ${rec.pathVertices.join("->")} (${d})`,
            },
          }
        );
        return steps;
      }

      snapD(
        3,
        u,
        null,
        {
          uz: `Min-heapdan \`(${d}, ${u})\` olindi — \`dist[${u}] = ${d}\` endi yakuniy.`,
          ru: `Извлечена пара \`(${d}, ${u})\` — значение \`dist[${u}] = ${d}\` зафиксировано.`,
          en: `Popped minimum \`(${d}, ${u})\` — \`dist[${u}] = ${d}\` is now finalized.`,
        },
        { statusNote: { uz: `Yakunlandi: ${u}=${d}`, ru: `Закрыта: ${u}=${d}`, en: `Lock ${u}=${d}` } }
      );

      for (const edge of adj[u] ?? []) {
        const cand = d + edge.weight;
        const prevD = dist[edge.to];
        if (prevD === null || cand < prevD) {
          dist[edge.to] = cand;
          parent[edge.to] = u;
          pq.push({ dist: cand, vertex: edge.to });
          snapD(
            7,
            u,
            [u, edge.to],
            {
              uz: `\`${u} -> ${edge.to}\` (vazn ${edge.weight}): \`${d} + ${edge.weight} = ${cand} < ${prevD ?? "∞"}\`. Yangilandi va \`(${cand}, ${edge.to})\` heapga qo'shildi.`,
              ru: `Релаксация \`${u} -> ${edge.to}\` (вес ${edge.weight}): \`${d} + ${edge.weight} = ${cand} < ${prevD ?? "∞"}\`. Обновлено и добавлено в кучу.`,
              en: `Relaxed \`${u} -> ${edge.to}\` (w=${edge.weight}): \`${d} + ${edge.weight} = ${cand} < ${prevD ?? "∞"}\`. Updated \`dist[${edge.to}]\`, \`parent[${edge.to}] = ${u}\`, pushed \`(${cand}, ${edge.to})\`.`,
            },
            {
              statusNote: {
                uz: `Yumshatish ${u}->${edge.to}=${cand}`,
                ru: `Релаксация ${u}->${edge.to}=${cand}`,
                en: `Relax ${edge.to}=${cand}`,
              },
            }
          );
        }
      }
    }

    const rec = reconstructPathFromParent(parent, dist, start, target);
    const reachable = dist[target] !== null;
    snapD(
      8,
      null,
      null,
      reachable
        ? {
            uz: `Yakunlandi! \`${start} -> ${target}\` eng qisqa masofa = \`${dist[target]}\` (${rec.pathVertices.join(" -> ")}).`,
            ru: `Готово! Кратчайшее расстояние \`${start} -> ${target}\` = \`${dist[target]}\` (${rec.pathVertices.join(" -> ")}).`,
            en: `Completed! Shortest distance \`${start} -> ${target}\` = \`${dist[target]}\` (${rec.pathVertices.join(" -> ")}).`,
          }
        : {
            uz: `\`${target}\` ga \`${start}\` dan yetib bo'lmaydi (\`dist[${target}] = ∞\`).`,
            ru: `Вершина \`${target}\` недостижима из \`${start}\` (\`dist[${target}] = ∞\`).`,
            en: `Target \`${target}\` is unreachable from \`${start}\` (\`dist[${target}] = ∞\`).`,
          },
      {
        isComplete: true,
        pathVertices: rec.pathVertices,
        pathEdges: rec.pathEdges,
        statusNote: reachable
          ? { uz: `Masofa: ${dist[target]}`, ru: `Длина: ${dist[target]}`, en: `Dist: ${dist[target]}` }
          : { uz: `Yetib bo'lmaydi (∞)`, ru: `Недостижимо (∞)`, en: `Unreachable (∞)` },
      }
    );

    return steps;
  }

  // Bellman-Ford Algorithm
  const steps: ShortestPathTraceStep[] = [];
  const dist = { ...initDist };
  const parent = { ...initParent };
  const maxPasses = Math.max(0, allIds.length - 1);

  const snapBf = (
    codeLine: number,
    currVertex: string | null,
    activeEdge: [string, string] | null,
    passNumber: number | null,
    explanation: LocalizedText,
    opts?: {
      isComplete?: boolean;
      pathVertices?: string[];
      pathEdges?: Array<[string, string]>;
      negativeCycleDetected?: boolean;
      cycleVertices?: string[];
      statusNote?: LocalizedText;
    }
  ) => {
    steps.push({
      codeLine,
      currVertex,
      activeEdge,
      distances: { ...dist },
      parents: { ...parent },
      finalizedVertices: allIds.filter((id) => dist[id] !== null && !opts?.negativeCycleDetected),
      pqSnapshot: [],
      passNumber,
      totalPasses: allIds.length,
      pathVertices: opts?.pathVertices ?? [],
      pathEdges: opts?.pathEdges ?? [],
      dijkstraBlocked: false,
      negativeEdgeIds: negEdges.map((e) => e.id),
      negativeCycleDetected: opts?.negativeCycleDetected ?? false,
      cycleVertices: opts?.cycleVertices ?? [],
      isComplete: opts?.isComplete ?? false,
      statusNote: opts?.statusNote,
      explanation,
    });
  };

  snapBf(
    0,
    start,
    null,
    0,
    {
      uz: `Bellman-Ford boshlandi: \`dist[${start}] = 0\`, jami \`${maxPasses}\` ta yumshatish yurishi va \`${allIds.length}\`-sikl tekshiruvi bajariladi.`,
      ru: `Беллман — Форд запущен: \`dist[${start}] = 0\`, проходов релаксации: \`${maxPasses}\`, проверка цикла на проходе \`${allIds.length}\`.`,
      en: `Bellman-Ford started: \`dist[${start}] = 0\`, up to \`${maxPasses}\` edge-relaxation passes plus Pass \`${allIds.length}\` cycle check.`,
    },
    { statusNote: { uz: `0 / ${maxPasses}-yurish`, ru: `Проход 0 / ${maxPasses}`, en: `Pass 0 / ${maxPasses}` } }
  );

  for (let pass = 1; pass <= maxPasses; pass++) {
    let changedInPass = false;
    for (const e of directedEdges) {
      const du = dist[e.from];
      if (du === null) continue;
      const cand = du + e.weight;
      const dv = dist[e.to];
      if (dv === null || cand < dv) {
        dist[e.to] = cand;
        parent[e.to] = e.from;
        changedInPass = true;
        snapBf(
          4,
          e.to,
          [e.from, e.to],
          pass,
          {
            uz: `${pass}-yurish: \`${e.from} -> ${e.to}\` (w=${e.weight}): \`${du} + (${e.weight}) = ${cand} < ${dv ?? "∞"}\` -> \`dist[${e.to}] = ${cand}\`.`,
            ru: `Проход ${pass}: \`${e.from} -> ${e.to}\` (вес ${e.weight}): \`${du} + (${e.weight}) = ${cand} < ${dv ?? "∞"}\` -> \`dist[${e.to}] = ${cand}\`.`,
            en: `Pass ${pass}: relaxed \`${e.from} -> ${e.to}\` (w=${e.weight}): \`${du} + (${e.weight}) = ${cand} < ${dv ?? "∞"}\` -> \`dist[${e.to}] = ${cand}\`, \`parent[${e.to}] = ${e.from}\`.`,
          },
          {
            statusNote: {
              uz: `${pass}-yurish: ${e.to}=${cand}`,
              ru: `Проход ${pass}: ${e.to}=${cand}`,
              en: `Pass ${pass}: ${e.to}=${cand}`,
            },
          }
        );
      }
    }

    if (!changedInPass) {
      snapBf(
        1,
        null,
        null,
        pass,
        {
          uz: `${pass}-yurishda birorta qirra yaxshilanmadi -> masofalar to'liq barqarorlashdi (erta to'xtash).`,
          ru: `На проходе ${pass} ни одно ребро не улучшилось -> расстояния стабилизировались (досрочный выход).`,
          en: `Pass ${pass} produced zero relaxations — all shortest distances have converged (early exit).`,
        },
        { statusNote: { uz: `${pass}-yurish: barqaror`, ru: `Проход ${pass}: готово`, en: `Pass ${pass}: converged` } }
      );
      break;
    }
  }

  // Pass V negative cycle verification
  for (const e of directedEdges) {
    const du = dist[e.from];
    if (du === null) continue;
    const cand = du + e.weight;
    const dv = dist[e.to];
    if (dv === null || cand < dv) {
      // Trace parent chain backward to recover involved cycle vertices cleanly
      let probe: string | null = e.from;
      for (let k = 0; k < allIds.length && probe; k++) {
        probe = parent[probe] ?? null;
      }
      const cycleSet: string[] = [];
      let cur = probe ?? e.from;
      for (let k = 0; k < allIds.length; k++) {
        if (cycleSet.includes(cur)) break;
        cycleSet.push(cur);
        cur = parent[cur] ?? cur;
      }
      if (!cycleSet.includes(e.to)) cycleSet.push(e.to);

      snapBf(
        6,
        e.to,
        [e.from, e.to],
        allIds.length,
        {
          uz: `MANFIY SIKL ANIQLANDI! Pass V (${allIds.length}-yurish) da \`${e.from} -> ${e.to}\` yana kamaydi (${du} + (${e.weight}) = ${cand} < ${dv}). Qiymatlar \`-∞\` ga tushib ketadi!`,
          ru: `ОБНАРУЖЕН ОТРИЦАТЕЛЬНЫЙ ЦИКЛ! На V-м проходе (${allIds.length}) ребро \`${e.from} -> ${e.to}\` снова улучшилось (${cand} < ${dv}). Стоимость уходит в \`-∞\`!`,
          en: `NEGATIVE CYCLE DETECTED! On Pass V (${allIds.length}), edge \`${e.from} -> ${e.to}\` still drops distance (${cand} < ${dv}) — finite shortest path is undefined (\`-∞\`).`,
        },
        {
          isComplete: true,
          negativeCycleDetected: true,
          cycleVertices: cycleSet,
          statusNote: {
            uz: `Manfiy sikl (${e.from}->${e.to})`,
            ru: `Отрицательный цикл (${e.from}->${e.to})`,
            en: `Negative cycle (${e.from}->${e.to})`,
          },
        }
      );
      return steps;
    }
  }

  const rec = reconstructPathFromParent(parent, dist, start, target);
  const reachable = dist[target] !== null;
  snapBf(
    7,
    null,
    null,
    allIds.length,
    reachable
      ? {
          uz: `Pass V toza o'tdi (manfiy sikl yo'q). \`${start} -> ${target}\` eng qisqa masofa = \`${dist[target]}\` (${rec.pathVertices.join(" -> ")}).`,
          ru: `V-й проход прошёл без улучшений (отрицательных циклов нет). \`${start} -> ${target}\` = \`${dist[target]}\` (${rec.pathVertices.join(" -> ")}).`,
          en: `Pass V clean (zero negative cycles). Shortest distance \`${start} -> ${target}\` = \`${dist[target]}\` (${rec.pathVertices.join(" -> ")}).`,
        }
      : {
          uz: `Manfiy sikl yo'q, lekin \`${target}\` ga \`${start}\` dan yo'l mavjud emas (\`∞\`).`,
          ru: `Отрицательных циклов нет, но вершина \`${target}\` недостижима из \`${start}\` (\`∞\`).`,
          en: `No negative cycles, but \`${target}\` is unreachable from \`${start}\` (\`dist = ∞\`).`,
        },
    {
      isComplete: true,
      pathVertices: rec.pathVertices,
      pathEdges: rec.pathEdges,
      statusNote: reachable
        ? { uz: `Yo'l: ${rec.pathVertices.join("->")} (${dist[target]})`, ru: `Путь: ${rec.pathVertices.join("->")} (${dist[target]})`, en: `Path: ${rec.pathVertices.join("->")} (${dist[target]})` }
        : { uz: `Yetib bo'lmaydi (∞)`, ru: `Недостижимо (∞)`, en: `Unreachable (∞)` },
    }
  );

  return steps;
}
