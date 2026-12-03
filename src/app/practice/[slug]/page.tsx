import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProblemWorkspace from "@/components/practice/ProblemWorkspace";
import {
  PRACTICE_PROBLEMS,
  getProblemBySlug,
} from "@/lib/practice/problems";
import { buildPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PRACTICE_PROBLEMS.map((problem) => ({
    slug: problem.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const problem = getProblemBySlug(slug);
  if (!problem) {
    return buildPageMetadata({
      title: "Problem Not Found",
      description: "The requested practice problem was not found.",
      path: `/practice/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${problem.title.en} — Python Practice`,
    description: problem.statement.en.slice(0, 150),
    path: `/practice/${problem.slug}`,
  });
}

export default async function PracticeProblemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problem = getProblemBySlug(slug);

  if (!problem) {
    notFound();
  }

  return <ProblemWorkspace problem={problem} />;
}
