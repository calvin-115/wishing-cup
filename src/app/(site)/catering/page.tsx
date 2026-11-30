import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { PhotoStrip } from "@/components/photo-strip";
import { ezCaterUrl } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Catering Services in Boston | Wishing Cup Catering for Events with a Cause",
  description:
    "Make your event unforgettable with Wishing Cup's customizable catering in Boston. Enjoy great food and support a meaningful cause. Order now for free delivery on qualifying orders!",
  path: "/catering",
  image: "/images/698396f40708e4402caacb87.jpg",
});

const orderSteps = [
  {
    title: "Fill Out the Catering Form",
    text: "Start by completing our easy-to-use catering form. Provide key details like the number of guests, event date and time, and any special requests or dietary needs. This ensures we get everything just right for your event.",
  },
  {
    title: "Our Team Reaches Out to You",
    text: "Once we receive your form, our team will reach out to confirm your order details and discuss your menu preferences. Whether you need a brunch spread or customized platters, we’ll guide you in choosing the best options for your event.",
  },
  {
    title: "Choose Pickup or Delivery",
    text: "After confirming your order, you can select whether you'd prefer pickup from our Boston location or delivery to your event. We offer delivery across Massachusetts, ensuring that your food arrives fresh and ready to be enjoyed.",
  },
];

const dietaryOptions = [
  "Gluten-Free Options",
  "Vegan & Vegetarian Selections",
  "Nut-Free Dishes",
  "Dairy-Free Choices",
];

const paymentTerms = [
  {
    title: "30% Deposit",
    text: "To secure your catering order, a 30% deposit is required at the time of booking. This deposit is fully refundable if you cancel more than 4 days before your event.",
  },
  {
    title: "Final Payment",
    text: "The remaining balance is due upon delivery or pickup.",
  },
  {
    title: "Cancellation Policy",
    text: "If your plans change, you can cancel with a full deposit refund if you notify us 4 days before your event. After that, the deposit is non-refundable.",
  },
];

const reasons = [
  {
    title: "Purpose-Driven",
    text: "Every order supports real, life-changing wishes.",
  },
  {
    title: "Customizable Menus",
    text: "We cater to dietary restrictions and create the perfect menu for your event.",
  },
  {
    title: "Local Impact",
    text: "As a Boston-based, family-owned business, we are dedicated to supporting our local community and bringing people together.",
  },
];

const headingClass = "text-3xl md:text-5xl";

function OrderCateringButton() {
  return <ButtonLink href={ezCaterUrl}>Order Your Catering Today</ButtonLink>;
}

