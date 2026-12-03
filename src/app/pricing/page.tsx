import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing & Plans",
  description:
    "Overview of planned Free and Pro educational access tiers on AlgoUZ.",
  path: "/pricing",
});

export default function PricingPage() {
  return <ModuleIntroPage moduleKey="pricing" statusType="planned" />;
}
