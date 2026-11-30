import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { WishlistForm } from "@/components/wishlist-form";
import {
  email,
  mapsUrl,
  phone,
  phoneHref,
  rewardsLookupUrl,
} from "@/lib/links";

const footerLinks = [
  { href: "/menu", label: "Menu" },
  { href: "/catering", label: "Catering" },
  { href: "/private-event", label: "Private Events" },
  { href: rewardsLookupUrl, label: "Rewards Look Up" },
  { href: "/blog", label: "Articles" },
];

const headingClass =
  "mb-4 border-b border-white/40 pb-2 text-sm font-semibold tracking-widest text-white uppercase";

export function SiteFooter() {
  return (
    <footer className="bg-gold px-[5%] py-16 text-white">
      <div className="grid gap-12 lg:grid-cols-4">
        <div className="space-y-4">
          <Image
            src="/images/67ebef723d94457a7bdc7d6b.svg"
            alt="Wishing Cup"
            width={228}
            height={32}
          />
          <p className="font-semibold">
            Wishing Cup is a family-owned cafe built to do more than serve
            coffee.
          </p>
          <p>
            Each month, we grant real wishes submitted by people in our
            community and every order supports that goal. Whether you&apos;re
            here for a pastry, a quiet moment, an opportunity to voice your
            greatest desires, or a chance to be part of something bigger,
            you&apos;re always welcome
          </p>
          <ButtonLink href="/order" variant="dark">
            View Menu &amp; Order Ahead
          </ButtonLink>
        </div>

        <div>
          <h2 className={headingClass}>Links</h2>
          <ul className="space-y-2">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className={headingClass}>Cafe Details</h2>
          <p>
            <span className="font-semibold">Address:</span>
            <br />
            <Link href={mapsUrl}>45 Court St, Boston MA, 02203</Link>
          </p>
          <p>
            <span className="font-semibold">Hours:</span>
            <br />
            Monday - Friday: 7am-5pm
            <br />
            Saturday &amp; Sunday: 9am-5pm
          </p>
          <p>
            <span className="font-semibold">Get in Touch:</span>
            <br />
            <a href={`mailto:${email}`}>{email}</a>
            <br />
            <a href={phoneHref}>{phone}</a>
          </p>
        </div>

        <div>
          <h2 className={headingClass}>Join the Wishlist</h2>
          <p className="mb-4">
            Every Sip Supports A Wish. Join our free digital rewards program!
            Earn 1 point for every dollar you spend, and 2x the points on
            online orders.
          </p>
          <WishlistForm />
        </div>
      </div>

      <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/40 pt-6 text-sm">
        <p>Copyright © 2026 All Rights Reserved.</p>
        <div className="flex gap-6">
          <Link href="/terms-of-service">Terms &amp; Conditions</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
