import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginForm from "@/components/auth/LoginForm";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign In",
  description: "Sign in or create an AlgoUZ student account to save and sync your progress.",
  path: "/login",
  noIndex: true,
});

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string; mode?: string }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const nextPath =
    params.next && params.next.startsWith("/") && !params.next.startsWith("//")
      ? params.next
      : "/dashboard";

  const initialMode =
    params.mode === "signup"
      ? "signup"
      : params.mode === "reset"
      ? "reset"
      : "signin";

  // Allow authenticated recovery sessions to complete password reset.
  if (user && initialMode !== "reset") {
    redirect(nextPath);
  }

  const initialErrorCode =
    params.error === "expired_link"
      ? "expired_link"
      : params.error === "auth_callback_failed"
      ? "auth_callback_failed"
      : undefined;

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--bg-canvas)] px-4 py-10 sm:py-14">
      <LoginForm
        nextPath={nextPath}
        initialMode={initialMode}
        initialErrorCode={initialErrorCode}
      />
    </div>
  );
}
