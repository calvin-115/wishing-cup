import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy & Data Protection Court Street | Wishing Cup",
  description:
    "We value your privacy. Read our policy to see how Wishing Cup collects, protects, and uses your personal information. Call us for more information!",
  path: "/privacy-policy",
  image: "/images/6900f3d3541c9344a16525b0.jpeg",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        image="/images/6900f3d3541c9344a16525b0.jpeg"
        title="Your Privacy Matters: Wishing Cup’s Privacy Policy"
      />
      <section className="px-[5%] py-20">
        <h2 className="mx-auto mb-8 max-w-3xl text-3xl">Privacy Policy</h2>
        <RichText html={legal["privacy-policy"]} />
      </section>
    </>
  );
}
