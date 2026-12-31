import { isNonEmpty, whatsappHref } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center border border-[var(--frame)] text-pine hover:border-amber"
    >
      {children}
    </a>
  );
}

export function SocialIcons({ settings }: { settings: SettingsRecord }) {
  const items = [
    {
      href: settings.instagramUrl,
      label: "Instagram",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" />
          <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" />
          <circle cx="17" cy="7" r="1" fill="currentColor" />
        </svg>
      ),
    },
    {
      href: settings.facebookUrl,
      label: "Facebook",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6L16 12h-3V10c0-.6.4-1 1-1Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      href: settings.twitterUrl,
      label: "X (Twitter)",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M5 5h3.2l4 5.4L16.8 5H19l-6 7.1L19.2 19H16l-4.3-5.7L7.2 19H5l6.3-7.4L5 5Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      href: settings.whatsappNumber
        ? whatsappHref(settings.whatsappNumber, settings.whatsappPrefill)
        : "",
      label: "WhatsApp",
      icon: (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M12 4a8 8 0 0 0-6.8 12.2L4 20l3.9-1.1A8 8 0 1 0 12 4Zm4.5 11.2c-.2.5-1 .9-1.4 1-.4.1-.8.1-1.3-.1-.3-.1-.7-.2-1.2-.5-2.1-1-3.5-3.2-3.6-3.3-.1-.2-.9-1.2-.9-2.3s.6-1.6.8-1.8c.2-.2.4-.3.6-.3h.4c.1 0 .3 0 .5.4l.7 1.7c.1.2.1.3 0 .5l-.3.4-.2.2c-.1.1-.2.2-.1.4.1.2.6 1 1.3 1.6 1 .8 1.7 1 2 1.1.2.1.4.1.5-.1l.7-.8c.2-.2.3-.2.5-.1l1.6.8c.2.1.4.2.4.3 0 .2 0 .8-.2 1.3Z"
            fill="currentColor"
          />
        </svg>
      ),
    },
  ].filter((item) => isNonEmpty(item.href));

  if (!items.length) return null;

  return (
    <div className="flex items-center gap-2">
      {items.map((item) => (
        <IconLink key={item.label} href={item.href} label={item.label}>
          {item.icon}
        </IconLink>
      ))}
    </div>
  );
}
