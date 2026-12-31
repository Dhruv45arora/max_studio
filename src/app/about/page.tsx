import type { Metadata } from "next";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { ABOUT_COPY } from "@/lib/fallback-content";
import { getFounders, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: "About Us | Madox Studioz, Dehradun",
    description:
      "About Madox Studioz, a Dehradun-based film production studio founded by Shivam Bhatt (Maddy).",
    path: "/about",
    settings,
  });
}

export default async function AboutPage() {
  const founders = await getFounders();

  return (
    <article className="page-gutter py-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      {founders.map((founder) => (
        <JsonLd
          key={founder.id}
          data={{
            "@context": "https://schema.org",
            "@type": "Person",
            name: founder.name,
            jobTitle: founder.title,
            worksFor: { "@type": "Organization", name: SITE_NAME },
            image: founder.imageUrl ? absoluteUrl(founder.imageUrl) : undefined,
          }}
        />
      ))}

      <p className="text-sm uppercase tracking-[0.2em] text-slate">About Us</p>
      <h1 className="display mt-3 text-5xl md:text-8xl">{ABOUT_COPY.title}</h1>
      <p className="mt-4 text-xl text-amber">{ABOUT_COPY.subtitle}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,42rem)_minmax(0,1fr)]">
        <div className="prose-film text-lg">
          {ABOUT_COPY.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <blockquote className="display self-start text-4xl leading-none text-pine md:text-5xl">
          We don’t just capture moments. We create stories worth remembering.
        </blockquote>
      </div>

      <section className="mt-20 max-w-3xl">
        <h2 className="display text-4xl md:text-6xl">{ABOUT_COPY.visionTitle}</h2>
        <div className="prose-film mt-6 text-lg">
          {ABOUT_COPY.vision.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-20 max-w-3xl">
        <h2 className="display text-4xl md:text-6xl">{ABOUT_COPY.philosophyTitle}</h2>
        <div className="prose-film mt-6 text-lg">
          {ABOUT_COPY.philosophy.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="display text-4xl md:text-6xl">Founders</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {founders.map((founder) => (
            <figure key={founder.id}>
              <FramedImage
                src={founder.imageUrl}
                alt={founder.imageAlt}
                slot={founder.slug}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[3/4]"
              />
              <figcaption className="mt-4">
                <p className="display text-3xl">{founder.name}</p>
                <p className="text-slate">{founder.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  );
}
