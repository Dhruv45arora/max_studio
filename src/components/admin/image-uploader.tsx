"use client";

import { upload } from "@vercel/blob/client";
import { useState } from "react";

export function ImageUploader({
  nameUrl = "url",
  namePathname = "pathname",
  defaultUrl = "",
  defaultPathname = "",
}: {
  nameUrl?: string;
  namePathname?: string;
  defaultUrl?: string;
  defaultPathname?: string;
}) {
  const [url, setUrl] = useState(defaultUrl);
  const [pathname, setPathname] = useState(defaultPathname);
  const [status, setStatus] = useState("");

  async function onChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setStatus("Uploading…");
    try {
      const blob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/blob/upload",
        multipart: file.size > 4 * 1024 * 1024,
      });
      setUrl(blob.url);
      setPathname(blob.pathname);
      setStatus("Uploaded");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed");
    }
  }

  return (
    <div className="space-y-2">
      <input type="file" accept="image/*" onChange={onChange} />
      <input type="hidden" name={nameUrl} value={url} />
      <input type="hidden" name={namePathname} value={pathname} />
      {status ? <p className="text-sm text-slate">{status}</p> : null}
    </div>
  );
}
