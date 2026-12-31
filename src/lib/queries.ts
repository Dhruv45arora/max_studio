import { cacheLife, cacheTag } from "next/cache";
import {
  FALLBACK_BLOGS,
  FALLBACK_FOUNDERS,
  FALLBACK_SERVICES,
  FALLBACK_SETTINGS,
  fallbackGallery,
  fallbackHero,
} from "@/lib/fallback-content";
import { CACHE_TAGS } from "@/lib/site";
import { db, withDb } from "@/lib/safe-db";
import type {
  BlogPostRecord,
  FounderRecord,
  GalleryItem,
  MediaRecord,
  ServiceRecord,
  SettingsRecord,
} from "@/lib/types";

function asDate(value: unknown): Date | string | null {
  if (value == null) return null;
  if (value instanceof Date) return value;
  if (typeof value === "string") return value;
  return String(value);
}

function mapSettings(row: Record<string, unknown>): SettingsRecord {
  return {
    id: String(row.id),
    phone: String(row.phone ?? ""),
    whatsappNumber: String(row.whatsappNumber ?? ""),
    email: String(row.email ?? ""),
    address: String(row.address ?? ""),
    instagramUrl: String(row.instagramUrl ?? ""),
    facebookUrl: String(row.facebookUrl ?? ""),
    twitterUrl: String(row.twitterUrl ?? ""),
    whatsappPrefill: String(row.whatsappPrefill ?? ""),
    defaultShareImageUrl: String(row.defaultShareImageUrl ?? ""),
    defaultShareImageAlt: String(row.defaultShareImageAlt ?? ""),
    defaultShareImagePathname: String(row.defaultShareImagePathname ?? ""),
    studioIntro: String(row.studioIntro ?? ""),
    heroHeadline: String(row.heroHeadline ?? ""),
    heroSubhead: String(row.heroSubhead ?? ""),
    updatedAt: asDate(row.updatedAt) ?? new Date(),
  };
}

function mapMedia(row: Record<string, unknown>): MediaRecord {
  return {
    id: String(row.id),
    slot: String(row.slot),
    kind: String(row.kind),
    url: String(row.url ?? ""),
    pathname: String(row.pathname ?? ""),
    alt: String(row.alt ?? ""),
    category: String(row.category ?? ""),
    youtubeId: String(row.youtubeId ?? ""),
    sortOrder: Number(row.sortOrder ?? 0),
    createdAt: asDate(row.createdAt) ?? new Date(),
  };
}

function mapService(
  row: Record<string, unknown>,
  faqs: ServiceRecord["faqs"],
): ServiceRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    summary: String(row.summary ?? ""),
    description: String(row.description ?? ""),
    processHtml: String(row.processHtml ?? ""),
    imageUrl: String(row.imageUrl ?? ""),
    imagePathname: String(row.imagePathname ?? ""),
    imageAlt: String(row.imageAlt ?? ""),
    metaTitle: String(row.metaTitle ?? ""),
    metaDescription: String(row.metaDescription ?? ""),
    sortOrder: Number(row.sortOrder ?? 0),
    faqs,
  };
}

function mapFounder(row: Record<string, unknown>): FounderRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    title: String(row.title),
    imageUrl: String(row.imageUrl ?? ""),
    imagePathname: String(row.imagePathname ?? ""),
    imageAlt: String(row.imageAlt ?? ""),
    sortOrder: Number(row.sortOrder ?? 0),
  };
}

function mapBlog(row: Record<string, unknown>): BlogPostRecord {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt ?? ""),
    contentHtml: String(row.contentHtml ?? ""),
    coverUrl: String(row.coverUrl ?? ""),
    coverPathname: String(row.coverPathname ?? ""),
    coverAlt: String(row.coverAlt ?? ""),
    metaTitle: String(row.metaTitle ?? ""),
    metaDescription: String(row.metaDescription ?? ""),
    status: String(row.status ?? "draft"),
    publishedAt: asDate(row.publishedAt),
    createdAt: asDate(row.createdAt) ?? new Date(),
    updatedAt: asDate(row.updatedAt) ?? new Date(),
  };
}

export async function getSettings(): Promise<SettingsRecord> {
  "use cache";
  cacheTag(CACHE_TAGS.settings);
  cacheLife("hours");
  return withDb(async () => {
    const row = await db.orm.public.SiteSettings.where({ id: "default" }).first();
    return row ? mapSettings(row as Record<string, unknown>) : FALLBACK_SETTINGS;
  }, FALLBACK_SETTINGS);
}

export async function getMediaByKind(kind: string): Promise<MediaRecord[]> {
  "use cache";
  cacheTag(CACHE_TAGS.media);
  cacheLife("hours");
  const fallback =
    kind === "hero"
      ? fallbackHero()
      : kind === "gallery"
        ? fallbackGallery().map((item) => ({
            id: item.id,
            slot: item.slot,
            kind: "gallery",
            url: item.url,
            pathname: "",
            alt: item.alt,
            category: item.category,
            youtubeId: item.youtubeId,
            sortOrder: item.sortOrder,
            createdAt: new Date(),
          }))
        : [];
  return withDb(async () => {
    const rows = await db.orm.public.MediaAsset.where({ kind })
      .orderBy((m) => m.sortOrder.asc())
      .all();
    return rows.length
      ? rows.map((row) => mapMedia(row as Record<string, unknown>))
      : fallback;
  }, fallback);
}

