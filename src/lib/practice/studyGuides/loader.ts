import type { ProblemCategory } from "../types";
import type { ProblemStudyGuide } from "./types";

const cache = new Map<ProblemCategory, Record<string, ProblemStudyGuide>>();

/**
 * Lazy-loads only the requested category's study guides chunk so workspace pages
 * never bundle learning explanations for unrelated topics.
 */
export async function loadStudyGuideForProblem(
  category: ProblemCategory,
  slug: string
): Promise<ProblemStudyGuide | undefined> {
  if (cache.has(category)) {
    return cache.get(category)?.[slug];
  }

  let map: Record<string, ProblemStudyGuide> | null = null;
  switch (category) {
    case "arrays": {
      const mod = await import("./arrays");
      map = mod.ARRAYS_STUDY_GUIDES;
      break;
    }
    case "strings": {
      const mod = await import("./strings");
      map = mod.STRINGS_STUDY_GUIDES;
      break;
    }
    case "hashing": {
      const mod = await import("./hashing");
      map = mod.HASHING_STUDY_GUIDES;
      break;
    }
    case "twoPointers": {
      const mod = await import("./twoPointers");
      map = mod.TWO_POINTERS_STUDY_GUIDES;
      break;
    }
    case "slidingWindow": {
      const mod = await import("./slidingWindow");
      map = mod.SLIDING_WINDOW_STUDY_GUIDES;
      break;
    }
    case "binarySearch": {
      const mod = await import("./binarySearch");
      map = mod.BINARY_SEARCH_STUDY_GUIDES;
      break;
    }
    case "stack": {
      const mod = await import("./stack");
      map = mod.STACK_STUDY_GUIDES;
      break;
    }
    case "linkedList": {
      const mod = await import("./linkedList");
      map = mod.LINKED_LIST_STUDY_GUIDES;
      break;
    }
    case "trees": {
      const mod = await import("./trees");
      map = mod.TREES_STUDY_GUIDES;
      break;
    }
    case "heaps": {
      const mod = await import("./heaps");
      map = mod.HEAPS_STUDY_GUIDES;
      break;
    }
    case "graphs": {
      const mod = await import("./graphs");
      map = mod.GRAPHS_STUDY_GUIDES;
      break;
    }
    case "greedyBacktracking": {
      const mod = await import("./greedyBacktracking");
      map = mod.GREEDY_BACKTRACKING_STUDY_GUIDES;
      break;
    }
    case "dp": {
      const mod = await import("./dp");
      map = mod.DP_STUDY_GUIDES;
      break;
    }
    default:
      map = {};
  }

  cache.set(category, map);
  return map[slug];
}

export function hasStudyGuideCategory(category: ProblemCategory): boolean {
  return (
    category === "arrays" ||
    category === "strings" ||
    category === "hashing" ||
    category === "twoPointers" ||
    category === "slidingWindow" ||
    category === "binarySearch" ||
    category === "stack" ||
    category === "linkedList" ||
    category === "trees" ||
    category === "heaps" ||
    category === "graphs" ||
    category === "greedyBacktracking" ||
    category === "dp"
  );
}
