import type { Metadata } from "next";
import ShortestPathsLessonView from "@/components/dsa/ShortestPathsLessonView";
import { SHORTEST_PATHS_LESSON } from "@/lib/dsa/shortestPathsLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${SHORTEST_PATHS_LESSON.title.en} — Guided DSA Lesson`,
  description: SHORTEST_PATHS_LESSON.subtitle.en,
  path: "/dsa/lessons/shortest-paths",
});

export default function ShortestPathsLessonPage() {
  return <ShortestPathsLessonView />;
}
