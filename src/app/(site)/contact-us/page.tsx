import Image from "next/image";
import Link from "next/link";
import { DeliverySection } from "@/components/delivery-section";
import { SubmissionForm } from "@/components/submission-form";
import { PageHero } from "@/components/page-hero";
import { email, mapsUrl, phone, phoneHref } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { submitContact } from "../form-actions";

export const metadata = pageMetadata({
  title: "Contact Court Street Coffee Shop | Wishing Cup",
  description:
    "Have a question or want to say hello? Contact Wishing Cup in Boston, MA, and our friendly team will get back to you quickly. Book an appointment!",
  path: "/contact-us",
  image: "/images/68fa52b437fe43394cba41b6.jpeg",
});

const inputClass = "w-full border border-sand bg-white p-3 text-ink";

export default function ContactUsPage() {
  return (
    <>
      <PageHero
        image="/images/68fa52b437fe43394cba41b6.jpeg"
        title="Get in Touch with Wishing Cup for Coffee & More"
      />

      <section className="grid gap-12 px-[5%] py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl">Your Feedback is Important to us!</h2>
          <p>
            Tell us what&apos;s on your mind. We respond to all customer
            feedback and look forward to hearing from you!
          </p>
          <SubmissionForm
            action={submitContact}
            submitLabel="Submit"
            successMessage="Thanks for your feedback! We read every message."
            className="grid gap-4 sm:grid-cols-2"
            buttonClassName="bg-gold p-3 text-sm font-semibold tracking-widest text-white uppercase hover:bg-gold-dark disabled:opacity-60 sm:col-span-2"
          >
            <input name="first_name" placeholder="First Name" aria-label="First name" className={inputClass} />
            <input name="last_name" placeholder="Last Name" aria-label="Last name" className={inputClass} />
            <input name="phone" type="tel" required placeholder="Phone*" aria-label="Phone" className={inputClass} />
            <input name="email" type="email" required placeholder="Email*" aria-label="Email" className={inputClass} />
            <textarea
              name="message"
              placeholder="Message"
              aria-label="Message"
              rows={5}
              className={`${inputClass} sm:col-span-2`}
            />
          </SubmissionForm>
        </div>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2948.2144282356694!2d-71.06151392365192!3d42.35926927119294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e37126d9ce596b%3A0xc0d847dc4203a397!2sWishing%20Cup!5e0!3m2!1sen!2sbd!4v1750204480160!5m2!1sen!2sbd"
          title="Map to Wishing Cup, 45 Court St, Boston"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="min-h-96 w-full"
        />
      </section>

      <section className="relative bg-black px-[5%] py-20 text-white">
        <Image
          src="/images/68fbdc72304c6e5d9b9418dc.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="relative mx-auto grid max-w-4xl gap-10 text-center md:grid-cols-2">
          <h2 className="text-3xl text-white md:col-span-2 md:text-4xl">
            Need help with your online order or want to get your wish granted?
          </h2>
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">
              Contact
            </p>
            <p>
              <a href={phoneHref}>{phone}</a>
            </p>
            <p>
              <a href={`mailto:${email}`}>{email}</a>
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">
              Our Location
            </p>
            <p>
              <Link href={mapsUrl}>45 Court St, Boston MA 02203</Link>
            </p>
          </div>
        </div>
      </section>

      <DeliverySection />
    </>
  );
}
