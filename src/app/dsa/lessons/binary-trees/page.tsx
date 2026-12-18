import type { Metadata } from "next";
import BinaryTreesLessonView from "@/components/dsa/BinaryTreesLessonView";
import { BINARY_TREES_LESSON } from "@/lib/dsa/binaryTreesLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${BINARY_TREES_LESSON.title.en} — Guided DSA Lesson`,
  description: BINARY_TREES_LESSON.subtitle.en,
  path: "/dsa/lessons/binary-trees",
});

export default function BinaryTreesLessonPage() {
  return <BinaryTreesLessonView />;
}
