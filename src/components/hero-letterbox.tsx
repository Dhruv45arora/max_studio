"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/types";
import { caption, number } from "@/lib/frames";
import { Arrow, Burst, Transport } from "./marks";
import { Screening } from "./screening";
import styles from "./hero.module.css";

function Masthead({ title }: { title: string }) {
  if (title.trim().toLowerCase() !== "madox studioz") {
    return <h1 className={styles.custom}>{title}</h1>;
  }
  return (
    <h1 className={styles.title} aria-label={title}>
      <svg aria-hidden="true" viewBox="0 0 390 86">
        <text x="-6" y="84" textLength="400" lengthAdjust="spacingAndGlyphs">MADOX</text>
      </svg>
      <Burst />
      <svg aria-hidden="true" viewBox="0 0 490 86">
        <text x="-4" y="84" textLength="496" lengthAdjust="spacingAndGlyphs">STUDIOZ</text>
      </svg>
    </h1>
  );
}

export function HeroLetterbox({
  frames,
  headline,
  subhead,
}: {
  frames: GalleryItem[];
  headline: string;
  subhead: string;
}) {
  const cover = useRef<HTMLElement>(null);
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = Math.min(3, frames.length);
  const current = frames[slide] ?? frames[0];
  const start = useRef(0);

  useEffect(() => {
    const element = cover.current!;
    const observer = new IntersectionObserver(([entry]) => {
      element.toggleAttribute("data-past", !entry.isIntersecting);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const { title, craft } = current ? caption(current) : { title: "", craft: "" };
  const words = title.split(" ");
  const last = words.pop();
  function step(delta: number) {
    setSlide((value) => (value + delta + count) % count);
  }
  return (
    <section ref={cover} className={styles.cover} data-cover aria-label="Studio introduction">
      <div className="wrap">
        <Masthead title={headline} />
        <div className={styles.subline}>
          <p><span />{subhead}</p>
          <a href="#studio">Scroll to explore <Arrow /></a>
        </div>
      </div>
      {current && (
        <div className={styles.aperture}>
          <div
            className={styles.stage}
            role="region"
            aria-label="Featured frames"
            onTouchStart={(event) => { start.current = event.touches[0].clientX; }}
            onTouchEnd={(event) => {
              const delta = start.current - event.changedTouches[0].clientX;
              if (Math.abs(delta) > 60) step(Math.sign(delta));
            }}
          >
            {frames.slice(0, count).map((frame, index) => (
              <div className={styles.slide} key={frame.id} data-slot={frame.slot} aria-hidden={slide !== index}>
                <Image src={frame.url} alt={frame.alt} fill sizes="100vw" preload={index === 0} />
              </div>
            ))}
            <button className={styles.play} onClick={() => setPlaying(true)} data-magnetic>
              <span><Transport icon="play" /></span> Play reel
            </button>
            <div className={styles.caption} key={current.id} aria-live="polite">
              <p className="eyebrow">{craft}</p>
              <h2>{words.join(" ")} <i className="serif">{last}</i></h2>
            </div>
            {count > 1 && (
              <div className={styles.controls}>
                <span className="eyebrow">{number(slide + 1)} <i /> {number(count)}</span>
                <button data-magnetic className="disc" aria-label="Previous feature" onClick={() => step(-1)}><Transport icon="prev" /></button>
                <button data-magnetic className="disc" aria-label="Next feature" onClick={() => step(1)}><Transport icon="next" /></button>
              </div>
            )}
          </div>
        </div>
      )}
      {playing && <Screening frames={frames} start={slide} reel onClose={() => setPlaying(false)} />}
    </section>
  );
}
