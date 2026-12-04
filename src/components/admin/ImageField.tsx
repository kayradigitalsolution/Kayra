"use client";

import { useRef, useState } from "react";
import { ImagePlus, Library, Loader2, X } from "lucide-react";
import { uploadMedia } from "@/lib/admin/upload";
import { MediaPicker } from "./MediaPicker";
import { useToast } from "./Toaster";
import { btn, cx } from "./ui";

/** Single image: upload or pick from library. Submits `${name}_url` and `${name}_path`. */
export function ImageField({ name, folder, defaultUrl, defaultPath, error, tall }: { name: string; folder: "portfolio" | "blog"; defaultUrl?: string | null; defaultPath?: string | null; error?: string; tall?: boolean }) {
  const [url, setUrl] = useState(defaultUrl ?? "");
  const [path, setPath] = useState(defaultPath ?? "");
  const [busy, setBusy] = useState(false);
  const [picker, setPicker] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const toast = useToast();

  async function onFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      const m = await uploadMedia(file, folder);
      setUrl(m.url);
      setPath(m.path);
      toast("success", "Image uploaded.");
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <input type="hidden" name={`${name}_url`} value={url} />
      <input type="hidden" name={`${name}_path`} value={path} />
      <div className={cx("relative overflow-hidden rounded-xl border-2 border-dashed bg-offwhite", error ? "border-red" : "border-navy/15")}>
        {url ? (
          <div className={cx("relative", tall ? "h-72 overflow-y-auto" : "")}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="" className={cx("w-full", tall ? "h-auto" : "aspect-[16/9] object-cover")} />
            <button type="button" onClick={() => { setUrl(""); setPath(""); }} className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-navy/80 text-white hover:bg-red" aria-label="Remove image">
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 p-6 text-center text-sm text-muted">
            {busy ? <Loader2 className="size-6 animate-spin" /> : <ImagePlus className="size-7 text-navy/40" />}
            {busy ? "Uploading…" : "No image selected"}
          </div>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={() => input.current?.click()} className={cx(btn.base, btn.ghost, "py-2")}>
          <ImagePlus className="size-4" /> {url ? "Replace" : "Upload"}
        </button>
        <button type="button" disabled={busy} onClick={() => setPicker(true)} className={cx(btn.base, btn.ghost, "py-2")}>
          <Library className="size-4" /> Media library
        </button>
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" tabIndex={-1} onChange={(e) => onFile(e.target.files?.[0])} />
      {error && <p className="mt-1.5 text-xs font-medium text-red">{error}</p>}
      <MediaPicker open={picker} onClose={() => setPicker(false)} onPick={([m]) => { setUrl(m.url); setPath(m.path); }} />
    </div>
  );
}
