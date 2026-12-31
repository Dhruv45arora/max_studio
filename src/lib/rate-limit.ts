import { db, hasDatabaseUrl } from "@/lib/safe-db";

const memoryHits = new Map<string, number[]>();

export async function assertRateLimit(
  bucket: string,
  limit: number,
  windowMs: number,
) {
  const now = Date.now();
  if (!hasDatabaseUrl()) {
    const stamps = (memoryHits.get(bucket) ?? []).filter(
      (stamp) => now - stamp < windowMs,
    );
    if (stamps.length >= limit) {
      throw new Error("Too many attempts. Please wait and try again.");
    }
    stamps.push(now);
    memoryHits.set(bucket, stamps);
    return;
  }

  const since = new Date(now - windowMs);
  const recent = await db.orm.public.RateLimitHit.where({ bucket })
    .where((hit) => hit.createdAt.gte(since))
    .all();

  if (recent.length >= limit) {
    throw new Error("Too many attempts. Please wait and try again.");
  }

  await db.orm.public.RateLimitHit.create({ bucket });
}
