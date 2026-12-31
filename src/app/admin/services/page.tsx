import { saveService } from "@/actions/admin";
import { ImageUploader } from "@/components/admin/image-uploader";
import { RichTextEditor } from "@/components/admin/rich-text-editor";
import { requireAdmin } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/queries";

export default async function AdminServicesPage() {
  await requireAdmin();
  const data = await getAdminSnapshot();

  return (
    <section className="space-y-10">
      <h1 className="display text-5xl">Services</h1>
      {data.services.map((service) => (
        <form key={service.id} action={saveService} className="space-y-3 border border-[var(--frame)] p-4">
          <input type="hidden" name="id" value={service.id} />
          <input name="title" defaultValue={service.title} />
          <input name="slug" defaultValue={service.slug} />
          <textarea name="summary" rows={3} defaultValue={service.summary} />
          <textarea name="description" rows={6} defaultValue={service.description} />
          <RichTextEditor name="processHtml" defaultValue={service.processHtml} />
          <input name="imageAlt" defaultValue={service.imageAlt} required />
          <ImageUploader
            nameUrl="imageUrl"
            namePathname="imagePathname"
            defaultUrl={service.imageUrl}
            defaultPathname={service.imagePathname}
          />
          <input name="metaTitle" defaultValue={service.metaTitle} />
          <textarea name="metaDescription" rows={3} defaultValue={service.metaDescription} />
          <div className="space-y-3">
            {service.faqs.map((faq) => (
              <div key={faq.id} className="grid gap-2">
                <input type="hidden" name="faqId" value={faq.id} />
                <input name="faqQuestion" defaultValue={faq.question} />
                <textarea name="faqAnswer" rows={2} defaultValue={faq.answer} />
              </div>
            ))}
            <div className="grid gap-2">
              <input type="hidden" name="faqId" value="" />
              <input name="faqQuestion" placeholder="New question" />
              <textarea name="faqAnswer" rows={2} placeholder="New answer" />
            </div>
          </div>
          <button type="submit" className="border border-pine bg-pine px-4 py-2 text-mist">
            Save service
          </button>
        </form>
      ))}
    </section>
  );
}
