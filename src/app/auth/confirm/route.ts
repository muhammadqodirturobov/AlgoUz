import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { handleTokenHashConfirm } from "@/lib/supabase/redirect";

export async function GET(request: Request) {
  const supabase = await createClient();
  const redirectUrl = await handleTokenHashConfirm(request.url, (params) =>
    supabase.auth.verifyOtp(params)
  );
  return NextResponse.redirect(redirectUrl);
}
