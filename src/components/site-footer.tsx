import Link from "next/link";
import { NAV_LINKS, SITE_NAME } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";
import { SocialIcons } from "@/components/social-icons";

export function SiteFooter({ settings }: { settings: SettingsRecord }) {
  return (
    <footer className="mt-20 border-t border-[var(--frame)]">
      <div className="page-gutter grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-3xl">{SITE_NAME}</p>
          <p className="mt-3 max-w-sm text-slate">{settings.studioIntro}</p>
        </div>
        <div className="flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm uppercase tracking-[0.14em]">
              {link.label}
            </Link>
          ))}
        </div>
        <div className="space-y-2 text-sm text-slate">
          {settings.address ? <p>{settings.address}</p> : null}
          {settings.phone ? <p>{settings.phone}</p> : null}
          {settings.email ? (
            <p>
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </p>
          ) : null}
          <SocialIcons settings={settings} />
        </div>
      </div>
    </footer>
  );
}
