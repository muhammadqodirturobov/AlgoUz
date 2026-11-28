import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";

export const metadata: Metadata = {
  title: "Interactive System Design",
  description:
    "Visual distributed system architecture designer and trade-off evaluation lab.",
};

export default function SystemDesignPage() {
  return <ModuleIntroPage moduleKey="systemDesign" statusType="planned" />;
}
