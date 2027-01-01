import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { Arrow, Burst } from "@/components/marks";
import {
  getPublishedPost,
  getPublishedPosts,
  getRedirect,
  getSettings,
} from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import styles from "../journal.module.css";
import BlogPostLoading from "./loading";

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
    <Suspense fallback={<BlogPostLoading />}>
      <BlogPost params={params} />
    </Suspense>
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

  const date = post.publishedAt && new Date(post.publishedAt);
  return (
    <article className={`wrap ${styles.post}`}>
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
      <header>
        <div className={`eyebrow ${styles.meta}`}>
          <Link href="/blog"><Arrow /> Journal</Link>
          {date && (
            <time dateTime={date.toISOString()}>
              {date.toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}
            </time>
          )}
        </div>
        <h1 className={`headline ${styles.title}`} data-reveal>{post.title}</h1>
        {post.excerpt && <p className={`serif ${styles.deck}`} data-reveal>{post.excerpt}</p>}
      </header>
      <div data-reveal="mask">
        <FramedImage
          src={post.coverUrl}
          alt={post.coverAlt}
          slot={`blog-${post.slug}`}
          sizes="92vw"
          className={styles.cover}
          priority
        />
      </div>
      <div className={styles.story}>
        <p className={`eyebrow ${styles.byline}`}><Burst /> By {SITE_NAME}</p>
        <div>
          <div
            className={styles.prose}
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />
          <Link className="pill" href="/blog" data-magnetic>Back to journal <Arrow /></Link>
        </div>
      </div>
    </article>
  );
}
