import Link from "next/link";
import { HeroLetterbox } from "@/components/hero-letterbox";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { ServicesCredits } from "@/components/services-credits";
import {
  getGalleryItems,
  getMediaByKind,
  getPublishedPosts,
  getServices,
  getSettings,
} from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: "Madox Studioz | Film production house in Dehradun",
    description:
      "Madox Studioz is a film production house in Dehradun making short films, documentaries, music videos and wedding cinematography in Uttarakhand.",
    path: "/",
    settings,
  });
}

export default async function HomePage() {
  const [settings, heroes, services, gallery, posts] = await Promise.all([
    getSettings(),
    getMediaByKind("hero"),
    getServices(),
    getGalleryItems(),
    getPublishedPosts(),
  ]);
  const hero = heroes[0];
  const selected = gallery.slice(0, 4);
  const latest = posts.slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Home", path: "/" }])}
      />
      <HeroLetterbox
        src={hero?.url ?? ""}
        alt={hero?.alt ?? "hero"}
        headline={settings.heroHeadline}
        subhead={settings.heroSubhead}
      />

      <section className="page-gutter grid gap-8 py-16 md:grid-cols-[0.8fr_1.2fr]">
        <h1 className="display text-5xl md:text-7xl">The studio</h1>
        <div className="measure">
          <p className="text-lg">{settings.studioIntro}</p>
          <Link href="/about" className="mt-6 inline-block border-b border-amber pb-1 uppercase tracking-[0.16em]">
            About the studio
          </Link>
        </div>
      </section>

      <section className="page-gutter py-10">
        <p className="mb-6 text-sm uppercase tracking-[0.2em] text-slate">Services</p>
        <ServicesCredits services={services} />
      </section>

      <section className="page-gutter py-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="display text-4xl md:text-6xl">Selected work</h2>
          <Link href="/gallery" className="text-sm uppercase tracking-[0.16em]">
            Full gallery
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {selected.map((item, index) => (
            <FramedImage
              key={item.id}
              src={item.url}
              alt={item.alt}
              slot={item.slot}
              sizes="(min-width: 768px) 50vw, 100vw"
              className={index === 0 ? "aspect-[16/10] md:col-span-2" : "aspect-[4/5]"}
            />
          ))}
        </div>
      </section>

      <section className="page-gutter py-10">
        <h2 className="display mb-6 text-4xl md:text-6xl">Journal</h2>
        {latest.length ? (
          <div className="grid gap-8 md:grid-cols-3">
            {latest.map((post) => (
              <article key={post.id}>
                <FramedImage
                  src={post.coverUrl}
                  alt={post.coverAlt}
                  slot={`blog-${post.slug}`}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="mb-4 aspect-[16/10]"
                />
                <h3 className="display text-3xl">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2 text-slate">{post.excerpt}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-slate">New journal entries will appear here once they are published.</p>
        )}
      </section>

      <section className="page-gutter py-16">
        <div className="border-y border-[var(--frame)] py-10">
          <h2 className="display text-4xl md:text-6xl">Start a project</h2>
          <p className="mt-4 max-w-xl text-slate">
            Tell us about the film, the song or the wedding. We will reply with a clear next step.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block border border-pine bg-pine px-5 py-3 text-sm uppercase tracking-[0.16em] text-mist"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
