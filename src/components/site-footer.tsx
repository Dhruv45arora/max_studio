import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";
import { SocialIcons } from "@/components/social-icons";
import { Arrow, Monogram } from "@/components/marks";
import styles from "./navigation.module.css";

export function SiteFooter({ settings }: { settings: SettingsRecord }) {
  return (
    <footer className={styles.footer}>
      <Link href="/contact" className={`wrap ${styles.invite}`}>
        <span data-reveal>Let’s <i className="serif">roll.</i></span>
        <Arrow />
      </Link>
      <div className={`wrap ${styles.directory}`}>
        <Link href="/" aria-label={SITE_NAME}><Monogram /></Link>
        <nav aria-label="Footer">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <address>
          <a href={`mailto:${settings.email}`}>{settings.email}</a>
          <a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a>
          <p>{settings.address}</p>
        </address>
        <SocialIcons settings={settings} />
      </div>
      <div className={`wrap eyebrow ${styles.colophon}`}>
        <span>© {SITE_NAME}</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
