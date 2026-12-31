"use client";

import { useRef } from "react";

export function RichTextEditor({
  name,
  defaultValue,
}: {
  name: string;
  defaultValue: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function sync() {
    if (inputRef.current && ref.current) {
      inputRef.current.value = ref.current.innerHTML;
    }
  }

  function command(cmd: string, value?: string) {
    document.execCommand(cmd, false, value);
    sync();
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="border px-2 py-1 text-sm" onClick={() => command("bold")}>
          Bold
        </button>
        <button type="button" className="border px-2 py-1 text-sm" onClick={() => command("italic")}>
          Italic
        </button>
        <button type="button" className="border px-2 py-1 text-sm" onClick={() => command("formatBlock", "h2")}>
          Heading
        </button>
        <button type="button" className="border px-2 py-1 text-sm" onClick={() => command("insertUnorderedList")}>
          List
        </button>
        <button
          type="button"
          className="border px-2 py-1 text-sm"
          onClick={() => {
            const href = window.prompt("Link URL");
            if (href) command("createLink", href);
          }}
        >
          Link
        </button>
      </div>
      <div
        ref={ref}
        className="min-h-48 border border-[var(--frame)] bg-white p-3"
        contentEditable
        suppressContentEditableWarning
        dangerouslySetInnerHTML={{ __html: defaultValue }}
        onInput={sync}
      />
      <input ref={inputRef} type="hidden" name={name} defaultValue={defaultValue} />
    </div>
  );
}
