"use client";

import { useEffect, useMemo, useState } from "react";
import { FramedImage } from "@/components/framed-image";
import { GALLERY_CATEGORIES } from "@/lib/site";
import type { GalleryItem } from "@/lib/types";

export function GalleryBoard({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      category === "All"
        ? items
        : items.filter((item) => item.category === category),
    [category, items],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") {
        setActive((value) =>
          value === null ? 0 : (value + 1) % filtered.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActive((value) =>
          value === null
            ? 0
            : (value - 1 + filtered.length) % filtered.length,
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, filtered.length]);

  const current = active !== null ? filtered[active] : null;

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {GALLERY_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={category === item}
            className={`border px-3 py-1 text-sm uppercase tracking-[0.14em] ${
              category === item
                ? "border-pine bg-pine text-mist"
                : "border-[var(--frame)] text-slate"
            }`}
            onClick={() => {
              setCategory(item);
              setActive(null);
            }}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="contact-sheet md:hidden">
        {filtered.map((item, index) => (
          <GalleryCard
            key={item.id}
            item={item}
            playing={playing}
            onPlay={setPlaying}
            onOpen={() => setActive(index)}
          />
        ))}
      </div>

      <div className="film-strip hidden md:flex">
        {filtered.map((item, index) => (
          <GalleryCard
            key={item.id}
            item={item}
            playing={playing}
            onPlay={setPlaying}
            onOpen={() => setActive(index)}
          />
        ))}
      </div>

      {current ? (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
        >
          <button
            type="button"
            className="absolute right-4 top-4 border border-mist px-3 py-1 text-mist"
            onClick={() => setActive(null)}
          >
            Close
          </button>
          <div className="relative h-[80vh] w-full max-w-6xl">
            {current.youtubeId && playing === current.id ? (
              <iframe
                title={current.alt}
                src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <FramedImage
                src={current.url}
                alt={current.alt}
                slot={current.slot}
                sizes="100vw"
                className="h-full w-full"
              />
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function GalleryCard({
  item,
  playing,
  onPlay,
  onOpen,
}: {
  item: GalleryItem;
  playing: string | null;
  onPlay: (id: string | null) => void;
  onOpen: () => void;
}) {
  return (
    <figure className="space-y-2">
      {item.youtubeId && playing === item.id ? (
        <div className="frame aspect-video">
          <iframe
            title={item.alt}
            src={`https://www.youtube.com/embed/${item.youtubeId}?autoplay=1`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <button type="button" className="block w-full text-left" onClick={onOpen}>
          <FramedImage
            src={item.url}
            alt={item.alt}
            slot={item.slot}
            sizes="(min-width: 768px) 28rem, 100vw"
            className="aspect-[4/5] w-full"
          />
        </button>
      )}
      <figcaption className="flex items-center justify-between gap-3 text-sm text-slate">
        <span>{item.alt}</span>
        {item.youtubeId ? (
          <button
            type="button"
            className="border border-[var(--frame)] px-2 py-1 uppercase tracking-[0.12em]"
            onClick={() => onPlay(playing === item.id ? null : item.id)}
          >
            {playing === item.id ? "Close film" : "Play film"}
          </button>
        ) : null}
      </figcaption>
    </figure>
  );
}
