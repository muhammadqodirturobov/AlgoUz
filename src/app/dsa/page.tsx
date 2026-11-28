import type { Metadata } from "next";
import DsaWorkspace from "@/components/DsaWorkspace";

export const metadata: Metadata = {
  title: "DSA Visualizer",
  description:
    "Interactive Sorting, Dijkstra Pathfinding, 2D Gradient Descent, and AI Problem Solver laboratories.",
};

export default function DsaPage() {
  return <DsaWorkspace />;
}
