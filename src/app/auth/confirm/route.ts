import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Email sign-in links land here. `code` is only for links sent before the
// email templates switched to token_hash.
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const code = searchParams.get("code");
  const next = searchParams.get("next");

  const supabase = await createClient();
  let failed = true;
  if (tokenHash) {
    const { error } = await supabase.auth.verifyOtp({ type: "email", token_hash: tokenHash });
    failed = error !== null;
  } else if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    failed = error !== null;
  }
  if (failed) redirect("/auth/error");

  // Only same-site paths, so the link can't bounce people to another site.
  redirect(next === "/admin" ? "/admin" : "/vote");
}
