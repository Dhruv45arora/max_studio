"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { FramedImage } from "@/components/framed-image";
import { Arrow, Burst } from "@/components/marks";
import type { ServiceRecord } from "@/lib/types";
import styles from "./services-credits.module.css";

type Props = {
  services: ServiceRecord[];
  heading?: "h1" | "h2";
};

function number(value: number) {
  return String(value).padStart(2, "0");
}

export function ServicesCredits({ services, heading: Heading = "h2" }: Props) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  const count = services.length;
  const active = selected < count ? selected : 0;
  if (!count) return null;

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowDown": next = (index + 1) % count; break;
      case "ArrowUp": next = (index + count - 1) % count; break;
      case "Home": next = 0; break;
      case "End": next = count - 1; break;
      default: return;
    }
    event.preventDefault();
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section className={`wrap ${styles.credits}`} aria-labelledby={`${id}-heading`}>
      <div className={styles.mast} data-reveal>
        <Heading className={`headline ${styles.title}`} id={`${id}-heading`}>
          Services
        </Heading>
        <div className={`eyebrow ${styles.track}`} aria-hidden="true">
          {number(active + 1)}
          <span className={styles.ticks}>
            {services.map(({ id }, index) => (
              <span key={id} data-active={index === active} />
            ))}
          </span>
          {number(count)}
        </div>
      </div>
      <div className={styles.stage}>
        <div
          role="tablist"
          aria-labelledby={`${id}-heading`}
          aria-orientation="vertical"
          data-reveal
        >
          {services.map((service, index) => (
            <button
              key={service.id}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel-${index}`}
              aria-selected={index === active}
              tabIndex={index === active ? 0 : -1}
              className={styles.tab}
              onFocus={() => setSelected(index)}
              onClick={() => setSelected(index)}
              onKeyDown={(event) => navigate(event, index)}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" &&
                  !event.currentTarget.closest("section")?.querySelector(":focus-visible")) {
                  setSelected(index);
                }
              }}
            >
              <span className="eyebrow" aria-hidden="true">{number(index + 1)}</span>
              <span className={styles.name}>{service.title}</span>
              <Burst className={styles.burst} />
            </button>
          ))}
        </div>
        <div className={styles.screen} data-reveal="mask">
          {services.map((service, index) => (
            <div
              key={service.id}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              inert={index !== active}
              className={styles.panel}
            >
              <FramedImage
                src={service.imageUrl}
                alt={service.imageAlt}
                slot={`service-${service.slug}`}
                sizes="(min-width: 900px) 41vw, 92vw"
                className={styles.still}
                priority={Heading === "h1" && index === 0}
              />
              <div className={styles.caption}>
                <p>{service.summary}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className={styles.explore}
                  aria-label={`Explore service: ${service.title}`}
                >
                  Explore service <Arrow className={styles.arrow} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
