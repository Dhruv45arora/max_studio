import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { Arrow, Burst } from "@/components/marks";
import { SocialIcons } from "@/components/social-icons";
import { getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { isNonEmpty, whatsappHref } from "@/lib/site";
import styles from "./page.module.css";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: "Contact Us | Madox Studioz",
    description:
      "Contact Madox Studioz in Dehradun for short films, documentaries, music videos and wedding cinematography.",
    path: "/contact",
    settings,
  });
}

export default async function ContactPage() {
  const settings = await getSettings();
  const wa = isNonEmpty(settings.whatsappNumber)
    ? whatsappHref(settings.whatsappNumber, settings.whatsappPrefill)
    : "";

  return (
    <section className={`wrap ${styles.page}`}>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <header>
        <p className={`eyebrow ${styles.kicker}`} data-reveal>Contact us</p>
        <h1 className={`headline ${styles.title}`}>
          <span data-reveal data-delay="55">Let’s</span>{" "}
          <span className="serif" data-reveal data-delay="125">
            talk.
            <span className={styles.sun} aria-hidden="true">
              <Burst className={styles.rays} />
              <svg viewBox="0 0 60 60" className={styles.face} fill="currentColor">
                <ellipse cx="23" cy="23" rx="3" ry="7" />
                <ellipse cx="37" cy="23" rx="3" ry="7" />
                <path d="M13 33c4 17 30 17 34 0" stroke="currentColor" strokeWidth="3.5" fill="none" />
              </svg>
            </span>
          </span>
        </h1>
        <p className={styles.intro} data-reveal data-delay="190">
          Share the project, the dates and the feeling you want the film to keep. We read every enquiry.
        </p>
      </header>
      <div className={styles.enquiry} data-reveal data-delay="90">
        <ContactForm />
      </div>
      <aside className={styles.details} aria-label="Studio contact details" data-reveal>
        <p className="eyebrow">Direct line</p>
        {settings.email ? (
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
        ) : null}
        {settings.phone ? (
          <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a>
        ) : null}
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer">
            Message on WhatsApp <Arrow className={styles.arrow} />
          </a>
        ) : null}
        {settings.address ? (
          <address className={styles.address}>{settings.address}</address>
        ) : null}
        <SocialIcons settings={settings} />
      </aside>
    </section>
  );
}
