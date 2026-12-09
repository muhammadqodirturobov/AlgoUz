import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { handlePkceCallback } from "@/lib/supabase/redirect";

export async function GET(request: Request) {
  const supabase = await createClient();
  const redirectUrl = await handlePkceCallback(request.url, (code) =>
    supabase.auth.exchangeCodeForSession(code)
  );
  return NextResponse.redirect(redirectUrl);
}
