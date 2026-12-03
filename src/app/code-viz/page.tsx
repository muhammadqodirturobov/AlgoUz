import type { Metadata } from "next";
import CodeExecutionVisualizer from "@/components/CodeExecutionVisualizer";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Code Execution Visualizer",
  description:
    "Step-by-step Python call stack, local variable, and memory heap execution visualizer.",
  path: "/code-viz",
});

export default function CodeVizPage() {
  return <CodeExecutionVisualizer />;
}
