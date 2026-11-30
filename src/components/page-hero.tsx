import Image from "next/image";

type PageHeroProps = {
  image: string;
  title: string;
  children?: React.ReactNode;
};

export function PageHero({ image, title, children }: PageHeroProps) {
  return (
    <section className="relative bg-black px-[5%] py-28 text-center text-white md:py-40">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="object-cover opacity-45"
      />
      <div className="relative mx-auto max-w-4xl space-y-6">
        <h1 className="text-4xl text-white md:text-6xl">{title}</h1>
        {children}
      </div>
    </section>
  );
}
