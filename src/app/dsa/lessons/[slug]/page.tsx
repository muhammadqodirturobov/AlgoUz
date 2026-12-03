import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DsaLessonPlayer from "@/components/dsa/DsaLessonPlayer";
import { DSA_GUIDED_LESSONS, getDsaLesson } from "@/lib/dsa/lessons";
import { getProblemGuide } from "@/lib/practice/guides";
import { getProblemBySlug } from "@/lib/practice/problems";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return DSA_GUIDED_LESSONS.map((lesson) => ({
    slug: lesson.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getDsaLesson(slug);
  const problem = getProblemBySlug(slug);
  if (!lesson || !problem) {
    return buildPageMetadata({
      title: "Lesson Not Found",
      description: "The requested DSA lesson was not found.",
      path: `/dsa/lessons/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${problem.title.en} — Guided DSA Lesson`,
    description: lesson.learningObjective.en,
    path: `/dsa/lessons/${lesson.slug}`,
  });
}

export default async function DsaLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getDsaLesson(slug);
  const problem = getProblemBySlug(slug);
  const guide = getProblemGuide(slug);

  if (!lesson || !problem || !guide) {
    notFound();
  }

  return <DsaLessonPlayer lesson={lesson} problem={problem} guide={guide} />;
}
