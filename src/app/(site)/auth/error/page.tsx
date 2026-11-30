import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Link Expired", robots: { index: false } };

export default function AuthErrorPage() {
  return (
    <section className="mx-auto max-w-xl space-y-6 px-[5%] py-28 text-center">
      <h1 className="text-4xl">That link didn&apos;t work</h1>
      <p>
        Email links expire after an hour, can only be used once, and must be
        opened in the same browser you requested them from. Request a new one
        and try again.
      </p>
      <ButtonLink href="/vote">Back to Voting</ButtonLink>
    </section>
  );
}
