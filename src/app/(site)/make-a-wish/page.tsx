import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ContactSection } from "@/components/contact-section";
import { DeliverySection } from "@/components/delivery-section";
import { PageHero } from "@/components/page-hero";
import { SubmissionForm } from "@/components/submission-form";
import { wishForOptions } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { submitWish } from "../form-actions";

export const metadata = pageMetadata({
  title: "Submit Your Wish & Community Dreams | Wishing Cup",
  description:
    "Share a wish and be part of our joyful community wall. At Wishing Cup, your voice matters—one wish at a time. Visit our store today or order online!",
  path: "/make-a-wish",
  image: "/images/68fa4f9037fe434ea4b99342.jpeg",
});

const wishInputClass = "w-full border border-sand bg-white p-3 text-ink";

const steps = [
  {
    icon: "/images/68b1ea2916f5c5278cafd444.png",
    title: "Write Your Wish",
    text: "On your card, share a wish - for yourself, someone you love, or even the whole commumnity.",
  },
  {
    icon: "/images/68b1ea29aeed04b0db907bbb.png",
    title: "Drop It in the Wishing Cup",
    text: "Place it in the wishing cup near the register, where wishes come together and grow stronger.",
  },
  {
    icon: "/images/68b1ec7beb829f11cd2dd279.png",
    title: "Manifest Your Dream",
    text: "Every month, our community will vote on social media to select the one wish that will be granted! Remember, every wish begins to manifest the moment it's written down.",
  },
];

const grantedWishPhotos = [
  "/images/6904d4ce1e8e88030b3e1d7d.png",
  "/images/6904d4cea689faaea216f985.png",
  "/images/6904d4ceedf42009e99181ba.png",
  "/images/6904d4ce1e8e884c0c3e1d7e.png",
];

const grantedWishes = [
  "July 2025: Donated food and supplies to local animal shelters",
  "August 2025: Delivered coffee to families at Christopher’s Haven",
  "November 2025: 150 educational gift boxes for Shore Collaborative (books, puzzles, pens, toys)",
  "December 2025: 150 winter care bags for children ages 4–5 (gloves, scarves, blankets, jackets)",
  "January 2026: 100 meals through Boston Care Organization",
];

