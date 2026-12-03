import type { Metadata } from "next";
import HomeLanding from "@/components/HomeLanding";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AlgoUZ — Interactive Computer Science & Python Platform",
  description:
    "Uzbek-first computer science education platform with interactive algorithm visualizers, Python execution tracing, and browser-based coding practice.",
  path: "/",
});

export default function HomePage() {
  return <HomeLanding />;
}
