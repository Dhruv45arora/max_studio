import { markEnquiryHandled } from "@/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/queries";

export default async function AdminEnquiriesPage() {
  await requireAdmin();
  const data = await getAdminSnapshot();

  return (
    <section>
      <h1 className="display text-5xl">Enquiries</h1>
      <ul className="mt-8 space-y-4">
        {data.enquiries.map((enquiry) => (
          <li key={enquiry.id} className="border border-[var(--frame)] p-4">
            <p className="font-medium">
              {enquiry.name} · {enquiry.projectType}
            </p>
            <p className="text-sm text-slate">
              {enquiry.email} · {enquiry.phone}
            </p>
            <p className="mt-2">{enquiry.message}</p>
            {enquiry.handled ? (
              <p className="mt-2 text-sm text-slate">Handled</p>
            ) : (
              <form action={markEnquiryHandled} className="mt-3">
                <input type="hidden" name="id" value={enquiry.id} />
                <button type="submit" className="border border-pine px-3 py-1">
                  Mark handled
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
