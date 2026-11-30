import { reviews } from "@/content/reviews";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wishing Cup Reviews | Boston Cafe Experiences & Community Impact",
  description:
    "Read Wishing Cup reviews from customers and community members about the Boston cafe’s mission, coffee quality, and positive local impact.",
  path: "/reviews",
  image: "/images/69794346b9c85b3e9a9a7de5.jpg",
});

export default function ReviewsPage() {
  return (
    <section className="px-[5%] py-20">
      <div className="mx-auto max-w-3xl space-y-4 text-center">
        <p className="text-sm font-semibold tracking-widest text-gold uppercase">
          Wishing Cup Reviews
        </p>
        <h1 className="text-4xl md:text-6xl">What Our Customers Say</h1>
        <p>Real Experiences from Boston&apos;s Favorite Community Cafe</p>
        <dl className="flex justify-center gap-12 pt-4">
          <div>
            <dt className="text-sm uppercase">Reviews</dt>
            <dd className="text-3xl font-semibold text-ink">80+</dd>
          </div>
          <div>
            <dt className="text-sm uppercase">Average Rating</dt>
            <dd className="text-3xl font-semibold text-ink">4.8★</dd>
          </div>
        </dl>
      </div>

      <ul className="mt-16 columns-1 gap-6 md:columns-2 lg:columns-3">
        {reviews.map((review) => (
          <li
            key={`${review.name}-${review.date}`}
            className="mb-6 break-inside-avoid space-y-3 bg-cream p-6"
          >
            <p className="text-gold" aria-label="5 stars">
              ★★★★★
            </p>
            <blockquote>{review.text}</blockquote>
            <p className="text-sm">
              <span className="font-semibold text-ink">{review.name}</span> ·{" "}
              {review.date}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
