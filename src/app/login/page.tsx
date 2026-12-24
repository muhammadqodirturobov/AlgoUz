import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LoginForm from "@/components/auth/LoginForm";
import { buildPageMetadata } from "@/lib/seo";
import { sanitizeNextPath, type AuthCallbackErrorCode } from "@/lib/supabase/redirect";

export const metadata: Metadata = buildPageMetadata({
  title: "Sign In",
  description: "Sign in or create an AlgoUZ student account to save and sync your progress.",
  path: "/login",
  noIndex: true,
});

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string;
    error?: string;
    mode?: string;
    verified?: string;
    reason?: string;
  }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const nextPath = sanitizeNextPath(params.next);

  const initialMode =
    params.mode === "signup"
      ? "signup"
      : params.mode === "reset"
      ? "reset"
      : "signin";

  // Allow authenticated recovery sessions to complete password reset;
  // block unauthenticated direct access to the reset form.
  if (user && initialMode !== "reset") {
    redirect(nextPath);
  }
  if (!user && initialMode === "reset") {
    redirect("/login?error=invalid_link");
  }

  const initialErrorCode: AuthCallbackErrorCode | undefined =
    params.error === "expired_link"
      ? "expired_link"
      : params.error === "invalid_link"
      ? "invalid_link"
      : params.error === "auth_callback_failed"
      ? "auth_callback_failed"
      : undefined;

  const initialVerified = params.verified === "1";
  const reason =
    params.reason === "first_solve" || params.reason === "unlock_practice"
      ? params.reason
      : undefined;

  return (
    <div className="relative flex min-h-[calc(100vh-3.5rem)] items-center justify-center overflow-x-hidden bg-[var(--bg-canvas)] px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <LoginForm
        nextPath={nextPath}
        initialMode={initialMode}
        initialErrorCode={initialErrorCode}
        initialVerified={initialVerified}
        reason={reason}
      />
    </div>
  );
}