export async function getGalleryItems(): Promise<GalleryItem[]> {
  const media = await getMediaByKind("gallery");
  return media.map((item) => ({
    id: item.id,
    slot: item.slot,
    url: item.url,
    alt: item.alt,
    category: item.category,
    youtubeId: item.youtubeId,
    sortOrder: item.sortOrder,
  }));
}

export async function getServices(): Promise<ServiceRecord[]> {
  "use cache";
  cacheTag(CACHE_TAGS.services);
  cacheLife("hours");
  return withDb(async () => {
    const rows = await db.orm.public.Service.include("faqs", (faq) =>
      faq.orderBy((f) => f.sortOrder.asc()),
    )
      .orderBy((s) => s.sortOrder.asc())
      .all();
    if (!rows.length) return FALLBACK_SERVICES;
    return rows.map((row) => {
      const record = row as Record<string, unknown> & {
        faqs?: Array<Record<string, unknown>>;
      };
      const faqs = (record.faqs ?? []).map((faq) => ({
        id: String(faq.id),
        question: String(faq.question),
        answer: String(faq.answer),
        sortOrder: Number(faq.sortOrder ?? 0),
      }));
      return mapService(record, faqs);
    });
  }, FALLBACK_SERVICES);
}

export async function getServiceBySlug(slug: string) {
  const services = await getServices();
  return services.find((service) => service.slug === slug) ?? null;
}

export async function getFounders(): Promise<FounderRecord[]> {
  "use cache";
  cacheTag(CACHE_TAGS.founders);
  cacheLife("hours");
  return withDb(async () => {
    const rows = await db.orm.public.Founder.orderBy((f) =>
      f.sortOrder.asc(),
    ).all();
    return rows.length
      ? rows.map((row) => mapFounder(row as Record<string, unknown>))
      : FALLBACK_FOUNDERS;
  }, FALLBACK_FOUNDERS);
}

export async function getPublishedPosts(): Promise<BlogPostRecord[]> {
  "use cache";
  cacheTag(CACHE_TAGS.blog);
  cacheLife("hours");
  return withDb(async () => {
    const rows = await db.orm.public.BlogPost.where({ status: "published" })
      .orderBy((p) => p.publishedAt.desc())
      .all();
    return rows.map((row) => mapBlog(row as Record<string, unknown>));
  }, []);
}

export async function getPublishedPost(slug: string) {
  const posts = await getPublishedPosts();
  return posts.find((post) => post.slug === slug) ?? null;
}

export async function getRedirect(fromPath: string) {
  "use cache";
  cacheTag(CACHE_TAGS.redirects);
  cacheLife("hours");
  return withDb(async () => {
    const row = await db.orm.public.SlugRedirect.where({ fromPath }).first();
    return row ? String((row as { toPath: string }).toPath) : null;
  }, null);
}

export async function getAdminSnapshot() {
  const [settings, media, services, founders, posts, enquiries] =
    await Promise.all([
      db.orm.public.SiteSettings.where({ id: "default" }).first(),
      db.orm.public.MediaAsset.orderBy((m) => m.sortOrder.asc()).all(),
      db.orm.public.Service.include("faqs").orderBy((s) => s.sortOrder.asc()).all(),
      db.orm.public.Founder.orderBy((f) => f.sortOrder.asc()).all(),
      db.orm.public.BlogPost.orderBy((p) => p.updatedAt.desc()).all(),
      db.orm.public.Enquiry.orderBy((e) => e.createdAt.desc()).all(),
    ]);

  return {
    settings: settings
      ? mapSettings(settings as Record<string, unknown>)
      : FALLBACK_SETTINGS,
    media: media.map((row) => mapMedia(row as Record<string, unknown>)),
    services: services.map((row) => {
      const record = row as Record<string, unknown> & {
        faqs?: Array<Record<string, unknown>>;
      };
      return mapService(
        record,
        (record.faqs ?? []).map((faq) => ({
          id: String(faq.id),
          question: String(faq.question),
          answer: String(faq.answer),
          sortOrder: Number(faq.sortOrder ?? 0),
        })),
      );
    }),
    founders: founders.map((row) => mapFounder(row as Record<string, unknown>)),
    posts: posts.map((row) => mapBlog(row as Record<string, unknown>)),
    enquiries: enquiries.map((row) => {
      const item = row as Record<string, unknown>;
      return {
        id: String(item.id),
        name: String(item.name),
        phone: String(item.phone),
        email: String(item.email),
        projectType: String(item.projectType),
        message: String(item.message),
        handled: Boolean(item.handled),
        createdAt: asDate(item.createdAt) ?? new Date(),
      };
    }),
  };
}
