import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { signOut } from "@/app/auth/actions";
import { EmailLinkForm } from "@/components/email-link-form";
import { createClient } from "@/lib/supabase/server";
import { AdminNav } from "./admin-nav";
import { cardClass } from "./ui";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | Wishing Cup Admin" },
  robots: { index: false },
};
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<p className="p-10">Loading…</p>}>
      <AdminGate>{children}</AdminGate>
    </Suspense>
  );
}

// Only decides what to render. Every admin action re-checks admin access,
// and row-level security protects the data itself.
async function AdminGate({ children }: { children: React.ReactNode }) {
  // Supabase reads the clock to check session expiry, which Next rejects
  // during runtime prefetching; this keeps the check to real requests.
  await connection();
  const supabase = await createClient();

  const { data: auth, error: authError } = await supabase.auth.getClaims();
  if (authError) throw authError;
  const email = auth?.claims.email;

  if (!email) {
    return (
      <CenteredCard>
        <h1 className="text-3xl">Wishing Cup Admin</h1>
        <p>Sign in with your admin email. We&apos;ll send you a link.</p>
        <EmailLinkForm next="/admin" />
      </CenteredCard>
    );
  }

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError) throw adminError;
  if (!isAdmin) {
    return (
      <CenteredCard>
        <h1 className="text-3xl">No admin access</h1>
        <p>{email} isn&apos;t an admin. Ask the owner to add you.</p>
        <SignOutButton />
      </CenteredCard>
    );
  }

  const unread = await supabase.from("submissions").select("kind").eq("status", "new");
  if (unread.error) throw unread.error;
  const unreadWishes = unread.data.filter((row) => row.kind === "wish").length;

  return (
    <div className="flex-1 bg-cream/30 lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="flex flex-col gap-8 border-b border-latte bg-white px-4 py-6 lg:sticky lg:top-0 lg:h-screen lg:border-r lg:border-b-0">
        <Link href="/admin" className="px-2 font-headline text-2xl text-gold">
          Wishing Cup
          <span className="block font-sans text-[11px] font-semibold tracking-[0.15em] text-foreground uppercase">
            Admin
          </span>
        </Link>
        <AdminNav
          unreadWishes={unreadWishes}
          unreadOther={unread.data.length - unreadWishes}
        />
        <div className="mt-auto space-y-1 border-t border-latte px-2 pt-4 text-xs">
          <p className="truncate">Signed in as {email}</p>
          <div className="flex gap-3">
            <Link href="/" className="font-semibold text-gold-dark">
              View live site
            </Link>
            <SignOutButton />
          </div>
        </div>
      </aside>
      <main className="min-w-0 px-6 py-8 lg:px-10">{children}</main>
    </div>
  );
}

function CenteredCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 items-center justify-center bg-cream/40 p-6">
      <div className={`${cardClass} w-full max-w-lg space-y-5 p-8`}>{children}</div>
    </div>
  );
}

function SignOutButton() {
  return (
    <form action={signOut}>
      <button type="submit" className="font-semibold text-gold-dark">
        Sign out
      </button>
    </form>
  );
}
