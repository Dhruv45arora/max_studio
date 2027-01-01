import Link from "next/link";
import { HeroLetterbox } from "@/components/hero-letterbox";
import { Arrow, Burst } from "@/components/marks";
import { GalleryBoard } from "@/components/gallery-board";
import { curate, number } from "@/lib/frames";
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
  const stills = gallery.filter((frame) => frame.url);
  const hero = heroes.find((frame) => frame.url);
  const reel = curate([...stills, ...(hero ? [hero] : [])], [
    "gallery-wedding-06", "hero", "gallery-music-01", "gallery-wedding-03", "gallery-wedding-07",
  ]);
  if (hero && !hero.url.endsWith("/hero.jpg")) {
    reel.splice(reel.indexOf(hero), 1);
    reel.unshift(hero);
  }
  const selected = curate(stills, ["gallery-music-02", "gallery-wedding-03", "gallery-music-01"]).slice(0, 3);
  const latest = posts.slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([{ name: "Home", path: "/" }])}
      />
      <HeroLetterbox
        frames={reel}
        headline={settings.heroHeadline}
        subhead={settings.heroSubhead}
      />

      <section className="wrap studio-lead" id="studio">
        <div data-reveal>
          <Burst />
          <h2 className="eyebrow">The studio</h2>
        </div>
        <div>
          <p data-reveal>{settings.studioIntro}</p>
          <Link href="/about" className="pill" data-magnetic>Meet the studio <Arrow /></Link>
        </div>
      </section>

      {selected.length > 0 && <GalleryBoard items={selected} featured />}
      <ServicesCredits services={services} />
      {latest.length > 0 && (
        <section className="wrap latest">
          <h2 className="eyebrow">From the journal</h2>
          {latest.map((post, index) => (
            <Link key={post.id} href={`/blog/${post.slug}`} data-reveal>
              <span className="eyebrow">{number(index + 1)}</span>{post.title} <Arrow />
            </Link>
          ))}
        </section>
      )}
    </>
  );
}
