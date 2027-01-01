"use client";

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
      const body = new FormData();
      body.set("file", file);
      const response = await fetch("/api/uploads", {
        method: "POST",
        body,
      });
      const result = (await response.json()) as {
        url?: string;
        pathname?: string;
        error?: string;
      };
      if (!response.ok || !result.url || !result.pathname) {
        throw new Error(result.error || "Upload failed");
      }
      setUrl(result.url);
      setPathname(result.pathname);
      setStatus("Uploaded");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed");
    }
  }

  return (
    <div className="space-y-2">
      <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={onChange} />
      <input type="hidden" name={nameUrl} value={url} />
      <input type="hidden" name={namePathname} value={pathname} />
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" className="max-h-40 object-cover" />
      ) : null}
      {status ? <p className="text-sm text-slate">{status}</p> : null}
    </div>
  );
}
