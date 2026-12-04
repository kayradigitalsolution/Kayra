"use client";

import { useState, useTransition } from "react";
import { Check, Copy, FileText, Loader2 } from "lucide-react";
import { formatBytes, type MediaItem } from "@/lib/admin/upload";
import { useToast } from "@/components/admin/Toaster";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { inputCls } from "@/components/admin/ui";
import { deleteMedia, updateMediaAlt } from "./actions";

export function MediaCard({ item }: { item: MediaItem }) {
  const [alt, setAlt] = useState(item.alt ?? "");
  const [copied, setCopied] = useState(false);
  const [pending, start] = useTransition();
  const toast = useToast();
  const isImage = item.mime_type.startsWith("image/");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast("error", "Could not copy — your browser blocked clipboard access.");
    }
  };

  const saveAlt = () => {
    if (alt === (item.alt ?? "")) return;
    start(async () => {
      const r = await updateMediaAlt(item.id, alt);
      toast(r.ok === false ? "error" : "success", r.ok === false ? r.error! : r.message!);
    });
  };

  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white">
      <a href={item.url} target="_blank" rel="noopener noreferrer" className="block aspect-[4/3] bg-offwhite">
        {isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.url} alt={item.alt ?? ""} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="grid h-full place-items-center text-navy/40">
            <FileText className="size-10" />
          </span>
        )}
      </a>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <p className="truncate text-sm font-semibold text-navy" title={item.file_name}>
          {item.file_name}
        </p>
        <p className="text-xs text-muted">
          {formatBytes(item.size_bytes)} · {item.folder}
        </p>
        {isImage && (
          <div className="relative">
            <label htmlFor={`alt-${item.id}`} className="sr-only">
              Alt text for {item.file_name}
            </label>
            <input id={`alt-${item.id}`} value={alt} maxLength={300} onChange={(e) => setAlt(e.target.value)} onBlur={saveAlt} onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), saveAlt())} placeholder="Alt text (describe the image)" className={`${inputCls} py-1.5 pr-8 text-xs`} />
            {pending && <Loader2 className="absolute right-2 top-1/2 size-3.5 -translate-y-1/2 animate-spin text-muted" />}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between pt-1">
          <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-navy hover:bg-offwhite">
            {copied ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />} {copied ? "Copied" : "Copy URL"}
          </button>
          <ConfirmAction iconOnly title={`Delete “${item.file_name}”?`} description="The file will be permanently deleted. Files still used by a project or post cannot be deleted." action={deleteMedia.bind(null, item.id)} />
        </div>
      </div>
    </li>
  );
}
