import type { Metadata } from "next";
import InterviewPlatform from "@/components/interview/InterviewPlatform";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Technical Interview Preparation",
  description:
    "Curated technical interview question bank, self-assessed mock interviews, and coding problem sets in Uzbek, Russian, and English.",
  path: "/interview",
});

export default function InterviewPage() {
  return <InterviewPlatform />;
}
