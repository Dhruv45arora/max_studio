import type { Metadata } from "next";
import { GalleryBoard } from "@/components/gallery-board";
import { JsonLd } from "@/components/json-ld";
import { getGalleryItems, getSettings } from "@/lib/queries";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return pageMetadata({
    title: "Gallery | Madox Studioz",
    description:
      "Selected stills from music videos, weddings and film work by Madox Studioz in Dehradun.",
    path: "/gallery",
    settings,
  });
}

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <section className="page-gutter py-16">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ])}
      />
      <h1 className="display text-5xl md:text-8xl">Gallery</h1>
      <p className="mt-4 max-w-2xl text-slate">
        A contact sheet of recent frames. Filter by craft, then open a still. Films load only when you press play.
      </p>
      <div className="mt-10">
        <GalleryBoard items={items} />
      </div>
    </section>
  );
}
