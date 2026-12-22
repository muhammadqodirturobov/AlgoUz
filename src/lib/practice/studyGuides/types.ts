import type { LocalizedText } from "../types";

export interface StudyApproach {
  title: LocalizedText;
  summary: LocalizedText;
  timeComplexity: string;
  spaceComplexity: string;
  complexityNote: LocalizedText;
  code: string;
}

/**
 * Lightweight, modular per-topic learning guide for Practice problems.
 * Kept separate from the 17 animated legacy guides in guides.ts and lazy-loaded
 * per category so client bundles remain small as the catalog scales to 150 problems.
 * Progressive hints live solely in hints.ts (single source of truth).
 */
export interface ProblemStudyGuide {
  slug: string;
  intuition: LocalizedText;
  bruteForce: StudyApproach;
  optimal: StudyApproach;
  edgeCases: LocalizedText[];
  commonMistakes: LocalizedText[];
  relatedSlugs: string[];
}
