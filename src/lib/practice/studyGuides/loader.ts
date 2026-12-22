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
    default:
      map = {};
  }

  cache.set(category, map);
  return map[slug];
}

export function hasStudyGuideCategory(category: ProblemCategory): boolean {
  return (
    category === "arrays" || category === "strings" || category === "hashing"
  );
}
