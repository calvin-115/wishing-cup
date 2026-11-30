import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { DeliverySection } from "@/components/delivery-section";
import { PageHero } from "@/components/page-hero";
import { ezCaterUrl, toastOrderUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Order Coffee & Pastries Court Street | Wishing Cup",
  description:
    "Order coffee, pastries, and more from Wishing Cup online for pickup or delivery in Boston, MA. Freshly made, just for you. Order online or visit our store!",
  path: "/order",
  image: "/images/68fa6e9c8f095e94d013b02b.jpeg",
});

const options = [
  {
    title: "Pickup & Delivery",
    text: "Order ahead and earn 2x the points in our loyalty program.",
    href: toastOrderUrl,
    cta: "Order Now",
    image: "/images/69026fcfdf4543679cbe386d.jpeg",
    alt: "A guest picking a wish card from a cup of wish cards",
  },
  {
    title: "Catering",
    text: "See our catering menu & place an order online.",
    href: ezCaterUrl,
    cta: "See Catering Menu",
    image: "/images/68fa6ee787b77c044e4e2d5b.jpeg",
    alt: "Hands holding a matcha latte in a speckled ceramic cup",
  },
];

export default function OrderPage() {
  return (
    <>
      <PageHero
        image="/images/68fa6e9c8f095e94d013b02b.jpeg"
        title="Order Your Favorite Wishing Cup Drinks & Treats Online"
      >
        <p className="text-lg">
          Wishing Cup is more than a cafe. We serve up delectable drinks and
          dishes and create a space for our community to dream big. Each month,
          we grant real wishes for our customers, and your order supports that
          initiative.
        </p>
      </PageHero>

      <section className="px-[5%] py-20">
        <h2 className="mb-12 text-center text-3xl md:text-5xl">
          Every Sip Supports A Wish
        </h2>
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          {options.map((option) => (
            <div key={option.title} className="space-y-4 text-center">
              <Image
                src={option.image}
                alt={option.alt}
                width={3000}
                height={3000}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="aspect-square object-cover"
              />
              <h3 className="border-b border-sand pb-2 text-2xl">{option.title}</h3>
              <p>{option.text}</p>
              <ButtonLink href={option.href}>{option.cta}</ButtonLink>
            </div>
          ))}
        </div>
      </section>

      <DeliverySection />
    </>
  );
}
