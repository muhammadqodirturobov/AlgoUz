import type { Metadata } from "next";
import MstLessonView from "@/components/dsa/MstLessonView";
import { MST_LESSON } from "@/lib/dsa/mstLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${MST_LESSON.title.en} — Guided DSA Lesson`,
  description: MST_LESSON.subtitle.en,
  path: "/dsa/lessons/minimum-spanning-trees",
});

export default function MinimumSpanningTreesLessonPage() {
  return <MstLessonView />;
}
