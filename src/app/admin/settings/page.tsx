import { saveSettings, saveShareImage } from "@/actions/admin";
import { ImageUploader } from "@/components/admin/image-uploader";
import { requireAdmin } from "@/lib/auth";
import { getAdminSnapshot } from "@/lib/queries";

export default async function AdminSettingsPage() {
  await requireAdmin();
  const { settings } = await getAdminSnapshot();

  return (
    <section className="space-y-10">
      <h1 className="display text-5xl">Settings</h1>
      <form action={saveSettings} className="grid max-w-2xl gap-3">
        <input name="phone" defaultValue={settings.phone} placeholder="Phone" />
        <input name="whatsappNumber" defaultValue={settings.whatsappNumber} placeholder="WhatsApp number with country code" />
        <input name="email" defaultValue={settings.email} placeholder="Email" />
        <input name="address" defaultValue={settings.address} placeholder="Address" />
        <input name="instagramUrl" defaultValue={settings.instagramUrl} placeholder="Instagram URL" />
        <input name="facebookUrl" defaultValue={settings.facebookUrl} placeholder="Facebook URL" />
        <input name="twitterUrl" defaultValue={settings.twitterUrl} placeholder="X (Twitter) URL" />
        <input name="whatsappPrefill" defaultValue={settings.whatsappPrefill} placeholder="WhatsApp prefilled message" />
        <textarea name="studioIntro" rows={4} defaultValue={settings.studioIntro} />
        <input name="heroHeadline" defaultValue={settings.heroHeadline} />
        <input name="heroSubhead" defaultValue={settings.heroSubhead} />
        <input name="defaultShareImageAlt" defaultValue={settings.defaultShareImageAlt} />
        <button type="submit" className="border border-pine bg-pine px-4 py-2 text-mist">
          Save settings
        </button>
      </form>

      <form action={saveShareImage} className="max-w-2xl space-y-3">
        <h2 className="display text-3xl">Default share image</h2>
        <input name="alt" defaultValue={settings.defaultShareImageAlt} required />
        <ImageUploader />
        <button type="submit" className="border border-pine px-4 py-2">
          Save share image
        </button>
      </form>
    </section>
  );
}
