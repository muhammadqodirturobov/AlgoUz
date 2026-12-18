export type RoadmapStageId =
  | "foundations"
  | "linear"
  | "trees"
  | "graphs"
  | "techniques";

export type TopicDifficulty = "beginner" | "intermediate" | "advanced";

export type TopicStatus = "completed" | "in_progress" | "not_started";

export interface RoadmapTopic {
  id: string;
  stage: RoadmapStageId;
  difficulty: TopicDifficulty;
  estimatedMinutes: number;
  lessonHref?: string;
  lessonSlug?: string;
  visualizerHref?: string;
  practiceSlugs: string[];
  isPlanned: boolean;
}

export interface RoadmapStage {
  id: RoadmapStageId;
  order: number;
  topics: RoadmapTopic[];
}

export const DSA_ROADMAP: RoadmapStage[] = [
  {
    id: "foundations",
    order: 1,
    topics: [
      {
        id: "big-o-notation",
        stage: "foundations",
        difficulty: "beginner",
        estimatedMinutes: 30,
        lessonHref: "/dsa/lessons/big-o-notation",
        lessonSlug: "big-o-notation",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "arrays",
        stage: "foundations",
        difficulty: "beginner",
        estimatedMinutes: 30,
        visualizerHref: "/code-viz",
        practiceSlugs: ["sum-of-positives", "merge-overlapping-intervals"],
        isPlanned: false,
      },
      {
        id: "strings",
        stage: "foundations",
        difficulty: "beginner",
        estimatedMinutes: 25,
        practiceSlugs: ["count-vowels", "reverse-words-order"],
        isPlanned: false,
      },
      {
        id: "hash-tables",
        stage: "foundations",
        difficulty: "beginner",
        estimatedMinutes: 35,
        practiceSlugs: [
          "two-sum-indices",
          "first-unique-char",
          "subarray-sum-equals-k",
        ],
        isPlanned: false,
      },
      {
        id: "two-pointers",
        stage: "foundations",
        difficulty: "intermediate",
        estimatedMinutes: 35,
        practiceSlugs: ["is-palindrome-clean", "move-zeros-end"],
        isPlanned: false,
      },
      {
        id: "sliding-window",
        stage: "foundations",
        difficulty: "intermediate",
        estimatedMinutes: 40,
        practiceSlugs: ["longest-unique-substring"],
        isPlanned: false,
      },
    ],
  },
  {
    id: "linear",
    order: 2,
    topics: [
      {
        id: "linked-lists",
        stage: "linear",
        difficulty: "beginner",
        estimatedMinutes: 40,
        lessonHref: "/dsa/linked-lists",
        lessonSlug: "linked-lists",
        practiceSlugs: ["reverse-linked-list"],
        isPlanned: false,
      },
      {
        id: "stacks",
        stage: "linear",
        difficulty: "beginner",
        estimatedMinutes: 30,
        practiceSlugs: ["valid-brackets"],
        isPlanned: false,
      },
      {
        id: "queues",
        stage: "linear",
        difficulty: "beginner",
        estimatedMinutes: 45,
        lessonHref: "/dsa/lessons/queues-deques",
        lessonSlug: "queues-deques",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "binary-search",
        stage: "linear",
        difficulty: "beginner",
        estimatedMinutes: 35,
        visualizerHref: "/code-viz",
        practiceSlugs: ["binary-search-index", "lower-bound-insert"],
        isPlanned: false,
      },
    ],
  },
  {
    id: "trees",
    order: 3,
    topics: [
      {
        id: "binary-trees",
        stage: "trees",
        difficulty: "intermediate",
        estimatedMinutes: 50,
        lessonHref: "/dsa/lessons/binary-trees",
        lessonSlug: "binary-trees",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "binary-search-trees",
        stage: "trees",
        difficulty: "intermediate",
        estimatedMinutes: 50,
        lessonHref: "/dsa/lessons/binary-trees#bst",
        lessonSlug: "binary-trees",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "tree-traversals",
        stage: "trees",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        lessonHref: "/dsa/lessons/binary-trees#traversals",
        lessonSlug: "binary-trees",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "heaps-priority-queues",
        stage: "trees",
        difficulty: "intermediate",
        estimatedMinutes: 50,
        lessonHref: "/dsa/lessons/heaps-priority-queues",
        lessonSlug: "heaps-priority-queues",
        practiceSlugs: [],
        isPlanned: false,
      },
    ],
  },
  {
    id: "graphs",
    order: 4,
    topics: [
      {
        id: "graph-representation",
        stage: "graphs",
        difficulty: "intermediate",
        estimatedMinutes: 50,
        lessonHref: "/dsa/lessons/graphs-foundations",
        lessonSlug: "graphs-foundations",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "bfs",
        stage: "graphs",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        lessonHref: "/dsa/lessons/graphs-foundations#traversals",
        lessonSlug: "graphs-foundations",
        visualizerHref: "/dsa?tab=pathfinding#visualizer",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "dfs",
        stage: "graphs",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        lessonHref: "/dsa/lessons/graphs-foundations#traversals",
        lessonSlug: "graphs-foundations",
        visualizerHref: "/dsa?tab=pathfinding#visualizer",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "topological-sorting",
        stage: "graphs",
        difficulty: "advanced",
        estimatedMinutes: 55,
        lessonHref: "/dsa/lessons/topological-sorting",
        lessonSlug: "topological-sorting",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "shortest-paths",
        stage: "graphs",
        difficulty: "advanced",
        estimatedMinutes: 60,
        lessonHref: "/dsa/lessons/shortest-paths",
        lessonSlug: "shortest-paths",
        visualizerHref: "/dsa?tab=pathfinding#visualizer",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "minimum-spanning-trees",
        stage: "graphs",
        difficulty: "advanced",
        estimatedMinutes: 60,
        lessonHref: "/dsa/lessons/minimum-spanning-trees",
        lessonSlug: "minimum-spanning-trees",
        practiceSlugs: [],
        isPlanned: false,
      },
    ],
  },
  {
    id: "techniques",
    order: 5,
    topics: [
      {
        id: "sorting-algorithms",
        stage: "techniques",
        difficulty: "beginner",
        estimatedMinutes: 45,
        visualizerHref: "/dsa?tab=sorting#visualizer",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "recursion",
        stage: "techniques",
        difficulty: "beginner",
        estimatedMinutes: 35,
        visualizerHref: "/code-viz",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "backtracking",
        stage: "techniques",
        difficulty: "advanced",
        estimatedMinutes: 55,
        practiceSlugs: [],
        isPlanned: true,
      },
      {
        id: "greedy-algorithms",
        stage: "techniques",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        lessonHref: "/dsa/lessons/greedy-algorithms",
        lessonSlug: "greedy-algorithms",
        practiceSlugs: [],
        isPlanned: false,
      },
      {
        id: "dynamic-programming",
        stage: "techniques",
        difficulty: "advanced",
        estimatedMinutes: 60,
        practiceSlugs: [
          "climbing-stairs-ways",
          "max-subarray-kadane",
          "coin-change-min",
        ],
        isPlanned: false,
      },
    ],
  },
];
