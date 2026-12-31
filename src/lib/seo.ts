import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME, siteUrl } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";

export function pageMetadata({
  title,
  description,
  path,
  settings,
  image,
  imageAlt,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  settings: SettingsRecord;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image || settings.defaultShareImageUrl || "/seed-assets/hero.jpg");
  const alt = imageAlt || settings.defaultShareImageAlt || SITE_NAME;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_IN",
      type: "website",
      images: [{ url: ogImage, alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    metadataBase: new URL(siteUrl()),
  };
}

export function localBusinessJsonLd(settings: SettingsRecord) {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Organization"],
    name: SITE_NAME,
    description: settings.studioIntro,
    url: siteUrl(),
    image: absoluteUrl(settings.defaultShareImageUrl || "/seed-assets/hero.jpg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dehradun",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
      streetAddress: settings.address,
    },
    areaServed: ["Dehradun", "Uttarakhand", "India"],
    telephone: settings.phone || undefined,
    email: settings.email || undefined,
    sameAs: [settings.instagramUrl, settings.facebookUrl, settings.twitterUrl].filter(
      Boolean,
    ),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
