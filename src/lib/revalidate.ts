import { updateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/site";

export function revalidatePublicSite() {
  updateTag(CACHE_TAGS.settings);
  updateTag(CACHE_TAGS.media);
  updateTag(CACHE_TAGS.services);
  updateTag(CACHE_TAGS.founders);
  updateTag(CACHE_TAGS.blog);
  updateTag(CACHE_TAGS.redirects);
}
