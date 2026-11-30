import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { legal } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Legal Terms & Conditions Court Street | Wishing Cup",
  description:
    "Read our Terms of Service to learn more about using Wishing Cup's website, services, and ordering features responsibly. Call us to learn more information!",
  path: "/terms-of-service",
  image: "/images/6900f3d3541c9344a16525b0.jpeg",
});

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        image="/images/6900f3d3541c9344a16525b0.jpeg"
        title="View our Terms of Service"
      />
      <section className="px-[5%] py-20">
        <h2 className="mx-auto mb-8 max-w-3xl text-3xl">Terms of Service</h2>
        <RichText html={legal["terms-of-service"]} />
      </section>
    </>
  );
}
