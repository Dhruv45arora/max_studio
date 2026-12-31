"use client";

import { useEffect, useState } from "react";
import { FramedImage } from "@/components/framed-image";

export function HeroLetterbox({
  src,
  alt,
  headline,
  subhead,
}: {
  src: string;
  alt: string;
  headline: string;
  subhead: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setOpen(true);
      return;
    }
    const onScroll = () => {
      if (window.scrollY > 24) setOpen(true);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className={`letterbox ${open ? "is-open" : ""}`} aria-label="Studio still">
      <div className="letterbox-frame">
        <FramedImage
          src={src}
          alt={alt}
          slot="hero"
          priority
          sizes="100vw"
          className="absolute inset-0 h-full w-full border-0"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 md:p-10">
          <p className="display text-5xl text-mist md:text-8xl">{headline}</p>
          <p className="mt-2 max-w-xl text-sm uppercase tracking-[0.2em] text-amber">
            {subhead}
          </p>
        </div>
      </div>
    </section>
  );
}
