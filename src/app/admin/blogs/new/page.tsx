import { BlogEditor } from "@/components/admin/blog-editor";
import { requireAdmin } from "@/lib/auth";

export default async function NewBlogPage() {
  await requireAdmin();
  return (
    <section>
      <h1 className="display text-5xl">New post</h1>
      <div className="mt-8">
        <BlogEditor />
      </div>
    </section>
  );
}
