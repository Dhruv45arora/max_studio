import { db } from "@/prisma/db";

export function hasDatabaseUrl() {
  const url = process.env.DATABASE_URL;
  return Boolean(url && !url.includes("user:password@localhost"));
}

export async function withDb<T>(
  work: () => Promise<T>,
  fallback: T,
): Promise<T> {
  if (!hasDatabaseUrl()) return fallback;
  try {
    return await work();
  } catch (error) {
    console.error("Database query failed, using fallback content.", error);
    return fallback;
  }
}

export { db };
