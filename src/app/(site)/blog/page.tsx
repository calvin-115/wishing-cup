import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { WishlistForm } from "@/components/wishlist-form";
import { posts } from "@/content/posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coffee Stories & Community Updates | Wishing Cup",
  description:
    "Read stories, brewing tips, and behind-the-scenes insights from Wishing Cup. Your Boston coffee experience starts here at Wishing Cup. Visit our store!",
  path: "/blog",
  image: "/images/68fa52b437fe43394cba41b6.jpeg",
});

const newestFirst = posts.toSorted(
  (a, b) => Date.parse(b.date) - Date.parse(a.date),
);

export default function BlogPage() {
  return (
    <>
      <PageHero
        image="/images/68fa52b437fe43394cba41b6.jpeg"
        title="Brewing Heartfelt Stories & Great Coffee at Wishing Cup"
      >
        <p className="text-lg">
          Read our blogs about wishes being granted, new menu items and
          community news
        </p>
      </PageHero>

      <section className="px-[5%] py-20">
        <h2 className="mb-10 text-3xl md:text-5xl">New Posts</h2>
        <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {newestFirst.map((post) => (
            <li key={post.slug}>
              <Link href={`/post/${post.slug}`} className="group block space-y-3">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <p className="text-sm">{post.date}</p>
                <h3 className="text-xl group-hover:text-gold">{post.title}</h3>
                <p className="text-sm">{post.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-gold px-[5%] py-20 text-white">
        <div className="mx-auto max-w-xl space-y-6 text-center">
          <p className="text-sm font-semibold tracking-widest uppercase">
            Join the Wish List
          </p>
          <h2 className="text-3xl text-white md:text-4xl">
            Subscribe to our email newsletter
          </h2>
          <p>
            Receive important updates about wishes granted, promotions, and
            special events at Wishing Cup! You can opt out at any time by
            clicking unsubscribe on the newsletter.
          </p>
          <WishlistForm />
        </div>
      </section>
    </>
  );
}
