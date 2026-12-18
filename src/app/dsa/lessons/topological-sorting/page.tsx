import type { Metadata } from "next";
import TopologicalSortingLessonView from "@/components/dsa/TopologicalSortingLessonView";
import { TOPOLOGICAL_SORTING_LESSON } from "@/lib/dsa/topologicalSortingLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${TOPOLOGICAL_SORTING_LESSON.title.en} — Guided DSA Lesson`,
  description: TOPOLOGICAL_SORTING_LESSON.subtitle.en,
  path: "/dsa/lessons/topological-sorting",
});

export default function TopologicalSortingLessonPage() {
  return <TopologicalSortingLessonView />;
}
