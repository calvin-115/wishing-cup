import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { giftCardsUrl, mapsUrl, toastOrderUrl } from "@/lib/links";

const aboutLinks = [
  { href: "/catering", label: "Catering" },
  { href: "/private-event", label: "Private Events" },
  { href: "/blog", label: "Articles" },
  { href: "/gallery", label: "Gallery" },
  { href: "/careers", label: "Careers" },
  { href: "/reviews", label: "Customer Reviews" },
  { href: giftCardsUrl, label: "Gift Cards" },
];

export function SiteHeader() {
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-sand px-[5%] py-2 text-sm text-ink">
        <Link href={toastOrderUrl} className="underline">
          Online ordering is now open
        </Link>
        <Link href={mapsUrl}>45 Court St, Boston MA</Link>
      </div>
      <nav className="flex flex-wrap items-center justify-between gap-6 px-[5%] py-4">
        <Link href="/">
          <Image
            src="/images/67e4c7e88f002b3348520657.svg"
            alt="Wishing Cup"
            width={228}
            height={32}
            loading="eager"
          />
        </Link>
        <ul className="flex flex-wrap items-center gap-6 text-sm font-medium text-ink uppercase">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/make-a-wish">Make a Wish</Link>
          </li>
          <li>
            <Link href="/vote">Vote</Link>
          </li>
          <li>
            {/* <details> gives a working dropdown without client-side JS */}
            <details className="relative">
              <summary className="cursor-pointer">Get to Know Us</summary>
              <ul className="absolute z-10 mt-2 w-48 bg-white p-2 normal-case shadow-lg">
                {aboutLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block p-2 hover:bg-cream">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </li>
          <li>
            <Link href="/menu">Menu</Link>
          </li>
          <li>
            <Link href="/contact-us">Contact Us</Link>
          </li>
        </ul>
        <ButtonLink href="/order">Order Ahead</ButtonLink>
      </nav>
    </header>
  );
}