const faq: { topic: string; items: { q: string; a: React.ReactNode }[] }[] = [
  {
    topic: "How Wishes Work",
    items: [
      {
        q: "How do I make a wish?",
        a: "Just walk in. We have wish cards at the cafe — write down your wish, fold it up, and drop it in. That’s it. No app, no sign-up, no purchase required. Anyone can make a wish.",
      },
      {
        q: "Do I have to buy something to make a wish?",
        a: "No. Anyone can walk into Wishing Cup and write a wish. You don’t need to be a paying customer. The wish experience is open to everyone.",
      },
      {
        q: "What can I wish for? Are there any rules?",
        a: "Wishes can be anything — personal or community-focused. Maybe you need help with something in your life, maybe you want to do something kind for someone else, maybe you have a dream that feels just out of reach. There’s no strict category. We’ve granted wishes that helped local shelters and children’s organizations, and we’re just as open to granting personal wishes that mean the world to one person. The only real rule is that it comes from a genuine place.",
      },
      {
        q: "How are wishes chosen? Who picks the winner?",
        a: "Every month, we shortlist wishes from everything that’s been submitted. Then we post the shortlist on our Instagram (@wishingcupco), and the community votes in the comments. The community decides — not us. That’s an important distinction. This isn’t a panel of judges picking a winner. It’s real people choosing to help each other.",
      },
      {
        q: "How often does a wish get granted?",
        a: "One wish is granted every month. We’ve been doing this since the day we opened in July 2025, and we haven’t missed a month.",
      },
      {
        q: "What happens when a wish is selected?",
        a: "We call the winner first. Then we get on a longer call to hear their full story — how they came up with the wish, what it means to them, what’s behind it. After that, we work to grant the wish as soon as possible. The entire process — from the call to the granting moment — is documented, so the community can see the real impact of their votes.",
      },
    ],
  },
  {
    topic: "Is This Real?",
    items: [
      {
        q: "Have wishes actually been granted? Can I see examples?",
        a: (
          <>
            <p>
              Yes — every single month since we opened. Here are some of the
              wishes we’ve granted so far:
            </p>
            <ul className="my-3 list-disc space-y-1 pl-5">
              {grantedWishes.map((wish) => (
                <li key={wish}>{wish}</li>
              ))}
            </ul>
            <p>
              You can see footage of past wish grantings on our Instagram
              highlights and in our feed.
            </p>
          </>
        ),
      },
      {
        q: "How is this funded?",
        a: "The wish program is funded by the cafe’s sales each month. There’s no outside grant, no corporate sponsor writing checks. When the cafe has a strong month, we can grant a bigger wish. It’s a direct connection between the community supporting the cafe and the cafe giving back. Every sip literally supports a wish.",
      },
      {
        q: "Is there a catch? Do I have to sign up for anything?",
        a: "No catch. No email list to join, no contest entry form, no fine print. You write a wish, the community votes, and we grant it. That’s the whole thing.",
      },
    ],
  },
  {
    topic: "Get Involved",
    items: [
      {
        q: "How do I vote on wishes?",
        a: "Follow us on Instagram at @wishingcupco. At the end of each month, we post the shortlisted wishes and the community votes in the comments. Your voice directly decides which wish gets granted.",
      },
      {
        q: "Can I nominate someone else for a wish?",
        a: "Right now, wishes are written by the person making them — it’s part of the ritual of walking in, sitting down, and putting your dream on paper. But if someone you know could use a wish, bring them by. The experience of writing it yourself is part of what makes it meaningful.",
      },
      {
        q: "Can I donate or contribute to help grant a wish?",
        a: "The simplest way to support the wish program is to visit the cafe. Every purchase directly funds that month’s wish. Beyond that, sharing our posts, voting on wishes, and telling people about Wishing Cup all help grow the community — and a bigger community means bigger wishes.",
      },
      {
        q: "Where is Wishing Cup and when are you open?",
        a: "We’re at 45 Court Street in Downtown Boston. For current hours, check our Instagram @wishingcupco or visit wishingcup.com.",
      },
    ],
  },
];

