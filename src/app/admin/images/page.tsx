import {
  createMediaRecord,
  deleteMediaRecord,
  saveFounderImage,
  saveMediaRecord,
} from "@/actions/admin";
import { ImageUploader } from "@/components/admin/image-uploader";
import { requireAdmin } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/queries";

export default async function AdminImagesPage() {
  await requireAdmin();
  const data = await getAdminSnapshot();

  return (
    <section className="space-y-12">
      <h1 className="display text-5xl">Images</h1>

      <form action={createMediaRecord} className="space-y-3 border border-[var(--frame)] p-4">
        <h2 className="display text-3xl">Add image</h2>
        <select name="kind" defaultValue="gallery">
          <option value="hero">Hero</option>
          <option value="gallery">Gallery</option>
        </select>
        <input name="slot" placeholder="Slot name, e.g. gallery-wedding-08" />
        <input name="alt" placeholder="Alt text" required />
        <input name="category" placeholder="Category" />
        <input name="youtubeId" placeholder="Optional YouTube ID" />
        <input name="sortOrder" type="number" defaultValue={data.media.length} />
        <ImageUploader />
        <button type="submit" className="border border-pine bg-pine px-4 py-2 text-mist">
          Save new image
        </button>
      </form>

      <div className="space-y-6">
        {data.media.map((item) => (
          <form key={item.id} action={saveMediaRecord} className="grid gap-3 border border-[var(--frame)] p-4 md:grid-cols-2">
            <input type="hidden" name="id" value={item.id} />
            <p className="md:col-span-2 text-sm uppercase tracking-[0.14em] text-slate">
              {item.kind} · {item.slot}
            </p>
            {item.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item.url} alt={item.alt} className="max-h-48 object-cover" />
            ) : (
              <div className="neutral-frame">{item.slot}</div>
            )}
            <div className="space-y-2">
              <input name="alt" defaultValue={item.alt} required />
              <input name="category" defaultValue={item.category} />
              <input name="youtubeId" defaultValue={item.youtubeId} />
              <input name="sortOrder" type="number" defaultValue={item.sortOrder} />
              <ImageUploader />
              <button type="submit" className="border border-pine px-3 py-2">
                Save / replace
              </button>
            </div>
            <button formAction={deleteMediaRecord} className="text-tally md:col-span-2 text-left">
              Delete image
            </button>
          </form>
        ))}
      </div>

      <div className="space-y-6">
        <h2 className="display text-3xl">Founder photos</h2>
        {data.founders.map((founder) => (
          <form key={founder.id} action={saveFounderImage} className="space-y-3 border border-[var(--frame)] p-4">
            <input type="hidden" name="id" value={founder.id} />
            <p>
              {founder.name} · {founder.title}
            </p>
            <input name="imageAlt" defaultValue={founder.imageAlt} required />
            <ImageUploader nameUrl="imageUrl" namePathname="imagePathname" />
            <button type="submit" className="border border-pine px-3 py-2">
              Save founder photo
            </button>
          </form>
        ))}
      </div>
    </section>
  );
}
