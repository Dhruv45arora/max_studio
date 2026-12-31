"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";
import { SocialIcons } from "@/components/social-icons";

export function SiteHeader({ settings }: { settings: SettingsRecord }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--frame)] bg-[color:var(--mist)]/95 backdrop-blur-sm">
      <div className="page-gutter flex items-center justify-between gap-4 py-3">
        <Link href="/" className="display text-2xl tracking-[0.12em]">
          {SITE_NAME}
        </Link>
        <button
          type="button"
          className="border border-[var(--frame)] px-3 py-1 text-sm md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav
          id="site-nav"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full flex-col gap-3 border-b border-[var(--frame)] bg-mist px-5 py-4 md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.16em] text-slate hover:text-pine"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <SocialIcons settings={settings} />
        </nav>
      </div>
    </header>
  );
}
