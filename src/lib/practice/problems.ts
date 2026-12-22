import type { PracticeProblem } from "./types";
import { ARRAYS_PROBLEMS } from "./problems/arrays";
import { STRINGS_PROBLEMS } from "./problems/strings";
import { TWO_POINTERS_PROBLEMS } from "./problems/twoPointers";
import { SLIDING_WINDOW_PROBLEMS } from "./problems/slidingWindow";
import { BINARY_SEARCH_PROBLEMS } from "./problems/binarySearch";
import { STACKS_QUEUES_PROBLEMS } from "./problems/stacksQueues";
import { LINKED_LISTS_PROBLEMS } from "./problems/linkedLists";
import { HASHING_PROBLEMS } from "./problems/hashing";
import { TREES_PROBLEMS } from "./problems/trees";
import { HEAPS_PROBLEMS } from "./problems/heaps";
import { GRAPHS_PROBLEMS } from "./problems/graphs";
import { GREEDY_BACKTRACKING_PROBLEMS } from "./problems/greedyBacktracking";
import { DP_PROBLEMS } from "./problems/dp";

export const PRACTICE_PROBLEMS: PracticeProblem[] = [
  ...ARRAYS_PROBLEMS,
  ...STRINGS_PROBLEMS,
  ...TWO_POINTERS_PROBLEMS,
  ...SLIDING_WINDOW_PROBLEMS,
  ...BINARY_SEARCH_PROBLEMS,
  ...STACKS_QUEUES_PROBLEMS,
  ...LINKED_LISTS_PROBLEMS,
  ...HASHING_PROBLEMS,
  ...TREES_PROBLEMS,
  ...HEAPS_PROBLEMS,
  ...GRAPHS_PROBLEMS,
  ...GREEDY_BACKTRACKING_PROBLEMS,
  ...DP_PROBLEMS,
].sort((a, b) => a.id - b.id);

export function getProblemBySlug(slug: string): PracticeProblem | undefined {
  return PRACTICE_PROBLEMS.find((p) => p.slug === slug);
}
