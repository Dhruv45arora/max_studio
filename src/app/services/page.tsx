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
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <ServicesCredits services={services} heading="h1" />
    </>
  );
}
