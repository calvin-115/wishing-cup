import Image from "next/image";
import Link from "next/link";
import { PhotoStrip } from "@/components/photo-strip";
import { menu } from "@/content/menu";
import { toastOrderUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wishing Cup Menu | Coffee, Matcha, Breakfast & Desserts",
  description:
    "Explore the Wishing Cup menu featuring fresh coffee, specialty drinks, and delicious desserts made for every taste.",
  path: "/menu",
  image: "/images/68fa7bd6a2cacb1e64f12d67.jpeg",
});

export default function MenuPage() {
  return (
    <>
      <div className="px-[5%] py-12">
        <h1 className="mb-8 text-4xl md:text-5xl">Menu Items</h1>
        <nav className="sticky top-0 z-10 -mx-[5vw] mb-12 overflow-x-auto bg-white px-[5vw] py-3 shadow-sm">
          <ul className="flex gap-6 text-sm font-semibold tracking-widest whitespace-nowrap text-ink uppercase">
            {menu.map((category) => (
              <li key={category.id}>
                <a href={`#${category.id}`} className="hover:text-gold">
                  {category.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-16">
          {menu.map((category) => (
            <section key={category.id} id={category.id} className="scroll-mt-20">
              <h2 className="mb-6 border-b border-sand pb-2 text-3xl">
                {category.title}
              </h2>
              {category.groups.map((group) => (
                <div key={group.title ?? category.id} className="mb-10">
                  {group.title && (
                    <h3 className="mb-4 text-xl text-terracotta">{group.title}</h3>
                  )}
                  <ul className="grid gap-6 md:grid-cols-2">
                    {group.items.map((item) => (
                      <li
                        key={item.title}
                        className="flex items-center justify-between gap-4 border border-sand p-4"
                      >
                        <div className="space-y-2">
                          <h4 className="font-semibold text-ink">{item.title}</h4>
                          {item.description && (
                            <p className="text-sm">{item.description}</p>
                          )}
                          <Link
                            href={toastOrderUrl}
                            target="_blank"
                            className="inline-block bg-gold px-4 py-2 text-xs font-semibold tracking-widest text-white uppercase hover:bg-gold-dark"
                          >
                            Order Now
                          </Link>
                        </div>
                        {item.image && (
                          <Image
                            src={item.image}
                            alt={item.title}
                            width={120}
                            height={120}
                            className="size-30 shrink-0 object-cover"
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      <PhotoStrip />
    </>
  );
}
