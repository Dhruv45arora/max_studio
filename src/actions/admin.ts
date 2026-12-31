"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import {
  clearAdminSession,
  createAdminSession,
  requireAdmin,
  verifyAdminCredentials,
} from "@/lib/auth";
import { deleteBlobIfPresent } from "@/lib/blob";
import { db } from "@/lib/safe-db";
import { assertRateLimit } from "@/lib/rate-limit";
import { revalidatePublicSite } from "@/lib/revalidate";
import { sanitizeRichText, slugify } from "@/lib/sanitize";
import { SETTINGS_ID } from "@/lib/site";

export async function loginAdmin(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  await assertRateLimit(`login:${email.toLowerCase()}`, 8, 15 * 60 * 1000);
  const ok = await verifyAdminCredentials(email, password);
  if (!ok) {
    redirect("/admin/login?error=1");
  }
  await createAdminSession(email);
  redirect("/admin");
}

export async function logoutAdmin() {
  await clearAdminSession();
  redirect("/admin/login");
}

const settingsSchema = z.object({
  phone: z.string().max(40),
  whatsappNumber: z.string().max(20),
  email: z.string().max(120),
  address: z.string().max(240),
  instagramUrl: z.string().max(240),
  facebookUrl: z.string().max(240),
  twitterUrl: z.string().max(240),
  whatsappPrefill: z.string().max(300),
  studioIntro: z.string().max(800),
  heroHeadline: z.string().max(80),
  heroSubhead: z.string().max(120),
  defaultShareImageAlt: z.string().max(180),
});

export async function saveSettings(formData: FormData) {
  await requireAdmin();
  const parsed = settingsSchema.parse({
    phone: String(formData.get("phone") ?? ""),
    whatsappNumber: String(formData.get("whatsappNumber") ?? ""),
    email: String(formData.get("email") ?? ""),
    address: String(formData.get("address") ?? ""),
    instagramUrl: String(formData.get("instagramUrl") ?? ""),
    facebookUrl: String(formData.get("facebookUrl") ?? ""),
    twitterUrl: String(formData.get("twitterUrl") ?? ""),
    whatsappPrefill: String(formData.get("whatsappPrefill") ?? ""),
    studioIntro: String(formData.get("studioIntro") ?? ""),
    heroHeadline: String(formData.get("heroHeadline") ?? ""),
    heroSubhead: String(formData.get("heroSubhead") ?? ""),
    defaultShareImageAlt: String(formData.get("defaultShareImageAlt") ?? ""),
  });

  const existing = await db.orm.public.SiteSettings.where({ id: SETTINGS_ID }).first();
  if (existing) {
    await db.orm.public.SiteSettings.where({ id: SETTINGS_ID }).updateFirst(parsed);
  } else {
    await db.orm.public.SiteSettings.create({
      id: SETTINGS_ID,
      ...parsed,
      defaultShareImageUrl: "",
      defaultShareImagePathname: "",
    });
  }
  revalidatePublicSite();
}

