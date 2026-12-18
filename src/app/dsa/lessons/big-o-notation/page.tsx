import type { Metadata } from "next";
import BigOLessonPlayer from "@/components/dsa/BigOLessonPlayer";
import { BIG_O_LESSON } from "@/lib/dsa/bigOLesson";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `${BIG_O_LESSON.title.en} — Guided DSA Lesson`,
  description: BIG_O_LESSON.subtitle.en,
  path: "/dsa/lessons/big-o-notation",
});

export default function BigOLessonPage() {
  return <BigOLessonPlayer />;
}
