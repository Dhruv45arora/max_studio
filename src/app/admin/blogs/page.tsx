import Link from "next/link";
import { deleteBlog } from "@/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/queries";

export default async function AdminBlogsPage() {
  await requireAdmin();
  const data = await getAdminSnapshot();

  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <h1 className="display text-5xl">Blogs</h1>
        <Link href="/admin/blogs/new" className="border border-pine px-3 py-2">
          New post
        </Link>
      </div>
      <ul className="mt-8 space-y-4">
        {data.posts.map((post) => (
          <li key={post.id} className="flex flex-wrap items-center justify-between gap-3 border border-[var(--frame)] p-4">
            <div>
              <p className="font-medium">{post.title}</p>
              <p className="text-sm text-slate">
                {post.status} · /blog/{post.slug}
              </p>
            </div>
            <div className="flex gap-3">
              <Link href={`/admin/blogs/${post.id}`}>Edit</Link>
              <form action={deleteBlog}>
                <input type="hidden" name="id" value={post.id} />
                <button type="submit" className="text-tally">
                  Delete
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
