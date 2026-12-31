export const SITE_NAME = "Madox Studioz";
export const SITE_TAGLINE = "Film production studio in Dehradun";
export const SETTINGS_ID = "default";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const GALLERY_CATEGORIES = [
  "All",
  "Short Films",
  "Documentaries",
  "Music Videos",
  "Weddings",
] as const;

export const PROJECT_TYPES = [
  "Short Film",
  "Documentary",
  "Music Video",
  "Wedding Cinematography",
  "Other",
] as const;

export const CACHE_TAGS = {
  settings: "settings",
  media: "media",
  services: "services",
  founders: "founders",
  blog: "blog",
  redirects: "redirects",
} as const;

export function siteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://madoxstudioz.com"
  );
}

export function absoluteUrl(path: string) {
  const base = siteUrl();
  if (!path) return base;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

export function whatsappHref(number: string, message: string) {
  let digits = digitsOnly(number);
  if (!digits) return "";
  if (digits.length === 10) digits = `91${digits}`;
  const text = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${text}`;
}

export function isNonEmpty(value: string | null | undefined) {
  return Boolean(value && value.trim());
}
