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
      className="fixed bottom-5 right-5 z-50 border border-pine bg-amber px-4 py-3 text-sm font-medium text-pine shadow-none"
    >
      WhatsApp
    </a>
  );
}
