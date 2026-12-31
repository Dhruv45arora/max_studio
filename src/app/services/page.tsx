import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { ServicesCredits } from "@/components/services-credits";
import { getServices, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: "Services | Film production in Dehradun | Madox Studioz",
    description:
      "Short films, documentaries, music video production in Uttarakhand, and wedding cinematography in Dehradun.",
    path: "/services",
    settings,
  });
}

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <section className="page-gutter py-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <h1 className="display text-5xl md:text-8xl">Services</h1>
      <p className="mt-4 max-w-2xl text-lg text-slate">
        Four crafts, one studio. Hover or tap a title to change the still, then open the page for process and questions.
      </p>
      <div className="mt-12">
        <ServicesCredits services={services} />
      </div>
    </section>
  );
}
