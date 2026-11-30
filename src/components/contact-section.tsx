import Image from "next/image";
import { submitEventInquiry } from "@/app/(site)/form-actions";
import { SubmissionForm } from "@/components/submission-form";

export function ContactSection() {
  return (
    <section className="relative bg-ink px-[5%] py-20 text-white">
      <Image
        src="/images/68fb96e1304c6e4e4e885206.jpeg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="relative mx-auto max-w-2xl space-y-6 text-center">
        <p className="text-sm font-semibold tracking-widest text-gold uppercase">
          Get in touch
        </p>
        <h2 className="text-3xl text-white md:text-5xl">Have a Question?</h2>
        <p>Reach out today – we&apos;d love to hear from you.</p>
        <SubmissionForm
          action={submitEventInquiry}
          submitLabel="Inquire Now"
          successMessage="Thanks! We got your inquiry and will be in touch soon."
          className="grid gap-4 text-left text-ink sm:grid-cols-2"
          buttonClassName="bg-gold p-3 text-sm font-semibold tracking-widest text-white uppercase hover:bg-gold-dark disabled:opacity-60 sm:col-span-2"
        >
          <input name="full_name" required placeholder="Full Name*" aria-label="Full name" className="bg-white p-3" />
          <input name="phone" type="tel" required placeholder="Phone*" aria-label="Phone" className="bg-white p-3" />
          <input name="email" type="email" required placeholder="Email*" aria-label="Email" className="bg-white p-3" />
          <input name="event_type" required placeholder="Event type *" aria-label="Event type" className="bg-white p-3" />
        </SubmissionForm>
      </div>
    </section>
  );
}
