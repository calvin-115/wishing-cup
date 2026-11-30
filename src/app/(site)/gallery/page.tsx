import Image from "next/image";
import { ContactSection } from "@/components/contact-section";
import { DeliverySection } from "@/components/delivery-section";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coffee, Community & Wishes Gallery | Wishing Cup",
  description:
    "Browse our photo gallery and explore the cozy vibes, crafted drinks, and joyful community at Wishing Cup in Boston, MA. Visit our store or order online!",
  path: "/gallery",
  image: "/images/68fa67eaa454e9c88967bad4.jpeg",
});

const photos = [
  { src: "/images/6903c627c3f8ca19a49c31f3.png", alt: "" },
  { src: "/images/6903c627f2b1f963e2119433.png", alt: "" },
  { src: "/images/6903c80b34696078ef543449.png", alt: "Coffee with floral design" },
  { src: "/images/6903c6271e31ec3b74317f47.png", alt: "Coffee with floral design" },
  { src: "/images/6903c627521c844377fdb7bc.png", alt: "" },
  { src: "/images/6903c627ab91c20ec9542964.png", alt: "" },
  { src: "/images/6903c627f2b1f9aaa9119432.png", alt: "" },
  { src: "/images/6903c6277bdc53b881938d5b.png", alt: "" },
  { src: "/images/6903c627ab91c2ec95542963.png", alt: "" },
  { src: "/images/6903c627521c848e04fdb7bf.png", alt: "" },
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/68fa67eaa454e9c88967bad4.jpeg"
        title="Meaningful Moments Shared Over Coffee at Wishing Cup"
      >
        <p className="text-lg">
          Some of our favorite captures at wishing cup: From moments of wishes
          being granted to our favorite menu items
        </p>
      </PageHero>

      <section className="grid grid-cols-2 gap-4 px-[5%] py-20 md:grid-cols-3 lg:grid-cols-5">
        {photos.map((photo) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={1080}
            height={1350}
            sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
          />
        ))}
      </section>

      <ContactSection />
      <DeliverySection />
    </>
  );
}
