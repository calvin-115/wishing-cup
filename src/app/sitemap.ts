import type { MetadataRoute } from "next";
import { posts } from "@/content/posts";
import { isoDate, siteUrl } from "@/lib/seo";

const pages = [
  "/",
  "/make-a-wish",
  "/vote",
  "/menu",
  "/order",
  "/catering",
  "/private-event",
  "/blog",
  "/gallery",
  "/reviews",
  "/careers",
  "/contact-us",
  "/terms-of-service",
  "/privacy-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: `${siteUrl}${path === "/" ? "" : path}` })),
    ...posts.map((post) => ({
      url: `${siteUrl}/post/${post.slug}`,
      lastModified: isoDate(post.date),
    })),
  ];
}
