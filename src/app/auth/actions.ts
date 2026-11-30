"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";

export type EmailLinkState = { status: "idle" | "sent" } | { status: "error"; message: string };

// Allowlist so the form can't be used to send links to arbitrary paths.
const returnPaths = ["/vote", "/admin"];

export async function sendEmailLink(
  _prev: EmailLinkState,
  formData: FormData,
): Promise<EmailLinkState> {
  const email = formData.get("email");
  const next = formData.get("next");
  if (typeof email !== "string" || !email.includes("@")) {
    return { status: "error", message: "Please enter a valid email." };
  }
  if (typeof next !== "string" || !returnPaths.includes(next)) {
    throw new Error(`Unexpected return path: ${String(next)}`);
  }

  const origin = (await headers()).get("origin");
  if (!origin) throw new Error("Missing Origin header");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${origin}/auth/confirm?next=${next}` },
  });
  if (error) return { status: "error", message: error.message };
  return { status: "sent" };
}

export async function signOut() {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
  refresh();
}
