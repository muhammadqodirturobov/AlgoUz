import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";

export const metadata: Metadata = {
  title: "Code Execution Visualizer",
  description:
    "Step-by-step call stack, variable, and memory execution visualizer for Python and C++.",
};

export default function CodeVizPage() {
  return <ModuleIntroPage moduleKey="codeViz" statusType="planned" />;
}
