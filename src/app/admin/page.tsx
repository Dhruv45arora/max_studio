import { requireAdmin } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/queries";

export default async function AdminHomePage() {
  await requireAdmin();
  const data = await getAdminSnapshot();
  const openEnquiries = data.enquiries.filter((item) => !item.handled).length;

  return (
    <section>
      <h1 className="display text-5xl">Studio desk</h1>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        <li className="border border-[var(--frame)] p-4">Images: {data.media.length}</li>
        <li className="border border-[var(--frame)] p-4">Blog posts: {data.posts.length}</li>
        <li className="border border-[var(--frame)] p-4">Open enquiries: {openEnquiries}</li>
      </ul>
    </section>
  );
}
