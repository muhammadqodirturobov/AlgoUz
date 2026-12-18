import type { Metadata } from "next";
import QueuesLessonView from "@/components/dsa/QueuesLessonView";
import { QUEUES_LESSON } from "@/lib/dsa/queuesLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${QUEUES_LESSON.title.en} — Guided DSA Lesson`,
  description: QUEUES_LESSON.subtitle.en,
  path: "/dsa/lessons/queues-deques",
});

export default function QueuesLessonPage() {
  return <QueuesLessonView />;
}
