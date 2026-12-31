import { saveBlog } from "@/actions/admin";
import { ImageUploader } from "@/components/admin/image-uploader";
import { RichTextEditor } from "@/components/admin/rich-text-editor";

type BlogEditorPost = {
  id?: string;
  title?: string;
  slug?: string;
  excerpt?: string;
  contentHtml?: string;
  coverUrl?: string;
  coverPathname?: string;
  coverAlt?: string;
  metaTitle?: string;
  metaDescription?: string;
  status?: string;
};

export function BlogEditor({ post }: { post?: BlogEditorPost }) {
  return (
    <form action={saveBlog} className="space-y-4">
      {post?.id ? <input type="hidden" name="id" value={post.id} /> : null}
      <label className="block">
        Title
        <input name="title" defaultValue={post?.title ?? ""} required />
      </label>
      <label className="block">
        Slug
        <input name="slug" defaultValue={post?.slug ?? ""} />
      </label>
      <label className="block">
        Excerpt
        <textarea name="excerpt" rows={3} defaultValue={post?.excerpt ?? ""} />
      </label>
      <label className="block">
        Cover alt text
        <input name="coverAlt" defaultValue={post?.coverAlt ?? ""} required />
      </label>
      <ImageUploader
        nameUrl="coverUrl"
        namePathname="coverPathname"
        defaultUrl={post?.coverUrl ?? ""}
        defaultPathname={post?.coverPathname ?? ""}
      />
      <RichTextEditor name="contentHtml" defaultValue={post?.contentHtml ?? "<p></p>"} />
      <label className="block">
        Meta title
        <input name="metaTitle" defaultValue={post?.metaTitle ?? ""} />
      </label>
      <label className="block">
        Meta description
        <textarea name="metaDescription" rows={3} defaultValue={post?.metaDescription ?? ""} />
      </label>
      <label className="block">
        Status
        <select name="status" defaultValue={post?.status ?? "draft"}>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </label>
      <button type="submit" className="border border-pine bg-pine px-4 py-2 text-mist">
        Save post
      </button>
    </form>
  );
}
