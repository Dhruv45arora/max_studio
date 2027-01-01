import type { Metadata } from "next";
import Link from "next/link";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { Arrow, Burst } from "@/components/marks";
import { getPublishedPosts, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import styles from "./journal.module.css";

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
    <section className={`wrap ${styles.journal}`}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <header className={styles.mast} data-reveal>
        <h1 className={`headline ${styles.flag}`}>Journal<Burst className={styles.burst} /></h1>
        <p>Notes on filmmaking from our sets and edit room in Dehradun.</p>
      </header>
      {posts.length ? (
        <div className={styles.entries}>
          {posts.map((post, index) => {
            const date = post.publishedAt && new Date(post.publishedAt);
            return (
              <article key={post.id} className={styles.entry}>
                <div data-reveal="mask">
                  <FramedImage
                    src={post.coverUrl}
                    alt={post.coverAlt}
                    slot={`blog-${post.slug}`}
                    sizes={index === 0 ? "(min-width: 800px) 54vw, 92vw" : "(min-width: 800px) 46vw, 92vw"}
                    className={styles.thumbnail}
                    priority={index === 0}
                  />
                </div>
                <div className={styles.copy}>
                  {date && (
                    <time className="eyebrow" dateTime={date.toISOString()}>
                      {date.toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Asia/Kolkata" })}
                    </time>
                  )}
                  <h2>
                    <Link href={`/blog/${post.slug}`}>{post.title}<Arrow /></Link>
                  </h2>
                  <p>{post.excerpt}</p>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className={styles.empty}>
          <div className={styles.leader} data-reveal="mask" aria-hidden="true">
            <svg viewBox="0 0 800 450" fill="none">
              <path className={styles.sweep} fill="currentColor" fillOpacity=".19" d="M400 225V-500H1100V570Z" />
              <path stroke="currentColor" strokeWidth="2" d="M400 0V450M0 225H800" />
              <g stroke="var(--paper)" strokeWidth="3">
                <circle cx="400" cy="225" r="180" />
                <circle cx="400" cy="225" r="163" />
              </g>
              <ellipse cx="400" cy="225" rx="69" ry="101" stroke="currentColor" strokeWidth="39" />
              <path stroke="currentColor" strokeWidth="4" d="M32 58V32H58M742 32H768V58M32 392V418H58M742 418H768V392" />
            </svg>
          </div>
          <div className={styles.copy} data-reveal>
            <h2>Before the <span className="serif">first cut.</span></h2>
            <p>We haven’t published our first note yet. In the meantime, see what we’ve been filming.</p>
            <Link className="pill" data-magnetic href="/gallery">View our work <Arrow /></Link>
          </div>
        </div>
      )}
    </section>
  );
}
