import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Target of the email link. Supabase's default email template sends a PKCE
// code, which only works in the browser that requested the link: the code
// verifier lives in that browser's cookies.
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const code = searchParams.get("code");
  const next = searchParams.get("next");

  if (!code) redirect("/auth/error");

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) redirect("/auth/error");

  // Only same-site paths, so the link can't bounce people to another site.
  redirect(next === "/admin" ? "/admin" : "/vote");
}
