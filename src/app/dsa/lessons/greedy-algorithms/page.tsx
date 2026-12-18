import type { Metadata } from "next";
import GreedyLessonView from "@/components/dsa/GreedyLessonView";
import { GREEDY_LESSON } from "@/lib/dsa/greedyLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${GREEDY_LESSON.title.en} — Guided DSA Lesson`,
  description: GREEDY_LESSON.subtitle.en,
  path: "/dsa/lessons/greedy-algorithms",
});

export default function GreedyAlgorithmsLessonPage() {
  return <GreedyLessonView />;
}
