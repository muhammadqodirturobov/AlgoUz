import type { Metadata } from "next";
import PracticeCatalog from "@/components/practice/PracticeCatalog";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Coding Practice & Online Judge",
  description:
    "Algorithmic coding challenges with automated Python test execution in Uzbek, Russian, and English.",
  path: "/practice",
});

export default function PracticePage() {
  return <PracticeCatalog />;
}
