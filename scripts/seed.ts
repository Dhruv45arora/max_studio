import { put } from "@vercel/blob";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { db } from "../src/prisma/db";
import {
  FALLBACK_BLOGS,
  FALLBACK_FOUNDERS,
  FALLBACK_MEDIA,
  FALLBACK_SERVICES,
  FALLBACK_SETTINGS,
} from "../src/lib/fallback-content";
import { SETTINGS_ID } from "../src/lib/site";

async function uploadSeedFile(filename: string) {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  const localUrl = `/seed-assets/${filename}`;
  if (!token) {
    return { url: localUrl, pathname: "" };
  }
  const filePath = path.join(process.cwd(), "seed-assets", filename);
  const body = await readFile(filePath);
  const blob = await put(`seed/${filename}`, body, {
    access: "public",
    token,
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  return { url: blob.url, pathname: blob.pathname };
}

function filenameFromUrl(url: string) {
  return url.split("/").pop() || "";
}

async function seed() {
  const settingsImage = await uploadSeedFile("hero.jpg");
  await db.orm.public.SiteSettings.upsert({
    conflictOn: ["id"],
    create: {
      ...FALLBACK_SETTINGS,
      id: SETTINGS_ID,
      defaultShareImageUrl: settingsImage.url,
      defaultShareImagePathname: settingsImage.pathname,
      updatedAt: new Date(),
    },
    update: {
      phone: FALLBACK_SETTINGS.phone,
      whatsappNumber: FALLBACK_SETTINGS.whatsappNumber,
      email: FALLBACK_SETTINGS.email,
      studioIntro: FALLBACK_SETTINGS.studioIntro,
      heroHeadline: FALLBACK_SETTINGS.heroHeadline,
      heroSubhead: FALLBACK_SETTINGS.heroSubhead,
      address: FALLBACK_SETTINGS.address,
      whatsappPrefill: FALLBACK_SETTINGS.whatsappPrefill,
      instagramUrl: FALLBACK_SETTINGS.instagramUrl,
      facebookUrl: FALLBACK_SETTINGS.facebookUrl,
      twitterUrl: FALLBACK_SETTINGS.twitterUrl,
    },
  });

  for (const item of FALLBACK_MEDIA) {
    const filename = filenameFromUrl(item.url);
    const uploaded = filename
      ? await uploadSeedFile(filename)
      : { url: item.url, pathname: "" };
    await db.orm.public.MediaAsset.upsert({
      conflictOn: ["slot"],
      create: {
        slot: item.slot,
        kind: item.kind,
        url: uploaded.url,
        pathname: uploaded.pathname,
        alt: item.alt,
        category: item.category,
        youtubeId: item.youtubeId,
        sortOrder: item.sortOrder,
      },
      update: {
        kind: item.kind,
        url: uploaded.url,
        pathname: uploaded.pathname,
        alt: item.alt,
        category: item.category,
        sortOrder: item.sortOrder,
      },
    });
  }

  for (const founder of FALLBACK_FOUNDERS) {
    const filename = filenameFromUrl(founder.imageUrl);
    const uploaded = filename
      ? await uploadSeedFile(filename)
      : { url: founder.imageUrl, pathname: "" };
    await db.orm.public.Founder.upsert({
      conflictOn: ["slug"],
      create: {
        slug: founder.slug,
        name: founder.name,
        title: founder.title,
        imageUrl: uploaded.url,
        imagePathname: uploaded.pathname,
        imageAlt: founder.imageAlt,
        sortOrder: founder.sortOrder,
      },
      update: {
        name: founder.name,
        title: founder.title,
        imageUrl: uploaded.url,
        imagePathname: uploaded.pathname,
        imageAlt: founder.imageAlt,
        sortOrder: founder.sortOrder,
      },
    });
  }

  for (const service of FALLBACK_SERVICES) {
    const filename = filenameFromUrl(service.imageUrl);
    const uploaded = filename
      ? await uploadSeedFile(filename)
      : { url: service.imageUrl, pathname: "" };
    const saved = await db.orm.public.Service.upsert({
      conflictOn: ["slug"],
      create: {
        slug: service.slug,
        title: service.title,
        summary: service.summary,
        description: service.description,
        processHtml: service.processHtml,
        imageUrl: uploaded.url,
        imagePathname: uploaded.pathname,
        imageAlt: service.imageAlt,
        metaTitle: service.metaTitle,
        metaDescription: service.metaDescription,
        sortOrder: service.sortOrder,
      },
      update: {
        title: service.title,
        summary: service.summary,
        description: service.description,
        processHtml: service.processHtml,
        imageUrl: uploaded.url,
        imagePathname: uploaded.pathname,
        imageAlt: service.imageAlt,
        metaTitle: service.metaTitle,
        metaDescription: service.metaDescription,
        sortOrder: service.sortOrder,
      },
    });

    const serviceId = String((saved as { id: string }).id);
    await db.orm.public.ServiceFaq.where({ serviceId }).deleteAll();
    for (const faq of service.faqs) {
      await db.orm.public.ServiceFaq.create({
        serviceId,
        question: faq.question,
        answer: faq.answer,
        sortOrder: faq.sortOrder,
      });
    }
  }

  for (const post of FALLBACK_BLOGS) {
    const filename = filenameFromUrl(post.coverUrl);
    const uploaded = filename
      ? await uploadSeedFile(filename)
      : { url: post.coverUrl, pathname: "" };
    await db.orm.public.BlogPost.upsert({
      conflictOn: ["slug"],
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        contentHtml: post.contentHtml,
        coverUrl: uploaded.url,
        coverPathname: uploaded.pathname,
        coverAlt: post.coverAlt,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
        status: "draft",
        publishedAt: null,
      },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        contentHtml: post.contentHtml,
        coverUrl: uploaded.url,
        coverPathname: uploaded.pathname,
        coverAlt: post.coverAlt,
        metaTitle: post.metaTitle,
        metaDescription: post.metaDescription,
      },
    });
  }

  console.log("Seed complete.");
  await db.close();
}

seed().catch(async (error) => {
  console.error(error);
  await db.close();
  process.exit(1);
});
