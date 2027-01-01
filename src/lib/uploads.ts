import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

export const UPLOAD_DIR = path.join(process.cwd(), "uploads");
export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

const TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
} as const;

type ImageMime = keyof typeof TYPES;

function sniff(buffer: Buffer): ImageMime | null {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  if (
    buffer.length >= 8 &&
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return "image/png";
  }
  if (
    buffer.length >= 6 &&
    buffer.subarray(0, 3).toString("ascii") === "GIF"
  ) {
    return "image/gif";
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export function contentTypeFor(filename: string) {
  const ext = path.extname(filename).toLowerCase();
  if (ext === ".jpg" || ext === ".jpeg") return "image/jpeg";
  if (ext === ".png") return "image/png";
  if (ext === ".webp") return "image/webp";
  if (ext === ".gif") return "image/gif";
  return null;
}

export function safeUploadName(name: string) {
  return /^[a-zA-Z0-9._-]+$/.test(name) ? name : null;
}

export async function saveLocalImage(file: File) {
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error("Image must be between 1 byte and 25 MB.");
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = sniff(buffer);
  if (!mime) {
    throw new Error("Only JPEG, PNG, WebP and GIF images are allowed.");
  }
  await mkdir(UPLOAD_DIR, { recursive: true });
  const filename = `${Date.now()}-${randomBytes(6).toString("hex")}.${TYPES[mime]}`;
  await writeFile(path.join(UPLOAD_DIR, filename), buffer);
  return {
    url: `/uploads/${filename}`,
    pathname: `uploads/${filename}`,
  };
}

export function localUploadFile(urlOrPathname: string) {
  const value = urlOrPathname.replace(/^\/+/, "");
  if (!value.startsWith("uploads/")) return null;
  const filename = safeUploadName(value.slice("uploads/".length));
  if (!filename) return null;
  return path.join(UPLOAD_DIR, filename);
}

export async function deleteLocalUpload(urlOrPathname: string) {
  const filePath = localUploadFile(urlOrPathname);
  if (!filePath) return false;
  try {
    await unlink(filePath);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") {
      console.error("Failed to delete local upload", urlOrPathname, error);
    }
  }
  return true;
}
