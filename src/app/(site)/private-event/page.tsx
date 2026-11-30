import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { PhotoStrip } from "@/components/photo-strip";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Exclusive Event Spaces & Custom Catering at Wishing Cup Boston",
  description:
    "Host your perfect event at Wishing Cup with customizable catering and private event spaces in Boston. Book now for a memorable experience and 10% off your booking!",
  path: "/private-event",
  image: "/images/69839f797732b5252537d0a3.jpg",
});

const details = [
  {
    title: "Available Days & Times for Private Events",
    intro: "At Wishing Cup, we want to make sure your event fits perfectly into your schedule:",
    private:
      "These are available after 5 PM, any day of the week. Perfect for those evening celebrations, business gatherings, or intimate dinners.",
    semiPrivate:
      "We offer flexible hours, so you can host your event any time during our regular operating hours. Whether it’s a brunch or a casual afternoon gathering, we’ve got you covered.",
  },
  {
    title: "Guest Capacity: Hosting Your Ideal Group Size",
    intro: "Our spaces are designed to be flexible, accommodating various group sizes to meet your needs:",
    private:
      "We can comfortably host up to 49 people. For events where guests rotate in and out (like a cocktail-style event), we can accommodate up to 80 people, offering the perfect mix of intimacy and lively energy.",
    semiPrivate:
      "These are ideal for small gatherings of 5-10 people, providing a cozy, personal setting where everyone can feel special.",
  },
  {
    title: "Food & Drink Options: Tailored to Your Taste",
    intro:
      "When it comes to food and drinks, we provide customized menus that perfectly fit your event's vibe and theme. Whether you're serving signature drinks, appetizers, or a full-course meal, we’ll work with you to create a memorable dining experience.",
    private:
      "Choose from a fully customized menu that suits your event’s theme. We will craft everything from unique drinks to themed desserts—you dream it, we create it.",
    semiPrivate:
      "Enjoy a simpler, à la carte menu that lets you choose your favorites on the spot, with options available throughout your event.",
  },
];

const headingClass = "text-3xl md:text-5xl";

export default function PrivateEventPage() {
  return (
    <>
      <PageHero
        image="/images/69839f797732b5252537d0a3.jpg"
        title="Host Your Perfect Event at Wishing Cup: Custom Catering & Exclusive Spaces"
      >
        <p className="text-xl font-semibold">Where Celebrations Create Change</p>
        <p className="text-lg">
          Your private event deserves more than four walls. At Wishing Cup,
          stunning venues meet social impact. Whether it&apos;s a birthday,
          corporate gathering, or rehearsal dinner, we deliver unforgettable
          experiences with purpose-driven hospitality. Celebrate, connect, give
          back all in one beautiful setting. Book your meaningful celebration
          today.
        </p>
      </PageHero>

      <section className="bg-gold px-[5%] py-20 text-white">
        <div className="mx-auto max-w-4xl space-y-6">
          <h2 className={`${headingClass} text-white`}>
            Types of Private and Semi-Private Events We Host
          </h2>
          <p>
            From corporate gatherings and birthday parties to baby showers and
            family reunions, we host all types of events, both private and
            semi-private. Here’s how we can make your event shine:
          </p>
          <h3 className="text-2xl text-white">Events types:</h3>
          <p>
            <strong>Private Events:</strong> Enjoy exclusive use of our space
            for your event. This is perfect for intimate dinners, professional
            meetings, or any occasion where privacy is key. You&apos;ll have the
            freedom to personalize every aspect, from the menu to the
            atmosphere, to make your event truly yours.
          </p>
          <p>
            <strong>Semi-Private Events:</strong> Share the space with others
            while still enjoying a special and exclusive setting for your group.
            Whether it&apos;s a small celebration or a casual gathering,
            semi-private events offer a unique vibe with a relaxed, welcoming
            atmosphere.
          </p>
          <h3 className="text-2xl text-white">
            Packages and Pricing: Flexibility to Fit Your Needs
          </h3>
          <p>
            We know that every event is unique, so we’ve created flexible
            packages that cater to both private and semi-private events:
          </p>
          <p>
            <strong>Private Events:</strong> Our $500 minimum spend ensures you
            get great value and flexibility for your event, and the best part?
            It’s fully redeemable on food, drinks, and custom services.
          </p>
          <p>
            <strong>Semi-Private Events:</strong> For smaller gatherings of 5-10
            people, we offer a $250 minimum spend—an affordable option that lets
            you enjoy a semi-exclusive experience without breaking the bank.
          </p>
        </div>
      </section>

      <section className="grid gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="grid grid-cols-2 content-start gap-4">
          <Image
            src="/images/67ee834a379294ef58f6ab3a.jpeg"
            alt="Smiling barista pouring latte at counter"
            width={1836}
            height={2440}
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
          <Image
            src="/images/68fa7bd6a2cacb1e64f12d67.jpeg"
            alt="Pastries, iced drinks and matcha lattes set out on a table"
            width={3000}
            height={4500}
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
        </div>
        <div className="space-y-10">
          {details.map((detail) => (
            <div key={detail.title} className="space-y-3">
              <h2 className="text-3xl">{detail.title}</h2>
              <p>{detail.intro}</p>
              <p>
                <strong className="text-ink">Private Events:</strong>{" "}
                {detail.private}
              </p>
              <p>
                <strong className="text-ink">Semi-Private Events:</strong>{" "}
                {detail.semiPrivate}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Image
        src="/images/69794346b9c85b3e9a9a7de5.jpg"
        alt="Friends sharing pastries, dips and drinks around a cafe table"
        width={4500}
        height={3000}
        sizes="100vw"
        className="max-h-[600px] w-full object-cover"
      />

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className={headingClass}>
            Amenities &amp; Add-Ons: Making Your Event Even More Special
          </h2>
          <p>
            We want your event to be flawless, which is why we offer additional
            amenities and add-ons:
          </p>
          <p>
            <strong className="text-ink">Private Events:</strong> For private
            events, enjoy the following:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>2 Parking Spots for your convenience</li>
            <li>Connect your personal speakers to our system for music.</li>
            <li>
              We can help with decorations, but they must be purchased
              separately.
            </li>
          </ul>
          <p>
            <strong className="text-ink">Semi-Private Events:</strong> Enjoy the
            laid-back atmosphere and the flexibility to add your personal touch.
            Need something specific? Let us know, and we’ll help you make it
            happen.
          </p>
          <p className="text-xl font-semibold text-ink">
            Book Your Private or Semi-Private Event Now and Save!
          </p>
          <p>
            Are you ready to make your event unforgettable? Book your event now
            and take advantage of our limited-time offer: Get 10% off your total
            booking when you confirm within the next 7 days!
          </p>
          <ButtonLink href="/contact-us">Contact Us to Book Your Event</ButtonLink>
        </div>
        <Image
          src="/images/69839f79d017c3d7f176487e.jpg"
          alt="A guest picking a wish card from a cup of cards"
          width={3000}
          height={4500}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mx-auto max-h-[700px] w-auto"
        />
      </section>

      <ContactSection />
      <PhotoStrip />
    </>
  );
}
