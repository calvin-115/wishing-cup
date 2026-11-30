import Image from "next/image";

type FinalistRowProps = {
  number: number;
  name: string;
  story: string;
  photoUrl: string | null;
  sizes: string;
  // Alternates the photo side down the page.
  reverse?: boolean;
  result?: { percent: number; count: number };
  badges?: string[];
  children?: React.ReactNode;
};

// Shared by /vote and the admin preview so the preview is exactly what voters
// see. Container queries (not screen width) decide the layout, so it stacks
// in the admin's narrow preview column and sits side by side on /vote.
export function FinalistRow({
  number,
  name,
  story,
  photoUrl,
  sizes,
  reverse = false,
  result,
  badges = [],
  children,
}: FinalistRowProps) {
  // Without a photo, the opening line of the story fills the image slot.
  const pullQuote = story.split(/(?<=[.!?])\s/)[0];

  return (
    <article className="@container">
      <div className="grid items-center gap-8 @2xl:grid-cols-2 @2xl:gap-14">
        <div
          className={`relative aspect-4/3 overflow-hidden bg-cream ${reverse ? "@2xl:order-2" : ""}`}
        >
          {photoUrl ? (
            <Image src={photoUrl} alt="" fill sizes={sizes} className="object-cover" />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-radial-[at_30%_20%] from-[#f7efe4] to-cream p-10 text-center">
              <blockquote className="font-serif text-xl leading-snug text-gold-dark italic @md:text-2xl">
                <span aria-hidden className="block text-6xl leading-[0.6] text-gold not-italic">
                  “
                </span>
                {pullQuote}
              </blockquote>
            </div>
          )}
        </div>

        <div>
          <p className="font-headline text-6xl leading-none text-gold">
            {String(number).padStart(2, "0")}
          </p>
          <h3 className="mt-2 mb-4 text-3xl leading-tight">
            {name}
            {badges.map((badge) => (
              <span
                key={badge}
                className="ml-3 inline-block bg-ink px-2.5 py-1 align-middle font-sans text-[11px] font-bold tracking-widest text-white uppercase"
              >
                {badge}
              </span>
            ))}
          </h3>
          <p className="mb-6 whitespace-pre-line">{story}</p>
          {result && (
            <div className="mb-5">
              <div className="flex justify-between text-sm font-semibold text-ink">
                <span>{result.percent}%</span>
                <span>
                  {result.count} {result.count === 1 ? "vote" : "votes"}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 bg-cream">
                <div className="h-full bg-gold" style={{ width: `${result.percent}%` }} />
              </div>
            </div>
          )}
          {children}
        </div>
      </div>
    </article>
  );
}
