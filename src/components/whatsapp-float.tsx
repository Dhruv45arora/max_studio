import { isNonEmpty, whatsappHref } from "@/lib/site";
import type { SettingsRecord } from "@/lib/types";

export function WhatsAppFloat({ settings }: { settings: SettingsRecord }) {
  if (!isNonEmpty(settings.whatsappNumber)) return null;
  const href = whatsappHref(settings.whatsappNumber, settings.whatsappPrefill);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-link"
      aria-label="Message Madox Studioz on WhatsApp"
      data-magnetic
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M3.9 16.7a9.4 9.4 0 1 1 3.5 3.5L2 22l1.9-5.3Z"/>
        <path fill="currentColor" stroke="none" d="M8 6.7c-.6 0-1.7 1-1.7 2.6 0 3.4 5 8.1 8.5 8.1 1.5 0 2.7-1.2 2.7-2.5 0-.5-2.8-1.9-3.2-1.8-.4.1-1 1.3-1.4 1.3-.9 0-3.7-2.6-3.7-3.4 0-.3 1.2-1.1 1.2-1.5l-1.2-2.7Z" />
      </svg>
    </a>
  );
}
