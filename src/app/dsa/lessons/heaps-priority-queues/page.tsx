import type { Metadata } from "next";
import HeapsLessonView from "@/components/dsa/HeapsLessonView";
import { HEAPS_LESSON } from "@/lib/dsa/heapsLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${HEAPS_LESSON.title.en} — Guided DSA Lesson`,
  description: HEAPS_LESSON.subtitle.en,
  path: "/dsa/lessons/heaps-priority-queues",
});

export default function HeapsLessonPage() {
  return <HeapsLessonView />;
}
