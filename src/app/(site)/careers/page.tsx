import { PageHero } from "@/components/page-hero";
import { SubmissionForm } from "@/components/submission-form";
import { careerQuestions } from "@/lib/forms";
import { pageMetadata } from "@/lib/seo";
import { submitCareers } from "../form-actions";

export const metadata = pageMetadata({
  title: "Join Our Court Street Cafe Team | Wishing Cup",
  description:
    "Join our team at Wishing Cup in Boston, MA. We're always looking for passionate baristas, bakers, and creatives to grow with us. Make an appointment!",
  path: "/careers",
  image: "/images/68fa52b437fe43394cba41b6.jpeg",
});

const inputClass = "w-full border border-sand bg-white p-3 text-ink";
const labelClass = "mb-2 block font-semibold text-ink";

export default function CareersPage() {
  return (
    <>
      <PageHero
        image="/images/68fa52b437fe43394cba41b6.jpeg"
        title="Join Our Passionate Team and Work at Wishing Cup"
      />

      <section className="px-[5%] py-20">
        <SubmissionForm
          action={submitCareers}
          submitLabel="Submit"
          successMessage="Thanks for applying! We review every application and will reach out if it's a fit."
          className="mx-auto max-w-2xl space-y-6"
          buttonClassName="w-full bg-gold p-3 text-sm font-semibold tracking-widest text-white uppercase hover:bg-gold-dark disabled:opacity-60"
        >
          {careerQuestions.map((question) => {
            const label = `${question.label}${question.required ? " *" : ""}`;

            if (question.type === "radio") {
              return (
                <fieldset key={question.name}>
                  <legend className={labelClass}>{label}</legend>
                  {question.options.map((option) => (
                    <label key={option} className="mr-6 inline-flex items-center gap-2">
                      <input
                        type="radio"
                        name={question.name}
                        value={option}
                        required={question.required}
                      />
                      {option}
                    </label>
                  ))}
                </fieldset>
              );
            }

            return (
              <label key={question.name} className="block">
                <span className={labelClass}>{label}</span>
                {question.type === "textarea" ? (
                  <textarea
                    name={question.name}
                    required={question.required}
                    rows={3}
                    className={inputClass}
                  />
                ) : (
                  <input
                    name={question.name}
                    type={question.type}
                    accept={question.type === "file" ? question.accept : undefined}
                    required={question.required}
                    className={inputClass}
                  />
                )}
              </label>
            );
          })}
        </SubmissionForm>
      </section>
    </>
  );
}
