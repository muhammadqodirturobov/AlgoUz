import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProblemWorkspace from "@/components/practice/ProblemWorkspace";
import {
  PRACTICE_PROBLEMS,
  getProblemBySlug,
} from "@/lib/practice/problems";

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
    return { title: "Problem Not Found | AlgoUZ" };
  }
  return {
    title: `${problem.title.en} | AlgoUZ Practice`,
    description: problem.statement.en.slice(0, 150),
  };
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
