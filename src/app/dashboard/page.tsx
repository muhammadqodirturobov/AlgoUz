import type { Metadata } from "next";
import ModuleIntroPage from "@/components/ModuleIntroPage";

export const metadata: Metadata = {
  title: "Dashboard & Leaderboards",
  description:
    "Overview of upcoming AlgoUZ progress tracking, solved problem history, and community leaderboards.",
};

export default function DashboardPage() {
  return <ModuleIntroPage moduleKey="dashboard" statusType="planned" />;
}
