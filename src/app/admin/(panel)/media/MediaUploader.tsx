"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, UploadCloud } from "lucide-react";
import { FILE_TYPES, uploadMedia } from "@/lib/admin/upload";
import { useToast } from "@/components/admin/Toaster";
import { cx } from "@/components/admin/ui";

export function MediaUploader() {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<{ done: number; total: number } | null>(null);
  const [over, setOver] = useState(false);
  const toast = useToast();
  const router = useRouter();

  const upload = async (files: File[]) => {
    if (!files.length || busy) return;
    setBusy({ done: 0, total: files.length });
    let ok = 0;
    for (const [i, f] of files.entries()) {
      try {
        await uploadMedia(f, "library", FILE_TYPES);
        ok++;
      } catch (err) {
        toast("error", `${f.name}: ${err instanceof Error ? err.message : "upload failed"}`);
      }
      setBusy({ done: i + 1, total: files.length });
    }
    setBusy(null);
    if (input.current) input.current.value = "";
    if (ok) {
      toast("success", `${ok} file${ok === 1 ? "" : "s"} uploaded.`);
      router.refresh();
    }
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        upload(Array.from(e.dataTransfer.files));
      }}
      className={cx("m-4 rounded-2xl border-2 border-dashed p-6 text-center transition", over ? "border-red bg-red/5" : "border-navy/15 bg-offwhite/50")}
    >
      <input ref={input} id="media-upload" type="file" multiple accept={FILE_TYPES.join(",")} className="sr-only" onChange={(e) => upload(Array.from(e.target.files ?? []))} />
      {busy ? (
        <p className="flex items-center justify-center gap-2 text-sm font-semibold text-navy" role="status">
          <Loader2 className="size-4 animate-spin" /> Uploading {busy.done + 1 > busy.total ? busy.total : busy.done + 1} of {busy.total}…
        </p>
      ) : (
        <>
          <UploadCloud aria-hidden className="mx-auto size-8 text-navy/40" />
          <p className="mt-2 text-sm text-navy">
            Drag files here or{" "}
            <label htmlFor="media-upload" className="cursor-pointer font-semibold text-red underline-offset-4 hover:underline">
              browse
            </label>
          </p>
          <p className="mt-1 text-xs text-muted">JPG, PNG, WebP, AVIF, GIF or PDF · up to 10 MB each</p>
        </>
      )}
    </div>
  );
}
