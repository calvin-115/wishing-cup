import Image, { getImageProps } from "next/image";
import { ButtonLink } from "@/components/button-link";
import { ContactSection } from "@/components/contact-section";
import { DeliverySection } from "@/components/delivery-section";
import { JsonLd } from "@/components/json-ld";
import { PhotoStrip } from "@/components/photo-strip";
import { email, rewardsSignupUrl, toastOrderUrl } from "@/lib/links";
import { pageMetadata, shareImageUrl, siteUrl } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Coffee Shop on Court Street That Grants Wishes | Wishing Cup",
  description:
    "Discover Wishing Cup, a cozy coffee shop in Boston, MA, offering hand-crafted drinks, sweet treats, and good vibes every day. Order online or visit us!",
  path: "/",
  image: "/images/6900f3d3541c9344a16525b0.jpeg",
});

// Business details for Google Search and Maps. Hours match the footer; the live
// site's version lists weekday hours as 8:00-05:00 and leaves out Sunday.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${siteUrl}/#cafe`,
  name: "Wishing Cup",
  url: siteUrl,
  image: `${siteUrl}${shareImageUrl("/images/6900f3d3541c9344a16525b0.jpeg")}`,
  logo: `${siteUrl}/images/67e4c7e88f002b3348520657.svg`,
  telephone: "+1-617-982-6773",
  email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "45 Court St",
    addressLocality: "Boston",
    addressRegion: "MA",
    postalCode: "02203",
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 42.3592628, longitude: -71.0590112 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
  menu: `${siteUrl}/menu`,
  servesCuisine: ["Coffee", "Matcha", "Breakfast", "Pastries", "Desserts"],
  acceptsReservations: false,
  potentialAction: { "@type": "OrderAction", target: toastOrderUrl },
};

const wishingSteps = [
  {
    title: "Write Your Wish",
    text: "On a card, share a wish - for yourself, someone you love, or even the whole community.",
  },
  {
    title: "Drop it in the Wishing Cup",
    text: "Place your card in the wishing cup near the register.",
  },
  {
    title: "Manifest your Dream",
    text: "Every wish begins to manifest the moment it's written down.",
  },
  {
    title: "Community Votes",
    text: "On social media, our community votes for their favorite wish, which we then bring to life.",
  },
];

const menuCategories = [
  {
    title: "Coffees",
    text: "We use high-quality, locally roasted beans for the smoothest flavor. Enjoy a latte, pour-over, drip coffee, or any other brew, and customize it to your preference.",
  },
  {
    title: "Teas",
    text: "We offer a diverse selection of teas, including matcha, herbal varieties, fruity blends, and more. Order yours hot or iced and customize it with your favorite syrup, dairy, or sweetener.",
  },
  {
    title: "Brunch Favorites",
    text: "Fuel your cravings with our selection of hearty sandwiches on focaccia bread, egg tartines, salads, and other satisfying bites served all day.",
  },
  {
    title: "Sweet Treats",
    text: "Cheesecake cups, cakes, brownies, chia sead pudding and more are all homeade and are the perfect way to finish a meal.",
  },
  {
    title: "Pasteries & Bread",
    text: "All of our bread is sourced from european-inspired boston bakeries and our pasteries are homeade. Try our Nutella croissants and toffee sticky buns!",
  },
];

const careerPerks = [
  "Competitive hourly pay + tips",
  "Growth opportunities",
  "Flexible scheduling",
  "Inclusive, impact-driven environment",
];

const eyebrowClass = "text-sm font-semibold tracking-widest uppercase";
const headingClass = "text-3xl md:text-5xl";