export async function saveMediaRecord(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const alt = String(formData.get("alt") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const youtubeId = String(formData.get("youtubeId") ?? "").trim();
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  const url = String(formData.get("url") ?? "");
  const pathname = String(formData.get("pathname") ?? "");
  if (!alt) throw new Error("Alt text is required.");

  const current = await db.orm.public.MediaAsset.where({ id }).first();
  if (!current) throw new Error("Image not found.");
  const previous = current as { url: string; pathname: string };

  await db.orm.public.MediaAsset.where({ id }).updateFirst({
    alt,
    category,
    youtubeId,
    sortOrder,
    url: url || previous.url,
    pathname: pathname || previous.pathname,
  });

  if (url && previous.url && url !== previous.url) {
    await deleteBlobIfPresent(previous.pathname || previous.url);
  }
  revalidatePublicSite();
}

export async function createMediaRecord(formData: FormData) {
  await requireAdmin();
  const kind = String(formData.get("kind") ?? "gallery");
  const slot = String(formData.get("slot") ?? "").trim() || `${kind}-${Date.now()}`;
  const alt = String(formData.get("alt") ?? "").trim();
  const url = String(formData.get("url") ?? "");
  const pathname = String(formData.get("pathname") ?? "");
  if (!alt) throw new Error("Alt text is required.");
  if (!url) throw new Error("Upload an image first.");

  await db.orm.public.MediaAsset.create({
    slot,
    kind,
    url,
    pathname,
    alt,
    category: String(formData.get("category") ?? ""),
    youtubeId: String(formData.get("youtubeId") ?? ""),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
  });
  revalidatePublicSite();
}

export async function deleteMediaRecord(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const current = await db.orm.public.MediaAsset.where({ id }).first();
  if (!current) return;
  const row = current as { url: string; pathname: string };
  await db.orm.public.MediaAsset.where({ id }).deleteFirst();
  await deleteBlobIfPresent(row.pathname || row.url);
  revalidatePublicSite();
}

export async function saveFounderImage(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const alt = String(formData.get("imageAlt") ?? "").trim();
  const imageUrl = String(formData.get("imageUrl") ?? "");
  const imagePathname = String(formData.get("imagePathname") ?? "");
  if (!alt) throw new Error("Alt text is required.");
  const current = await db.orm.public.Founder.where({ id }).first();
  if (!current) throw new Error("Founder not found.");
  const previous = current as { imageUrl: string; imagePathname: string };
  await db.orm.public.Founder.where({ id }).updateFirst({
    imageAlt: alt,
    imageUrl: imageUrl || previous.imageUrl,
    imagePathname: imagePathname || previous.imagePathname,
  });
  if (imageUrl && previous.imageUrl && imageUrl !== previous.imageUrl) {
    await deleteBlobIfPresent(previous.imagePathname || previous.imageUrl);
  }
  revalidatePublicSite();
}

export async function saveService(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const current = await db.orm.public.Service.where({ id }).first();
  if (!current) throw new Error("Service not found.");
  const previous = current as {
    slug: string;
    imageUrl: string;
    imagePathname: string;
  };
  const nextSlug = slugify(String(formData.get("slug") ?? previous.slug));
  const imageAlt = String(formData.get("imageAlt") ?? "").trim();
  if (!imageAlt) throw new Error("Alt text is required.");
  const imageUrl = String(formData.get("imageUrl") ?? previous.imageUrl);
  const imagePathname = String(formData.get("imagePathname") ?? previous.imagePathname);

  await db.orm.public.Service.where({ id }).updateFirst({
    slug: nextSlug,
    title: String(formData.get("title") ?? ""),
    summary: String(formData.get("summary") ?? ""),
    description: String(formData.get("description") ?? ""),
    processHtml: sanitizeRichText(String(formData.get("processHtml") ?? "")),
    imageUrl,
    imagePathname,
    imageAlt,
    metaTitle: String(formData.get("metaTitle") ?? ""),
    metaDescription: String(formData.get("metaDescription") ?? ""),
  });

  if (nextSlug !== previous.slug) {
    await db.orm.public.SlugRedirect.upsert({
      conflictOn: ["fromPath"],
      create: { fromPath: `/services/${previous.slug}`, toPath: `/services/${nextSlug}` },
      update: { toPath: `/services/${nextSlug}` },
    });
  }

  if (imageUrl && previous.imageUrl && imageUrl !== previous.imageUrl) {
    await deleteBlobIfPresent(previous.imagePathname || previous.imageUrl);
  }

  const faqIds = formData.getAll("faqId").map(String);
  const questions = formData.getAll("faqQuestion").map(String);
  const answers = formData.getAll("faqAnswer").map(String);
  await db.orm.public.ServiceFaq.where({ serviceId: id }).deleteAll();
  for (let index = 0; index < questions.length; index += 1) {
    if (!questions[index]?.trim()) continue;
    await db.orm.public.ServiceFaq.create({
      serviceId: id,
      question: questions[index],
      answer: answers[index] ?? "",
      sortOrder: index,
    });
  }
  void faqIds;
  revalidatePublicSite();
}

export async function saveBlog(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? title));
  const status = String(formData.get("status") ?? "draft") === "published" ? "published" : "draft";
  const coverAlt = String(formData.get("coverAlt") ?? "").trim();
  if (!title || !slug) throw new Error("Title and slug are required.");
  if (!coverAlt) throw new Error("Cover alt text is required.");

  const payload = {
    title,
    slug,
    excerpt: String(formData.get("excerpt") ?? ""),
    contentHtml: sanitizeRichText(String(formData.get("contentHtml") ?? "")),
    coverUrl: String(formData.get("coverUrl") ?? ""),
    coverPathname: String(formData.get("coverPathname") ?? ""),
    coverAlt,
    metaTitle: String(formData.get("metaTitle") ?? title),
    metaDescription: String(formData.get("metaDescription") ?? ""),
    status,
    publishedAt: status === "published" ? new Date() : null,
    updatedAt: new Date(),
  };

  if (id) {
    const current = await db.orm.public.BlogPost.where({ id }).first();
    if (!current) throw new Error("Post not found.");
    const previous = current as {
      slug: string;
      coverUrl: string;
      coverPathname: string;
      publishedAt: Date | string | null;
      status: string;
    };
    await db.orm.public.BlogPost.where({ id }).updateFirst({
      ...payload,
      publishedAt:
        status === "published"
          ? previous.publishedAt
            ? new Date(previous.publishedAt)
            : new Date()
          : null,
    });
    if (previous.slug !== slug && previous.status === "published") {
      await db.orm.public.SlugRedirect.upsert({
        conflictOn: ["fromPath"],
        create: { fromPath: `/blog/${previous.slug}`, toPath: `/blog/${slug}` },
        update: { toPath: `/blog/${slug}` },
      });
    }
    if (
      payload.coverUrl &&
      previous.coverUrl &&
      payload.coverUrl !== previous.coverUrl
    ) {
      await deleteBlobIfPresent(previous.coverPathname || previous.coverUrl);
    }
  } else {
    await db.orm.public.BlogPost.create(payload);
  }
  revalidatePublicSite();
  redirect("/admin/blogs");
}

