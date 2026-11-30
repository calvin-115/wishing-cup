import type { Metadata } from "next";

const liveSiteUrl = "https://wishingcup.com";

// Demo deployments set NEXT_PUBLIC_SITE_URL to their own address, so canonical
// links and share images point at the demo instead of the live site.
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? liveSiteUrl;

// A copy on another domain would compete with the live site in search results.
export const allowIndexing = siteUrl === liveSiteUrl;
export const siteName = "Wishing Cup";

// Originals run to several MB, more than some share previews will fetch, so
// shares point at a 1200px copy from Next's image optimizer instead.
export function shareImageUrl(src: string) {
  return `/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`;
}

type PageSeo = {
  // Full title as shown in search results; not run through the layout's template.
  title: string;
  description: string;
  path: string;
  image?: string;
};

// Next replaces nested fields like openGraph instead of merging them across
// layouts, so every page gets its complete set from here.
export function pageMetadata({ title, description, path, image }: PageSeo): Metadata {
  // Left out entirely when there's no image, so a generated opengraph-image
  // file (like /vote's) isn't overridden by an empty list.
  const images = image ? { images: [{ url: shareImageUrl(image), width: 1200 }] } : {};
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName, locale: "en_US", url: path, title, description, ...images },
    twitter: { card: "summary_large_image", title, description, ...images },
  };
}

// Post dates are stored as written on the live site ("February 27, 2026").
// Parsing at noon UTC keeps the same calendar day in every timezone.
export function isoDate(writtenDate: string) {
  const date = new Date(`${writtenDate} 12:00 UTC`);
  if (Number.isNaN(date.getTime())) throw new Error(`Unreadable date: ${writtenDate}`);
  return date.toISOString().slice(0, 10);
}
