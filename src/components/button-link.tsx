import Link from "next/link";

const variants = {
  gold: "bg-gold text-white hover:bg-gold-dark",
  dark: "bg-ink text-white hover:bg-black",
  light: "bg-white text-ink hover:bg-cream",
};

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof variants;
  children: React.ReactNode;
};

export function ButtonLink({ href, variant = "gold", children }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-block px-8 py-3 text-sm font-semibold tracking-widest uppercase transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
