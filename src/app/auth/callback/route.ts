import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

function sanitizeNextPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/dashboard";
  }
  return raw;
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const errorParam = searchParams.get("error");
  const errorCode = searchParams.get("error_code");
  const next = sanitizeNextPath(searchParams.get("next"));

  if (errorParam || errorCode) {
    const mappedError =
      errorCode === "otp_expired" || errorParam === "access_denied"
        ? "expired_link"
        : "auth_callback_failed";
    return NextResponse.redirect(`${origin}/login?error=${mappedError}`);
  }

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
    const isExpired = error.message?.toLowerCase().includes("expired");
    return NextResponse.redirect(
      `${origin}/login?error=${isExpired ? "expired_link" : "auth_callback_failed"}`
    );
  }

  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
