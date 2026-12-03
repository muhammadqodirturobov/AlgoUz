import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DashboardClient from "@/components/dashboard/DashboardClient";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Dashboard",
  description:
    "Personal AlgoUZ student dashboard with synced practice history and saved problem analyses.",
  path: "/dashboard",
  noIndex: true,
});

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login?next=/dashboard");
  }

  const [profileRes, draftsRes, submissionsRes, problemsRes] = await Promise.all([
    supabase
      .from("profiles")
      .select("display_name, role")
      .eq("id", user.id)
      .maybeSingle(),
    supabase
      .from("practice_drafts")
      .select(
        "problem_slug, client_reported_solved, client_attempts, client_last_verdict, updated_at"
      )
      .eq("user_id", user.id),
    supabase
      .from("practice_submissions")
      .select(
        "id, problem_slug, client_reported_status, client_passed_count, client_total_count, is_server_verified, created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase
      .from("user_problems")
      .select("id, title, mode, algorithm_name, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(10),
  ]);

  const displayName =
    profileRes.data?.display_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Student";

  return (
    <DashboardClient
      userEmail={user.email ?? ""}
      displayName={displayName}
      role={profileRes.data?.role ?? "student"}
      drafts={draftsRes.data ?? []}
      recentSubmissions={submissionsRes.data ?? []}
      savedProblems={problemsRes.data ?? []}
    />
  );
}
