import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";

export const metadata: Metadata = {
  title: "Technical Interview Preparation",
  description:
    "Public preview of AlgoUZ technical interview preparation for coding, system design, and CS theory.",
};

export default function InterviewPage() {
  return <ModuleIntroPage moduleKey="interview" statusType="preview" />;
}
