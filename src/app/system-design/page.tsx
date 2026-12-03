import type { Metadata } from "next";
import SystemDesignPlatform from "@/components/systemDesign/SystemDesignPlatform";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "System Design Learning Platform",
  description:
    "Interactive System Design curriculum, architecture builder playground, and guided case studies in Uzbek, Russian, and English.",
  path: "/system-design",
});

export default function SystemDesignPage() {
  return <SystemDesignPlatform />;
}
