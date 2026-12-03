export type InterviewTrackId =
  | "fundamentals"
  | "dsa"
  | "patterns"
  | "oop"
  | "databases"
  | "os"
  | "networks"
  | "systemDesign"
  | "behavioral";

export type InterviewDifficulty = "easy" | "medium" | "hard";

export interface InterviewTrack {
  id: InterviewTrackId;
  difficulty: InterviewDifficulty;
  resourceHref?: string;
}

export const INTERVIEW_TRACKS: InterviewTrack[] = [
  { id: "fundamentals", difficulty: "easy", resourceHref: "/code-viz" },
  { id: "dsa", difficulty: "medium", resourceHref: "/dsa" },
  { id: "patterns", difficulty: "medium", resourceHref: "/practice" },
  { id: "oop", difficulty: "easy" },
  { id: "databases", difficulty: "medium", resourceHref: "/system-design" },
  { id: "os", difficulty: "medium" },
  { id: "networks", difficulty: "medium", resourceHref: "/system-design" },
  { id: "systemDesign", difficulty: "hard", resourceHref: "/system-design" },
  { id: "behavioral", difficulty: "easy" },
];

export interface CodingInterviewSet {
  id: string;
  slugs: string[];
  visualizerHref?: string;
}

export const CODING_INTERVIEW_SETS: CodingInterviewSet[] = [
  {
    id: "arraysStrings",
    slugs: [
      "sum-of-positives",
      "count-vowels",
      "reverse-words-order",
      "merge-overlapping-intervals",
    ],
  },
  {
    id: "hashMaps",
    slugs: ["two-sum-indices", "first-unique-char", "subarray-sum-equals-k"],
  },
  {
    id: "twoPointersSliding",
    slugs: ["is-palindrome-clean", "move-zeros-end", "longest-unique-substring"],
  },
  {
    id: "binarySearch",
    slugs: ["binary-search-index", "lower-bound-insert"],
  },
  {
    id: "stacksQueues",
    slugs: ["valid-brackets"],
  },
  {
    id: "treesGraphs",
    slugs: [],
    visualizerHref: "/dsa?tab=pathfinding#visualizer",
  },
  {
    id: "dp",
    slugs: ["climbing-stairs-ways", "max-subarray-kadane", "coin-change-min"],
  },
];