export default function MakeAWishPage() {
  return (
    <>
      <PageHero
        image="/images/68fa4f9037fe434ea4b99342.jpeg"
        title="Make a Wish with Us and Bring Magic to Every Sip"
      >
        <p className="text-lg">
          Every order at Wishing Cup helps fund real dreams from real people –
          just like you.
        </p>
      </PageHero>

      <section className="bg-gold px-[5%] py-20 text-center text-white">
        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-3xl text-white md:text-5xl">
            Give Voice to Your Dreams at Wishing Cup
          </h2>
          <p>
            There&apos;s something powerful that happens when you vocalize your
            wishes and write them down in ink. We invite our community members
            to give voice to their biggest, wildest dreams – and for some,
            we&apos;ll bring those dreams to life.
          </p>
        </div>
        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="space-y-4">
              <Image
                src={step.icon}
                alt=""
                width={120}
                height={120}
                className="mx-auto rounded-full bg-white"
              />
              <h3 className="text-2xl text-white">{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="wish-form" className="scroll-mt-8 bg-cream px-[5%] py-20">
        <div className="mx-auto max-w-2xl space-y-8">
          <div className="space-y-4 text-center">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">
              Can&apos;t make it in?
            </p>
            <h2 className="text-3xl md:text-5xl">Make a Wish Online</h2>
            <p>
              Share your wish here and it goes in the cup just like a card at
              the register. Each month we pick finalists for our community to
              vote on.
            </p>
          </div>
          <SubmissionForm
            action={submitWish}
            submitLabel="Send My Wish"
            successMessage="Your wish is in the cup! We read every one, and we'll reach out if it's picked as a finalist."
            className="grid gap-4 sm:grid-cols-2"
            buttonClassName="bg-gold p-3 text-sm font-semibold tracking-widest text-white uppercase hover:bg-gold-dark disabled:opacity-60 sm:col-span-2"
          >
            <input name="full_name" required placeholder="Your Name*" aria-label="Your name" className={wishInputClass} />
            <input name="email" type="email" required placeholder="Email*" aria-label="Email" className={wishInputClass} />
            <input name="phone" type="tel" placeholder="Phone" aria-label="Phone" className={wishInputClass} />
            <select name="wish_for" required defaultValue="" aria-label="Who is this wish for?" className={wishInputClass}>
              <option value="" disabled>
                Who is this wish for?*
              </option>
              {wishForOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <input
              name="wish_title"
              required
              maxLength={120}
              placeholder="Your wish in one sentence*"
              aria-label="Your wish in one sentence"
              className={`${wishInputClass} sm:col-span-2`}
            />
            <textarea
              name="story"
              required
              rows={6}
              placeholder="Tell us the story behind your wish*"
              aria-label="Tell us the story"
              className={`${wishInputClass} sm:col-span-2`}
            />
            <label className="flex items-start gap-3 text-sm sm:col-span-2">
              <input type="checkbox" required className="mt-1" />
              <span>
                I&apos;ve read the{" "}
                <Link href="/terms-of-service" className="underline">
                  Terms &amp; Conditions
                </Link>{" "}
                and understand my wish may be shared publicly if it&apos;s
                picked as a finalist.
              </span>
            </label>
          </SubmissionForm>
        </div>
      </section>

      <section className="px-[5%] py-20">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <h2 className="text-3xl md:text-5xl">See Wishes We&apos;ve Granted</h2>
          <p>
            We celebrate each time our community members share their hopes,
            dreams, and wishes with us in our cafe. And we&apos;re honored to
            bring some of those dreams to life. See a few of the wishes
            we&apos;ve granted for our community, then stop by our cafe to add
            yours to the pot.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {grantedWishPhotos.map((src) => (
            <Image
              key={src}
              src={src}
              alt="A wish granted by Wishing Cup"
              width={660}
              height={1129}
              sizes="(min-width: 768px) 25vw, 50vw"
            />
          ))}
        </div>
      </section>

      <section className="grid items-center gap-12 bg-cream px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">
            Terms &amp; conditions
          </p>
          <h2 className="text-3xl md:text-5xl">Just a few things to keep in mind...</h2>
          <p>
            We keep things simple: Write a wish, place it in the pot, and cross
            your fingers. No purchase necessary. We read all wishes with care,
            and while we would love to grant every one, we do have a few
            guidelines to stick to. Even so, we invite you to go big and share
            your wildest dreams with us. We just might make them happen. Be sure
            to read our full Terms &amp; Conditions to learn more about our
            program and how it works.
          </p>
          <ButtonLink href="/terms-of-service">View Full Terms</ButtonLink>
        </div>
        <Image
          src="/images/68fa4feb3783580d35da422f.jpeg"
          alt="Wish cards in an oversized cup next to a Make a Wish card on a wooden tray"
          width={3000}
          height={3602}
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </section>

      <section className="px-[5%] py-20">
        <h2 className="mb-12 text-center text-3xl md:text-5xl">FAQ</h2>
        <div className="mx-auto max-w-3xl space-y-12">
          {faq.map((group) => (
            <div key={group.topic}>
              <h3 className="mb-4 text-2xl">{group.topic}</h3>
              <div className="divide-y divide-sand border-y border-sand">
                {group.items.map((item) => (
                  <details key={item.q} className="group py-4">
                    <summary className="flex cursor-pointer list-none justify-between gap-4 font-semibold text-ink">
                      {item.q}
                      <span className="text-gold group-open:rotate-45">+</span>
                    </summary>
                    <div className="mt-3">{item.a}</div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactSection />
      <DeliverySection />
    </>
  );
}
