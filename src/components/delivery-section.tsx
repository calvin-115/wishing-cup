import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { doorDashUrl, uberEatsUrl } from "@/lib/links";

export function DeliverySection() {
  return (
    <section className="bg-sand px-[5%] py-16 text-center">
      <Image
        src="/images/6984d151b70c65232af7e648.png"
        alt="nutella croissant, iced latte, hot sandwich, strawberry matcha"
        width={2813}
        height={1000}
        sizes="100vw"
        className="mx-auto mb-10 w-full max-w-5xl"
      />
      <ButtonLink href="/order">Order Ahead</ButtonLink>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-12">
        <Link href={uberEatsUrl}>
          <Image
            src="/images/691e286c840ed164de3f2414.png"
            alt="Order on Uber Eats"
            width={160}
            height={44}
          />
        </Link>
        <Link href={doorDashUrl}>
          <Image
            src="/images/69248d3fe4747c0c12cac0a9.png"
            alt="Order on DoorDash"
            width={256}
            height={30}
          />
        </Link>
      </div>
    </section>
  );
}
