"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ImagePlus, Library, Loader2, X } from "lucide-react";
import { uploadMedia } from "@/lib/admin/upload";
import { MediaPicker } from "./MediaPicker";
import { useToast } from "./Toaster";
import { btn, cx } from "./ui";

export type GalleryImage = { url: string; path: string | null; alt: string };

/** Multiple images with upload, reorder, alt text and removal. Submits JSON in `name`. */
export function GalleryField({ name, defaultImages = [] }: { name: string; defaultImages?: GalleryImage[] }) {
  const [images, setImages] = useState<GalleryImage[]>(defaultImages);
  const [busy, setBusy] = useState(0);
  const [picker, setPicker] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const toast = useToast();

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    const list = Array.from(files);
    setBusy(list.length);
    const results = await Promise.allSettled(list.map((f) => uploadMedia(f, "portfolio")));
    const ok: GalleryImage[] = [];
    results.forEach((r) => {
      if (r.status === "fulfilled") ok.push({ url: r.value.url, path: r.value.path, alt: "" });
      else toast("error", (r.reason as Error).message);
    });
    if (ok.length) {
      setImages((cur) => [...cur, ...ok]);
      toast("success", `${ok.length} image${ok.length > 1 ? "s" : ""} uploaded.`);
    }
    setBusy(0);
    if (input.current) input.current.value = "";
  }

  const move = (i: number, d: -1 | 1) =>
    setImages((cur) => {
      const j = i + d;
      if (j < 0 || j >= cur.length) return cur;
      const next = [...cur];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });

  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(images)} />
      {images.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((img, i) => (
            <li key={img.url + i} className="overflow-hidden rounded-xl border border-navy/10 bg-white">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="aspect-[4/3] w-full object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-navy/80 px-2 py-0.5 text-xs font-semibold text-white">{i + 1}</span>
                <button type="button" onClick={() => setImages((c) => c.filter((_, k) => k !== i))} className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-navy/80 text-white hover:bg-red" aria-label={`Remove image ${i + 1}`}>
                  <X className="size-3.5" />
                </button>
              </div>
              <div className="flex items-center gap-1 p-2">
                <input
                  value={img.alt}
                  onChange={(e) => setImages((c) => c.map((x, k) => (k === i ? { ...x, alt: e.target.value.slice(0, 300) } : x)))}
                  placeholder="Alt text"
                  aria-label={`Alt text for image ${i + 1}`}
                  className="min-w-0 flex-1 rounded-lg border border-navy/10 px-2 py-1 text-xs outline-none focus:border-navy"
                />
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="grid size-7 place-items-center rounded-lg text-muted hover:bg-offwhite disabled:opacity-30" aria-label="Move left">
                  <ArrowLeft className="size-3.5" />
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} className="grid size-7 place-items-center rounded-lg text-muted hover:bg-offwhite disabled:opacity-30" aria-label="Move right">
                  <ArrowRight className="size-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border-2 border-dashed border-navy/15 bg-offwhite p-6 text-center text-sm text-muted">No gallery images yet.</p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" disabled={busy > 0} onClick={() => input.current?.click()} className={cx(btn.base, btn.ghost, "py-2")}>
          {busy ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />} {busy ? `Uploading ${busy}…` : "Upload images"}
        </button>
        <button type="button" disabled={busy > 0} onClick={() => setPicker(true)} className={cx(btn.base, btn.ghost, "py-2")}>
          <Library className="size-4" /> Media library
        </button>
      </div>
      <input ref={input} type="file" multiple accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" tabIndex={-1} onChange={(e) => onFiles(e.target.files)} />
      <MediaPicker multiple open={picker} onClose={() => setPicker(false)} onPick={(ms) => setImages((c) => [...c, ...ms.map((m) => ({ url: m.url, path: m.path, alt: m.alt ?? "" }))])} />
    </div>
  );
}