function HeroBackground() {
  const common = { alt: "", sizes: "100vw", fill: true };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: "/images/6900f3d3541c9344a16525b0.jpeg" });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: "/images/68fb92438678a4c04f9335e0.jpeg" });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} />
      <source srcSet={mobile} />
      <img {...rest} alt="" fetchPriority="high" className="object-cover opacity-50" />
    </picture>
  );
}

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessJsonLd} />
      <section className="relative bg-black px-[5%] pt-32 pb-16 text-white md:pt-48">
        <HeroBackground />
        <div className="relative max-w-3xl space-y-6">
          <p className={eyebrowClass}>Every sip is a small act of hope</p>
          <h1 className="text-4xl text-white md:text-6xl">
            At Wishing Cup, your every day order Makes Dreams Come True
          </h1>
          <ButtonLink href="/make-a-wish" variant="light">
            Learn More
          </ButtonLink>
        </div>
        <div className="relative mt-16 flex flex-wrap items-center gap-8">
          <Image
            src="/images/681cf02e786bf1573db487e6.png"
            alt=""
            width={140}
            height={148}
          />
          <div className="space-y-4">
            <h2 className="text-3xl text-white">Together we can make it real</h2>
            <ButtonLink href="/make-a-wish">Make a Wish</ButtonLink>
            <p className="text-sm">Every Sip Supports A Wish</p>
          </div>
        </div>
      </section>

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-4">
          <Image
            src="/images/67ee834a379294ef58f6ab3a.jpeg"
            alt="Smiling barista pouring latte at counter"
            width={1836}
            height={2440}
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
          <video
            src="/videos/wishing-process.mp4"
            autoPlay
            loop
            muted
            controls
            playsInline
            className="h-full w-full object-cover"
          />
        </div>
        <div className="space-y-6">
          <p className={`${eyebrowClass} text-gold`}>The Wishing Process</p>
          <h2 className={headingClass}>Impact Brewed Into Every Sip:</h2>
          <p>
            Every month, our community votes on real wishes submitted by people
            like you. Make one wish or 100, and give voice to your dreams.
            Anyone can make a wish, and we make the winning wishes come true.
            No catch. Just kindness.
          </p>
          <ol className="space-y-3">
            {wishingSteps.map((step, i) => (
              <li key={step.title}>
                <span className="font-semibold text-ink">
                  {i + 1}. {step.title}:
                </span>{" "}
                {step.text}
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href="/make-a-wish">Make a Wish</ButtonLink>
            <ButtonLink href="/vote" variant="dark">
              Vote Now
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className={headingClass}>We&apos;d Love to See You Soon!</h2>
          <p>
            We&apos;re open for dine-in, carry-out, and online orders. Earn 2x
            points on orders placed online.
          </p>
          <ButtonLink href={rewardsSignupUrl}>Join Rewards</ButtonLink>
        </div>
        <Image
          src="/images/68fb93fb45057e05bea4f64b.jpeg"
          alt="WE BREW WISHES HERE sign with plants"
          width={3334}
          height={3000}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </section>

      <section className="bg-gold px-[5%] py-20 text-white">
        <div className="max-w-3xl space-y-6">
          <p className={eyebrowClass}>Menu With Meaning. Coffee With a Cause.</p>
          <h2 className={`${headingClass} text-white`}>
            Drinks, Bites, and a Mission in Every Order.
          </h2>
          <p>
            At Wishing Cup, every dish and drink is made with care, using real,
            quality ingredients and inspired by flavors from around the world.
            And with every bite or sip, you&apos;re part of something bigger:
            granting meaningful wishes and making an impact that goes far
            beyond the plate.
          </p>
        </div>
        <ul className="my-12 grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {menuCategories.map((category) => (
            <li key={category.title} className="space-y-2">
              <h3 className="text-2xl text-white">{category.title}</h3>
              <p>{category.text}</p>
            </li>
          ))}
        </ul>
        <ButtonLink href="/order" variant="dark">
          Order Ahead
        </ButtonLink>
      </section>

      <Image
        src="/images/68fb9521d9a00d10ff599070.jpeg"
        alt="Strawberry matcha latte on a wooden coaster"
        width={4500}
        height={1464}
        sizes="100vw"
        className="w-full"
      />

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className={headingClass}>Join Us in Brewing More Than Coffee</h2>
          <p>
            At Wishing Cup, we&apos;re not just serving pastries and pouring
            drinks; we&apos;re inviting our community to dream big and making
            those dreams a reality. We&apos;re a minority- and family-owned cafe
            built on intention, purpose, and care. If you&apos;re kind,
            motivated, and want to be part of something bigger, we&apos;d love
            to meet you.
          </p>
          <ul className="list-disc space-y-1 pl-5">
            {careerPerks.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          <ButtonLink href="/careers">Join the Team</ButtonLink>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Image
            src="/images/6893ad7a0291e811d0eef9d3.jpeg"
            alt="Golden latte with heart art, Lotus biscuit"
            width={1024}
            height={1536}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="hidden lg:block"
          />
          <Image
            src="/images/68fb95789b2f631f0a26514f.jpeg"
            alt="How Wishing Works hand selecting golden card"
            width={3000}
            height={3499}
            sizes="(min-width: 1024px) 25vw, 100vw"
            className="col-span-2 lg:col-span-1"
          />
        </div>
      </section>

      <section className="bg-sand px-[5%] py-20 text-center">
        <figure className="mx-auto max-w-3xl space-y-6">
          <Image
            src="/images/67e4d5af1870f4f48b407f99.svg"
            alt=""
            width={43}
            height={37}
            className="mx-auto"
          />
          <p className="text-2xl text-ink">
            Wishing Cup is now my go-to cafe for daily coffee runs!
          </p>
          <blockquote>
            I&apos;ve been ordering from Wishing Cup for my staff. We absolutely
            LOVE the iced coffees and chocolate croissants. I love being able to
            support a business that I know is making an impact on the
            community.
          </blockquote>
          <Image
            src="/images/67e4d5af13c4b6d9610c55ab.svg"
            alt="5 stars"
            width={183}
            height={30}
            className="mx-auto"
          />
          <figcaption className="font-semibold text-ink">Michelle G.</figcaption>
        </figure>
      </section>

      <section className="grid gap-12 bg-cream px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <Image
            src="/images/68fb95db54fb62b4036f1bb9.jpeg"
            alt="Hands holding a fruity refresher"
            width={3455}
            height={2370}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <Image
            src="/images/67ee831ce416f15f7da3fde5.svg"
            alt="Coffee cup logo"
            width={67}
            height={62}
          />
          <h2 className="text-3xl">Every Sip Supports A Wish</h2>
          <p>
            Grab your favorite drinks and bites faster when you order online.
            Every order supports a dream come true.
          </p>
          <ButtonLink href="/order">Order Ahead</ButtonLink>
        </div>
        <div className="space-y-6">
          <Image
            src="/images/67ee831cf504ae24a89f2800.svg"
            alt=""
            width={60}
            height={60}
          />
          <h2 className="text-3xl">Brew Good. Do Good.</h2>
          <p>
            Join our digital rewards program. Earn 1 point for every dollar you
            spend, and 2x the points on online orders.
          </p>
          <ButtonLink href={rewardsSignupUrl}>Join Rewards</ButtonLink>
          <Image
            src="/images/68fb962e66ab2c62287e424d.jpeg"
            alt="Hands making a heart over a Make a Wish card"
            width={3784}
            height={2553}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <iframe
          src="https://www.youtube.com/embed/KqWr3tT0DJI?rel=0"
          title="Wishing Cup story"
          loading="lazy"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full"
        />
        <div className="space-y-6">
          <p className={`${eyebrowClass} text-gold`}>
            One Cup at a Time, We Grant Real Wishes.
          </p>
          <h2 className="text-3xl md:text-4xl">
            Wishing Cup Began in Boston–But Our Vision Is to Grant a Wish a Day,
            All Around the World
          </h2>
          <p>
            Wishing Cup began with the simple belief that something as ordinary
            as a cup of coffee could lead to something extraordinary. We&apos;re
            a minority- and family-owned cafe based in Boston, but our mission
            reaches far beyond our city. Each month, we grant real wishes
            submitted by people in our community. Anyone can share their dream.
            Our customers vote. And together, we make wishes come true.
          </p>
          <p>
            Whether you&apos;re a regular, placing your first order online, or
            just passing through, you&apos;re part of that impact. Every dollar
            spent supports a dream come to life. As we grow, our goal is simple:
            grant more wishes, more often. Maybe even one every day.
          </p>
          <p>
            This is more than coffee. It&apos;s connection, care, and a reminder
            that small acts can have a big purpose.
          </p>
          <ButtonLink href="/make-a-wish">See Wishes Granted</ButtonLink>
        </div>
      </section>

      <ContactSection />
      <PhotoStrip />
      <DeliverySection />
    </>
  );
}
