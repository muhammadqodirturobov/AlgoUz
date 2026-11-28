import type { Metadata } from "next";
import DsaWorkspace from "@/components/DsaWorkspace";

export const metadata: Metadata = {
  title: "AlgoUZ — Algorithm & ML Visualizer",
  description:
    "Interactive sorting, pathfinding, gradient descent, and AI problem solver laboratories.",
};

export default function HomePage() {
  return <DsaWorkspace />;
}
