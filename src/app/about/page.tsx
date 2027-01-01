import type { Metadata } from "next";
import { FramedImage } from "@/components/framed-image";
import { JsonLd } from "@/components/json-ld";
import { Arrow, Burst } from "@/components/marks";
import { ABOUT_COPY } from "@/lib/fallback-content";
import { getFounders, getMediaByKind, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import styles from "./page.module.css";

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
  const [founders, [landscape]] = await Promise.all([
    getFounders(),
    getMediaByKind("hero"),
  ]);
  const [about, ...studio] = ABOUT_COPY.title.split(" ");
  const [statement, quote] = ABOUT_COPY.philosophy;
  const pause = quote.indexOf(". ") + 1;

  return (
    <article>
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

      <div className={`wrap ${styles.spread}`}>
        <header>
          <h1 className={`headline ${styles.title}`}>
            <span className={`serif ${styles.about}`} data-reveal>{about}</span>{" "}
            <span className={styles.studio} data-reveal data-delay="80">{studio.join(" ")}</span>
          </h1>
          <p className={styles.subtitle} data-reveal data-delay="160">
            <Arrow className={styles.pointer} />
            {ABOUT_COPY.subtitle}
          </p>
        </header>

        {founders.map((founder, index) => (
          <figure key={founder.id} className={styles.portrait}>
            <div data-reveal="mask">
              <FramedImage
                src={founder.imageUrl}
                alt={founder.imageAlt || founder.name}
                slot={founder.slug}
                sizes="(min-width: 761px) 41vw, 85vw"
                priority={index === 0}
                className={styles.photo}
              />
            </div>
            {index === 0 && (
              <div className={styles.stamp} data-reveal data-delay="240">
                <Burst className={styles.burst} />
                <span className="eyebrow">Founders</span>
              </div>
            )}
            <figcaption className={styles.credit} data-reveal>
              <span className="eyebrow">Fig. {String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className={styles.name}>{founder.name}</p>
                <p>{founder.title}</p>
              </div>
            </figcaption>
          </figure>
        ))}

        <div className={`${styles.copy} ${styles.bio}`}>
          <p className={`eyebrow ${styles.label}`} data-reveal>Studio profile</p>
          {ABOUT_COPY.paragraphs.map((paragraph) => (
            <p key={paragraph} data-reveal>{paragraph}</p>
          ))}
        </div>
      </div>

      <section className={`wrap ${styles.vision}`}>
        <div>
          <h2 className={`headline ${styles.heading}`} data-reveal>{ABOUT_COPY.visionTitle}</h2>
          {landscape?.url && (
            <div className={styles.window}>
              <div data-reveal="mask">
                <FramedImage
                  src={landscape.url}
                  alt={landscape.alt}
                  sizes="(min-width: 761px) 43vw, 90vw"
                  className={styles.landscape}
                />
              </div>
              <Burst className={styles.sun} />
            </div>
          )}
        </div>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.label}`} data-reveal>Dehradun, Uttarakhand</p>
          {ABOUT_COPY.vision.map((paragraph) => (
            <p key={paragraph} data-reveal>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className={`wrap ${styles.philosophy}`}>
        <h2 className={`eyebrow ${styles.label}`} data-reveal>{ABOUT_COPY.philosophyTitle}</h2>
        <p className={styles.copy} data-reveal>{statement}</p>
        <blockquote className={`headline ${styles.quote}`}>
          <span data-reveal>{quote.slice(0, pause)}</span>{" "}
          <span className="serif" data-reveal data-delay="110">{quote.slice(pause).trim()}</span>
        </blockquote>
      </section>
    </article>
  );
}
