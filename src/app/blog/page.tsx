import type { Metadata } from "next";
import Link from "next/link";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { getPublishedPosts, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: "Blog | Madox Studioz",
    description:
      "Notes from Madox Studioz on filmmaking, wedding cinematography and production in Dehradun.",
    path: "/blog",
    settings,
  });
}

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <section className="page-gutter py-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <h1 className="display text-5xl md:text-8xl">Blog</h1>
      {posts.length ? (
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {posts.map((post) => (
            <article key={post.id}>
              <FramedImage
                src={post.coverUrl}
                alt={post.coverAlt}
                slot={`blog-${post.slug}`}
                sizes="(min-width: 768px) 45vw, 100vw"
                className="aspect-[16/10]"
              />
              <h2 className="display mt-4 text-4xl">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-2 text-slate">{post.excerpt}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate">No journal entries are published yet.</p>
      )}
    </section>
  );
}
