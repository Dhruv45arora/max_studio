"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { db, hasDatabaseUrl } from "@/lib/safe-db";
import { PROJECT_TYPES } from "@/lib/site";
import { assertRateLimit } from "@/lib/rate-limit";

export type ContactState = {
  ok: boolean;
  message: string;
};

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(7).max(20),
  email: z.string().trim().email().max(120),
  projectType: z.enum(PROJECT_TYPES),
  message: z.string().trim().min(10).max(4000),
  company_website: z.string().optional(),
});

export async function submitEnquiry(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    projectType: formData.get("projectType"),
    message: formData.get("message"),
    company_website: formData.get("company_website") ?? "",
  });

  if (!parsed.success) {
    return { ok: false, message: "Please check the form and try again." };
  }

  if (parsed.data.company_website) {
    return { ok: true, message: "Thank you. We will be in touch shortly." };
  }

  try {
    const headerList = await headers();
    const ip =
      headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      headerList.get("x-real-ip") ||
      "unknown";
    await assertRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);

    if (!hasDatabaseUrl()) {
      return {
        ok: false,
        message: "The enquiry desk is not connected yet. Please try WhatsApp or email.",
      };
    }

    await db.orm.public.Enquiry.create({
      name: parsed.data.name,
      phone: parsed.data.phone,
      email: parsed.data.email,
      projectType: parsed.data.projectType,
      message: parsed.data.message,
      handled: false,
    });

    return { ok: true, message: "Thank you. We will be in touch shortly." };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "The enquiry could not be saved.";
    return { ok: false, message };
  }
}
