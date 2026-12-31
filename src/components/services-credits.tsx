"use client";

import Link from "next/link";
import { useState } from "react";
import { FramedImage } from "@/components/framed-image";
import type { ServiceRecord } from "@/lib/types";

export function ServicesCredits({ services }: { services: ServiceRecord[] }) {
  const [active, setActive] = useState(0);
  const current = services[active] ?? services[0];

  if (!current) return null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
      <ol className="space-y-2">
        {services.map((service, index) => (
          <li key={service.id}>
            <Link
              href={`/services/${service.slug}`}
              className={`display block text-4xl md:text-6xl ${
                index === active ? "text-pine" : "text-slate"
              }`}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={(event) => {
                if (window.matchMedia("(hover: none)").matches && index !== active) {
                  event.preventDefault();
                  setActive(index);
                }
              }}
            >
              {service.title}
            </Link>
          </li>
        ))}
      </ol>
      <div>
        <FramedImage
          src={current.imageUrl}
          alt={current.imageAlt}
          slot={`service-${current.slug}`}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/5] w-full md:aspect-[16/10]"
        />
        <p className="mt-4 max-w-xl text-slate">{current.summary}</p>
        <Link
          href={`/services/${current.slug}`}
          className="mt-4 inline-block border-b border-amber pb-1 text-sm uppercase tracking-[0.16em]"
        >
          Open {current.title}
        </Link>
      </div>
    </div>
  );
}
