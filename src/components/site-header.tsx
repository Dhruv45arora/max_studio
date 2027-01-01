"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { Arrow, Burst, Monogram, Transport } from "@/components/marks";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";
import { SocialIcons } from "@/components/social-icons";
import styles from "./navigation.module.css";

const sections = [
  { href: "/gallery", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "Studio" },
  { href: "/blog", label: "Journal" },
];

export function SiteHeader({ settings }: { settings: SettingsRecord }) {
  const menu = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const current = (href: string) => path === href || path.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header className={`wrap ${styles.bar}`}>
      <Link href="/" className={styles.logo} aria-label={`${SITE_NAME} home`}>
        <Monogram />
      </Link>
      <nav className={styles.sections} aria-label="Main">
        {sections.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={current(href)}>{label}</Link>
        ))}
      </nav>
      <div className={styles.actions}>
        <Link href="/contact" data-magnetic className="pill">Let’s talk <Arrow /></Link>
        <button className={styles.toggle} onClick={() => menu.current?.showModal()} aria-haspopup="dialog" aria-label="Open menu">
          <span /><span />
        </button>
      </div>
      <dialog ref={menu} aria-label="Site menu" className={styles.menu}>
        <div className={styles.top}>
          <Monogram />
          <button aria-label="Close menu" className="disc" data-magnetic onClick={() => menu.current?.close()}>
            <Transport icon="close" />
          </button>
        </div>
        <nav aria-label="All pages">
          {NAV_LINKS.map(({ href, label }, index) => (
            <Link key={href} href={href} aria-current={current(href)} style={{ animationDelay: `${index * 45}ms` }} onClick={() => menu.current?.close()}>
              <span className="eyebrow">0{index + 1}</span>
              {label}
              <Arrow />
            </Link>
          ))}
        </nav>
        <div className={styles.aside}>
          <Burst />
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <SocialIcons settings={settings}/>
        </div>
      </dialog>
    </header>
  );
}
