import type { Metadata } from "next";
import GraphsLessonView from "@/components/dsa/GraphsLessonView";
import { GRAPHS_LESSON } from "@/lib/dsa/graphsLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${GRAPHS_LESSON.title.en} — Guided DSA Lesson`,
  description: GRAPHS_LESSON.subtitle.en,
  path: "/dsa/lessons/graphs-foundations",
});

export default function GraphsLessonPage() {
  return <GraphsLessonView />;
}
