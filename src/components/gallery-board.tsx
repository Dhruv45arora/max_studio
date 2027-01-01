"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import { caption, number } from "@/lib/frames";
import type { GalleryItem } from "@/lib/types";
import { Arrow } from "./marks";
import { Screening } from "./screening";
import styles from "./gallery.module.css";

function follow(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType !== "mouse") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
}

export function GalleryBoard({ items, featured = false }: { items: GalleryItem[]; featured?: boolean }) {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const [indexView, setIndexView] = useState(false);
  const categories = ["All", ...new Set(items.map((frame) => frame.category).filter(Boolean))];
  const filtered = items.filter((item) => category === "All" || item.category === category);
  const Heading = featured ? "h2" : "h1";

  return (
    <section className={`wrap ${styles.board}`} aria-label={featured ? "Selected work" : "Gallery"}>
      <div className={styles.head}>
        <Heading data-reveal className="headline">{featured ? "Selected" : "Our"} <em className="serif">work</em></Heading>
        {featured ? (
          <Link href="/gallery" className="pill" data-magnetic>All work <Arrow /></Link>
        ) : (
          <button className={styles.switch} onClick={() => setIndexView(!indexView)}>
            <span aria-hidden="true">{indexView ? "⊞" : "☰"}</span>
            {indexView ? "Editorial view" : "Index view"}
          </button>
        )}
      </div>
      {!featured && (
        <div className={styles.filters} role="group" aria-label="Filter work">
          {categories.map((label) => (
            <button key={label} aria-pressed={category === label} onClick={() => setCategory(label)}>{label}</button>
          ))}
          <span className="eyebrow" aria-live="polite">{number(filtered.length)} frames</span>
        </div>
      )}
      <div key={`${category}-${indexView}`} className={indexView ? styles.index : styles.spread}>
        {filtered.map((item, i) => {
          const { title, craft, note } = caption(item);
          return (
            <article key={item.id}>
              <button type="button" onClick={() => setActive(i)} aria-label={`Open ${title} — ${item.alt}`} onPointerMove={follow}>
                <span className={styles.print} data-reveal="mask" data-slot={item.slot}>
                  {item.url ? (
                    <Image src={item.url} alt={item.alt} fill sizes={indexView ? "110px" : "(max-width: 680px) 92vw, (min-width: 1200px) 65vw, 75vw"} />
                  ) : <span className="neutral-frame">{item.slot}</span>}
                </span>
                <span className={styles.label} data-reveal>
                  <span className="eyebrow">{number(i + 1)} &nbsp; / &nbsp; {craft}</span>
                  <strong>{title}</strong>
                  <Arrow />
                </span>
                {!indexView && <span aria-hidden="true" className={styles.loupe}>View <Arrow /></span>}
              </button>
              {!indexView && <p data-reveal>{note}</p>}
            </article>
          );
        })}
      </div>
      {active !== null && <Screening frames={filtered} start={active} onClose={() => setActive(null)} />}
    </section>
  );
}
