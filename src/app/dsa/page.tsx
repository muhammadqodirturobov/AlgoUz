import type { Metadata } from "next";
import DsaLearningHub from "@/components/dsa/DsaLearningHub";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "DSA Learning Hub & Visualizers",
  description:
    "Structured Data Structures & Algorithms roadmap with interactive Sorting, Dijkstra Pathfinding, 2D Gradient Descent, and AI Problem Solver laboratories.",
  path: "/dsa",
});

export default function DsaPage() {
  return <DsaLearningHub />;
}
