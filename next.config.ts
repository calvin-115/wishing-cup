import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Finalist photos and resumes exceed the 1MB default. Vercel rejects request
  // bodies over 4.5MB before they reach the app, so stay under that.
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
  images: {
    // Conditional so the rest of the site still runs before Supabase is set up.
    remotePatterns: supabaseUrl
      ? [new URL(`${supabaseUrl}/storage/v1/object/public/finalist-photos/**`)]
      : [],
  },
  // The live site's nav links to /home; keep those URLs working.
  async redirects() {
    return [{ source: "/home", destination: "/", permanent: true }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
