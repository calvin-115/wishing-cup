import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { RichText } from "@/components/rich-text";
import { posts } from "@/content/posts";
import { isoDate, pageMetadata, shareImageUrl, siteName, siteUrl } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

async function getPost(params: PageProps<"/post/[slug]">["params"]) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({
  params,
}: PageProps<"/post/[slug]">): Promise<Metadata> {
  const post = await getPost(params);
  const metadata = pageMetadata({
    title: `${post.title} | Wishing Cup`,
    description: post.description,
    path: `/post/${post.slug}`,
    image: post.image,
  });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: isoDate(post.date) },
  };
}

export default async function PostPage({ params }: PageProps<"/post/[slug]">) {
  const post = await getPost(params);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: isoDate(post.date),
    image: `${siteUrl}${shareImageUrl(post.image)}`,
    url: `${siteUrl}/post/${post.slug}`,
    author: { "@type": "Organization", name: siteName, url: siteUrl },
    publisher: { "@id": `${siteUrl}/#cafe` },
  };

  return (
    <article className="px-[5%] py-16">
      <JsonLd data={articleJsonLd} />
      <div className="mx-auto max-w-3xl space-y-6">
        <Link href="/blog" className="text-sm text-terracotta">
          ← Back to articles
        </Link>
        <h1 className="text-4xl md:text-5xl">{post.title}</h1>
        <p className="text-sm">{post.date}</p>
        <Image
          src={post.image}
          alt={post.title}
          width={post.width}
          height={post.height}
          sizes="(min-width: 768px) 768px, 100vw"
          loading="eager"
          className="mx-auto max-h-[600px] w-auto"
        />
      </div>
      <div className="mt-10">
        <RichText html={post.html} />
      </div>
    </article>
  );
}