export async function deleteBlog(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const current = await db.orm.public.BlogPost.where({ id }).first();
  if (!current) return;
  const row = current as { coverUrl: string; coverPathname: string };
  await db.orm.public.BlogPost.where({ id }).deleteFirst();
  await deleteBlobIfPresent(row.coverPathname || row.coverUrl);
  revalidatePublicSite();
}

export async function markEnquiryHandled(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  await db.orm.public.Enquiry.where({ id }).updateFirst({ handled: true });
}

export async function saveShareImage(formData: FormData) {
  await requireAdmin();
  const url = String(formData.get("url") ?? "");
  const pathname = String(formData.get("pathname") ?? "");
  const alt = String(formData.get("alt") ?? "").trim();
  if (!alt) throw new Error("Alt text is required.");
  const existing = await db.orm.public.SiteSettings.where({ id: SETTINGS_ID }).first();
  if (!existing) throw new Error("Settings missing.");
  const previous = existing as {
    defaultShareImageUrl: string;
    defaultShareImagePathname: string;
  };
  await db.orm.public.SiteSettings.where({ id: SETTINGS_ID }).updateFirst({
    defaultShareImageUrl: url || previous.defaultShareImageUrl,
    defaultShareImagePathname: pathname || previous.defaultShareImagePathname,
    defaultShareImageAlt: alt,
  });
  if (url && previous.defaultShareImageUrl && url !== previous.defaultShareImageUrl) {
    await deleteBlobIfPresent(
      previous.defaultShareImagePathname || previous.defaultShareImageUrl,
    );
  }
  revalidatePublicSite();
}
