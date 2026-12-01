import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost } from "@/lib/blog";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GiscusComments from "@/components/GiscusComments";
import YouTubeEmbed from "@/components/YouTubeEmbed";

const mdxComponents = { YouTubeEmbed };

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: post.heroImage
      ? { images: [{ url: post.heroImage }] }
      : undefined,
    twitter: post.heroImage
      ? { images: [post.heroImage] }
      : undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const blogPostSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url: `https://aamodsathe.com/blog/${slug}`,
    author: {
      "@type": "Person",
      name: "Aamod Sathe",
      url: "https://aamodsathe.com",
    },
    publisher: {
      "@type": "Person",
      name: "Aamod Sathe",
      url: "https://aamodsathe.com",
    },
    image: post.heroImage
      ? `https://aamodsathe.com${post.heroImage}`
      : "https://aamodsathe.com/aamod-sathe.jpeg",
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://aamodsathe.com/blog/${slug}` },
  };

  return (
    <div className="container-page py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }}
      />

      <Link
        href="/blog"
        className="text-xs text-muted-foreground hover:text-foreground transition-colors mb-10 inline-block"
      >
        ← All posts
      </Link>

      <article className="max-w-[640px]">
        <header className="mb-10">
          <p className="text-xs text-muted-foreground mb-3">
            {post.date
              ? new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : ""}
          </p>
          <h1 className="font-display text-[clamp(26px,4vw,38px)] font-semibold leading-tight tracking-[-0.02em] mb-4">
            {post.title}
          </h1>
          {post.description && (
            <p className="text-base text-muted-foreground leading-relaxed">
              {post.description}
            </p>
          )}
        </header>

        {post.heroImage && (
          <div className="mb-10 rounded-xl overflow-hidden border border-border">
            <Image
              src={post.heroImage}
              alt={post.title}
              width={1200}
              height={630}
              className="w-full object-cover"
              priority
            />
          </div>
        )}

        <div className="prose-custom">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>

        <div className="mt-16 pt-10 border-t border-border">
          <GiscusComments />
        </div>
      </article>
    </div>
  );
}
