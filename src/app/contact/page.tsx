import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/json-ld";
import { SocialIcons } from "@/components/social-icons";
import { getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { isNonEmpty, whatsappHref } from "@/lib/site";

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
    <section className="page-gutter grid gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <div>
        <h1 className="display text-5xl md:text-8xl">Contact Us</h1>
        <p className="mt-4 max-w-xl text-lg text-slate">
          Share the project, the dates and the feeling you want the film to keep. We read every enquiry.
        </p>
        <div className="mt-8">
          <ContactForm />
        </div>
      </div>
      <aside className="space-y-4 border-t border-[var(--frame)] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
        {settings.address ? <p>{settings.address}</p> : null}
        {settings.phone ? <p>{settings.phone}</p> : null}
        {settings.email ? (
          <p>
            <a href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
        ) : null}
        {wa ? (
          <p>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="border-b border-amber">
              Message on WhatsApp
            </a>
          </p>
        ) : null}
        <SocialIcons settings={settings} />
      </aside>
    </section>
  );
}
