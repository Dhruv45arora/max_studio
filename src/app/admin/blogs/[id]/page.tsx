import { notFound } from "next/navigation";
import { BlogEditor } from "@/components/admin/blog-editor";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/safe-db";

export default async function EditBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const post = await db.orm.public.BlogPost.where({ id }).first();
  if (!post) notFound();
  const row = post as Record<string, unknown>;

  return (
    <section>
      <h1 className="display text-5xl">Edit post</h1>
      <div className="mt-8">
        <BlogEditor
          post={{
            id: String(row.id),
            title: String(row.title),
            slug: String(row.slug),
            excerpt: String(row.excerpt ?? ""),
            contentHtml: String(row.contentHtml ?? ""),
            coverUrl: String(row.coverUrl ?? ""),
            coverPathname: String(row.coverPathname ?? ""),
            coverAlt: String(row.coverAlt ?? ""),
            metaTitle: String(row.metaTitle ?? ""),
            metaDescription: String(row.metaDescription ?? ""),
            status: String(row.status ?? "draft"),
          }}
        />
      </div>
    </section>
  );
}