export default function CateringPage() {
  return (
    <>
      <PageHero
        image="/images/698396f40708e4402caacb87.jpg"
        title="Catering That Feeds More Than Just Your Guests: It Feeds Your Community"
      >
        <p className="text-lg">
          At Wishing Cup, we believe that every event should not only be
          unforgettable but also impactful. Our catering services in Boston
          offer more than just delicious food and drinks. By choosing Wishing
          Cup for your event, you&apos;re helping make real wishes come true.
          Every meal served is an opportunity to create lasting memories and
          make a difference in the community.
        </p>
      </PageHero>

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <Image
          src="/images/6983984f18c3351ff33325a3.jpg"
          alt="Catering spread of quiches, croissants, flatbread and sandwiches on wooden boards"
          width={4500}
          height={3000}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
        <div className="space-y-6">
          <h2 className={headingClass}>How to Order Catering from Wishing Cup</h2>
          <p>
            We’ve designed our catering process to be as simple as possible—so
            you can focus on what truly matters: your event. Whether it’s a
            corporate meeting, a private celebration, or a community gathering,
            we’re here to help make your event a success. Here&apos;s how it
            works:
          </p>
          <ol className="space-y-3">
            {orderSteps.map((step, i) => (
              <li key={step.title}>
                <span className="font-semibold text-ink">
                  {i + 1}. {step.title}:
                </span>{" "}
                {step.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className={headingClass}>Delivery Areas and Fees</h2>
          <p>
            We’re proud to serve the Greater Boston area and surrounding
            locations with our affordable delivery options. Here&apos;s what
            you need to know:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="font-semibold text-ink">Free Delivery:</span>{" "}
              Orders over $150 qualify for free delivery within Massachusetts.
            </li>
            <li>
              <span className="font-semibold text-ink">Delivery Fee:</span> For
              orders under $150, we charge a $25 delivery fee.
            </li>
          </ul>
          <p>
            No worries, we’ll ensure your food arrives at your event on time, so
            you can focus on enjoying the moment. If you’re unsure whether your
            location qualifies for free delivery, just reach out, and we’ll be
            happy to assist.
          </p>
          <OrderCateringButton />
        </div>
        <Image
          src="/images/69839ae8d017c362cc753fae.png"
          alt="WE BREW WISHES HERE sign with plants"
          width={1000}
          height={1000}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </section>

      <section className="bg-gold px-[5%] py-20 text-white">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className={`${headingClass} text-white`}>
            Fully Customizable Menus for Every Event
          </h2>
          <p>
            We know that every event is unique, which is why our catering menus
            are completely customizable to suit your needs. Whether you&apos;re
            planning a corporate lunch, a birthday party, or a community
            celebration, we’ll work with you to create a menu that fits your
            vision and your guests’ preferences.
          </p>
          <p>We can accommodate a wide range of dietary needs, including:</p>
        </div>
        <ul className="mx-auto my-10 grid max-w-5xl gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {dietaryOptions.map((option) => (
            <li key={option} className="border border-white/50 p-6 text-xl font-semibold">
              {option}
            </li>
          ))}
        </ul>
        <p className="mx-auto max-w-3xl text-center">
          No matter your group’s dietary restrictions, we’ll tailor our catering
          to ensure everyone is satisfied. Our mission is to make every guest
          feel included, with food they love.
        </p>
      </section>

      <Image
        src="/images/697a39a8b700a2a5726a66de.png"
        alt=""
        width={4000}
        height={1552}
        sizes="100vw"
        className="w-full"
      />

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className={headingClass}>Payment, Deposits, and Cancellations</h2>
          <p>
            At Wishing Cup, we believe in transparency and flexibility.
            Here’s everything you need to know about payment and cancellation
            policies:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            {paymentTerms.map((term) => (
              <li key={term.title}>
                <span className="font-semibold text-ink">{term.title}:</span>{" "}
                {term.text}
              </li>
            ))}
          </ul>
          <p>
            We aim to make your catering experience as smooth and stress-free as
            possible, from booking to delivery.
          </p>
          <OrderCateringButton />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Image
            src="/images/6893ad7a0291e811d0eef9d3.jpeg"
            alt="Golden latte with heart art, Lotus biscuit"
            width={1024}
            height={1536}
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
          <Image
            src="/images/68fb95789b2f631f0a26514f.jpeg"
            alt="How Wishing Works hand selecting golden card"
            width={3000}
            height={3499}
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
        </div>
      </section>

      <section className="grid gap-12 bg-cream px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <Image
            src="/images/67ee831ce416f15f7da3fde5.svg"
            alt="Coffee cup logo"
            width={67}
            height={62}
          />
          <h2 className="text-3xl">Why Choose Wishing Cup Catering?</h2>
          <p>
            When you choose Wishing Cup, you’re not just getting a meal, you’re
            making a difference. Every order placed with us contributes to our
            mission of granting real wishes within our community. Your event
            won’t just be memorable; it will have a purpose.
          </p>
          <Image
            src="/images/69839fa92dd9858d950f8d99.jpg"
            alt="A Make a Wish card on a wooden tray beside a lit candle"
            width={4500}
            height={3000}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
        <div className="space-y-6">
          <Image
            src="/images/67ee831cf504ae24a89f2800.svg"
            alt=""
            width={60}
            height={60}
          />
          <h2 className="text-3xl">What makes Wishing Cup catering special?</h2>
          <ul className="list-disc space-y-2 pl-5">
            {reasons.map((reason) => (
              <li key={reason.title}>
                <span className="font-semibold text-ink">{reason.title}:</span>{" "}
                {reason.text}
              </li>
            ))}
          </ul>
          <p>
            Your catering order becomes part of a bigger story, where every meal
            shared brings us closer to granting someone’s wish.
          </p>
          <Image
            src="/images/69839f797732b5252537d0a3.jpg"
            alt="The Wishing Cup counter and espresso bar on Court Street"
            width={4500}
            height={3000}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="grid items-center gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className={headingClass}>Let’s Make Your Event Unforgettable</h2>
          <p>
            Planning an event? Let us take care of the catering! With delicious
            food, personalized service, and a mission that matters, Wishing Cup
            is the perfect choice for your next event.
          </p>
          <p>
            Order now and let us help you make your next gathering meaningful
            and memorable. Together, we can make a wish come true one meal at a
            time.
          </p>
          <OrderCateringButton />
        </div>
        <Image
          src="/images/6904d4ce1e8e884c0c3e1d7e.png"
          alt="A wish winner holding shopping bags under the We Brew Wishes Here sign"
          width={660}
          height={1129}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="mx-auto max-h-[600px] w-auto"
        />
      </section>

      <ContactSection />
      <PhotoStrip />
    </>
  );
}
