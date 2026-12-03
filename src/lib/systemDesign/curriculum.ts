export type SystemDesignStageId =
  | "fundamentals"
  | "networking"
  | "storage"
  | "scalabilityPerf"
  | "distributed"
  | "practical";

export type SdDifficulty = "beginner" | "intermediate" | "advanced";

export type SdTopicKind = "lesson" | "case_study" | "planned";

export interface SdCurriculumTopic {
  id: string;
  stage: SystemDesignStageId;
  difficulty: SdDifficulty;
  estimatedMinutes: number;
  kind: SdTopicKind;
}

export interface SdCurriculumStage {
  id: SystemDesignStageId;
  order: number;
  topics: SdCurriculumTopic[];
}

export const SYSTEM_DESIGN_CURRICULUM: SdCurriculumStage[] = [
  {
    id: "fundamentals",
    order: 1,
    topics: [
      { id: "what-is-system-design", stage: "fundamentals", difficulty: "beginner", estimatedMinutes: 20, kind: "lesson" },
      { id: "client-server-architecture", stage: "fundamentals", difficulty: "beginner", estimatedMinutes: 25, kind: "lesson" },
      { id: "latency-and-throughput", stage: "fundamentals", difficulty: "beginner", estimatedMinutes: 25, kind: "lesson" },
      { id: "availability-and-reliability", stage: "fundamentals", difficulty: "beginner", estimatedMinutes: 25, kind: "planned" },
      { id: "scalability", stage: "fundamentals", difficulty: "intermediate", estimatedMinutes: 30, kind: "lesson" },
    ],
  },
  {
    id: "networking",
    order: 2,
    topics: [
      { id: "http-and-https", stage: "networking", difficulty: "beginner", estimatedMinutes: 25, kind: "planned" },
      { id: "dns", stage: "networking", difficulty: "beginner", estimatedMinutes: 20, kind: "planned" },
      { id: "tcp-and-udp", stage: "networking", difficulty: "intermediate", estimatedMinutes: 25, kind: "planned" },
      { id: "rest-apis", stage: "networking", difficulty: "beginner", estimatedMinutes: 25, kind: "planned" },
      { id: "websockets", stage: "networking", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
    ],
  },
  {
    id: "storage",
    order: 3,
    topics: [
      { id: "sql-and-nosql", stage: "storage", difficulty: "beginner", estimatedMinutes: 30, kind: "planned" },
      { id: "database-indexing", stage: "storage", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
      { id: "database-replication", stage: "storage", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
      { id: "database-sharding", stage: "storage", difficulty: "advanced", estimatedMinutes: 35, kind: "planned" },
      { id: "database-transactions", stage: "storage", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
    ],
  },
  {
    id: "scalabilityPerf",
    order: 4,
    topics: [
      { id: "caching", stage: "scalabilityPerf", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
      { id: "load-balancing", stage: "scalabilityPerf", difficulty: "intermediate", estimatedMinutes: 30, kind: "lesson" },
      { id: "cdns", stage: "scalabilityPerf", difficulty: "beginner", estimatedMinutes: 20, kind: "planned" },
      { id: "message-queues", stage: "scalabilityPerf", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
      { id: "rate-limiting", stage: "scalabilityPerf", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
    ],
  },
  {
    id: "distributed",
    order: 5,
    topics: [
      { id: "cap-theorem", stage: "distributed", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
      { id: "consistency-models", stage: "distributed", difficulty: "advanced", estimatedMinutes: 35, kind: "planned" },
      { id: "eventual-consistency", stage: "distributed", difficulty: "intermediate", estimatedMinutes: 30, kind: "planned" },
      { id: "distributed-transactions", stage: "distributed", difficulty: "advanced", estimatedMinutes: 40, kind: "planned" },
      { id: "fault-tolerance", stage: "distributed", difficulty: "advanced", estimatedMinutes: 35, kind: "planned" },
    ],
  },
  {
    id: "practical",
    order: 6,
    topics: [
      { id: "url-shortener", stage: "practical", difficulty: "intermediate", estimatedMinutes: 40, kind: "case_study" },
      { id: "chat-application", stage: "practical", difficulty: "advanced", estimatedMinutes: 45, kind: "case_study" },
      { id: "social-media-feed", stage: "practical", difficulty: "advanced", estimatedMinutes: 45, kind: "case_study" },
      { id: "video-streaming-platform", stage: "practical", difficulty: "advanced", estimatedMinutes: 50, kind: "planned" },
      { id: "ecommerce-system", stage: "practical", difficulty: "advanced", estimatedMinutes: 50, kind: "planned" },
    ],
  },
];

export const IMPLEMENTED_LESSON_IDS = [
  "what-is-system-design",
  "client-server-architecture",
  "latency-and-throughput",
  "scalability",
  "load-balancing",
] as const;

export const IMPLEMENTED_CASE_STUDY_IDS = [
  "url-shortener",
  "chat-application",
  "social-media-feed",
] as const;
