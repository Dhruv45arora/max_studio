import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import {
  getPublishedPost,
  getPublishedPosts,
  getRedirect,
  getSettings,
} from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  if (!posts.length) return [{ slug: "unpublished" }];
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [settings, post] = await Promise.all([
    getSettings(),
    getPublishedPost(slug),
  ]);
  if (!post) {
    const redirectTo = await getRedirect(`/blog/${slug}`);
    if (redirectTo) permanentRedirect(redirectTo);
    notFound();
  }
  return pageMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    settings,
    image: post.coverUrl,
    imageAlt: post.coverAlt,
  });
}

export default function BlogPostPage({ params }: Props) {
  return (
    <Suspense fallback={<PostFallback />}>
      <BlogPost params={params} />
    </Suspense>
  );
}

function PostFallback() {
  return (
    <article className="page-gutter py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-slate">Blog</p>
      <h1 className="display mt-3 text-5xl md:text-7xl">Journal</h1>
    </article>
  );
}

async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);
  if (!post) {
    const redirectTo = await getRedirect(`/blog/${slug}`);
    if (redirectTo) permanentRedirect(redirectTo);
    notFound();
  }

  return (
    <article className="page-gutter py-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: absoluteUrl(post.coverUrl),
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: { "@type": "Organization", name: SITE_NAME },
        }}
      />
      <h1 className="display text-5xl md:text-7xl">{post.title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">{post.excerpt}</p>
      <FramedImage
        src={post.coverUrl}
        alt={post.coverAlt}
        slot={`blog-${post.slug}`}
        sizes="100vw"
        className="mt-8 aspect-[16/9]"
      />
      <div
        className="prose-film measure mt-10 text-lg"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
