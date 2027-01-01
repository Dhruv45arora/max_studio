import { readFile } from "node:fs/promises";
import { contentTypeFor, localUploadFile, safeUploadName } from "@/lib/uploads";

export const instant = false;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const filename = safeUploadName(name);
  const filePath = filename ? localUploadFile(`uploads/${filename}`) : null;
  const type = filename ? contentTypeFor(filename) : null;
  if (!filePath || !type) {
    return new Response("Not found", { status: 404 });
  }
  try {
    const body = await readFile(filePath);
    return new Response(body, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
