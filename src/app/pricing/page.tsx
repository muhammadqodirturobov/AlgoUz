import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description:
    "Overview of planned Free and Pro educational access tiers on AlgoUZ.",
};

export default function PricingPage() {
  return <ModuleIntroPage moduleKey="pricing" statusType="planned" />;
}
