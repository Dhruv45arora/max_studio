import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { saveLocalImage } from "@/lib/uploads";

export const instant = false;

export async function POST(request: Request) {
  try {
    await requireAdmin();
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Choose an image file." }, { status: 400 });
    }
    const saved = await saveLocalImage(file);
    return NextResponse.json(saved);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload refused";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
