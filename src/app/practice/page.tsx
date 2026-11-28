import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";

export const metadata: Metadata = {
  title: "Coding Practice & Online Judge",
  description:
    "Algorithmic coding challenges with automated test execution in Uzbek, Russian, and English.",
};

export default function PracticePage() {
  return <ModuleIntroPage moduleKey="practice" statusType="planned" />;
}
