"use client";

import { useActionState } from "react";
import { sendEmailLink, type EmailLinkState } from "@/app/auth/actions";

const initialState: EmailLinkState = { status: "idle" };

export function EmailLinkForm({ next }: { next: "/vote" | "/admin" }) {
  const [state, formAction, pending] = useActionState(sendEmailLink, initialState);

  if (state.status === "sent") {
    return (
      <p role="status" className="font-semibold text-ink">
        Check your inbox for a sign-in link. If it&apos;s not there in a minute,
        check your junk folder.
      </p>
    );
  }

  return (
    <form action={formAction} className="flex flex-wrap gap-3">
      <input type="hidden" name="next" value={next} />
      <input
        name="email"
        type="email"
        required
        placeholder="Email*"
        aria-label="Email"
        className="min-w-64 flex-1 border border-sand bg-white p-3 text-ink"
      />
      <button
        type="submit"
        disabled={pending}
        className="bg-gold px-8 py-3 text-sm font-semibold tracking-widest text-white uppercase hover:bg-gold-dark disabled:opacity-60"
      >
        {pending ? "Sending…" : "Email Me a Link"}
      </button>
      {state.status === "error" && (
        <p role="alert" className="w-full text-terracotta">
          {state.message}
        </p>
      )}
    </form>
  );
}
