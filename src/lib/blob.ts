import { del } from "@vercel/blob";
import { deleteLocalUpload } from "@/lib/uploads";

export async function deleteBlobIfPresent(urlOrPathname: string) {
  if (!urlOrPathname) return;
  if (await deleteLocalUpload(urlOrPathname)) return;
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  if (urlOrPathname.startsWith("/")) return;
  try {
    await del(urlOrPathname);
  } catch (error) {
    console.error("Failed to delete blob", urlOrPathname, error);
  }
}
