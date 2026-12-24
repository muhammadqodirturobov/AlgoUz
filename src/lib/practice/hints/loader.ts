import type { LocalizedText, ProblemCategory } from "../types";

const cache = new Map<ProblemCategory, Record<string, LocalizedText[]>>();

/**
 * Lazy-loads only the requested category's progressive hints chunk so workspace
 * pages never bundle hints for unrelated topics.
 */
export async function loadHintsForProblem(
  category: ProblemCategory,
  slug: string
): Promise<LocalizedText[]> {
  if (cache.has(category)) {
    return cache.get(category)?.[slug] ?? [];
  }

  let map: Record<string, LocalizedText[]>;
  switch (category) {
    case "arrays": {
      const mod = await import("./arrays");
      map = mod.ARRAYS_HINTS;
      break;
    }
    case "strings": {
      const mod = await import("./strings");
      map = mod.STRINGS_HINTS;
      break;
    }
    case "hashing": {
      const mod = await import("./hashing");
      map = mod.HASHING_HINTS;
      break;
    }
    case "twoPointers": {
      const mod = await import("./twoPointers");
      map = mod.TWO_POINTERS_HINTS;
      break;
    }
    case "slidingWindow": {
      const mod = await import("./slidingWindow");
      map = mod.SLIDING_WINDOW_HINTS;
      break;
    }
    case "binarySearch": {
      const mod = await import("./binarySearch");
      map = mod.BINARY_SEARCH_HINTS;
      break;
    }
    case "linkedList": {
      const mod = await import("./linkedList");
      map = mod.LINKED_LIST_HINTS;
      break;
    }
    case "stack": {
      const mod = await import("./stack");
      map = mod.STACK_HINTS;
      break;
    }
    case "dp": {
      const mod = await import("./dp");
      map = mod.DP_HINTS;
      break;
    }
    case "trees": {
      const mod = await import("./trees");
      map = mod.TREES_HINTS;
      break;
    }
    case "heaps": {
      const mod = await import("./heaps");
      map = mod.HEAPS_HINTS;
      break;
    }
    case "graphs": {
      const mod = await import("./graphs");
      map = mod.GRAPHS_HINTS;
      break;
    }
    case "greedyBacktracking": {
      const mod = await import("./greedyBacktracking");
      map = mod.GREEDY_BACKTRACKING_HINTS;
      break;
    }
    default:
      map = {};
  }

  cache.set(category, map);
  return map[slug] ?? [];
}
