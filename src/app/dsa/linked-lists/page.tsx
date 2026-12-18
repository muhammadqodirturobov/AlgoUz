import type { Metadata } from "next";
import LinkedListsLessonView from "@/components/dsa/LinkedListsLessonView";
import { LINKED_LISTS_LESSON } from "@/lib/dsa/linkedListsLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${LINKED_LISTS_LESSON.title.en} — DSA Foundations`,
  description: LINKED_LISTS_LESSON.subtitle.en,
  path: "/dsa/linked-lists",
});

export default function LinkedListsLessonPage() {
  return <LinkedListsLessonView />;
}
