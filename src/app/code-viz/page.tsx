import type { Metadata } from "next";
import CodeExecutionVisualizer from "@/components/CodeExecutionVisualizer";

export const metadata: Metadata = {
  title: "Code Execution Visualizer",
  description:
    "Step-by-step Python call stack, local variable, and memory heap execution visualizer.",
};

export default function CodeVizPage() {
  return <CodeExecutionVisualizer />;
}
