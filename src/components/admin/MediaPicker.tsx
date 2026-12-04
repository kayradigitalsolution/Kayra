"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { MediaItem } from "@/lib/admin/upload";
import { btn, cx } from "./ui";

/** Modal that lets the admin pick previously uploaded images from the media library. */
export function MediaPicker({ open, onClose, onPick, multiple = false }: { open: boolean; onClose: () => void; onPick: (items: MediaItem[]) => void; multiple?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      setSelected([]);
      setItems(null);
      setError(null);
      createClient()
        .from("media")
        .select("id,url,path,file_name,mime_type,size_bytes,alt,folder,created_at")
        .like("mime_type", "image/%")
        .order("created_at", { ascending: false })
        .limit(120)
        .then(({ data, error }) => {
          if (error) setError(error.message);
          else setItems(data as MediaItem[]);
        });
    }
    if (!open && d.open) d.close();
  }, [open]);

  const toggle = (id: string) => setSelected((s) => (multiple ? (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]) : [id]));

  return (
    <dialog ref={ref} onClose={onClose} className="m-auto w-[min(96vw,900px)] rounded-2xl border-0 p-0 shadow-2xl backdrop:bg-navy/50 backdrop:backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-navy/10 px-5 py-4">
        <h2 className="font-display text-lg font-semibold text-navy">Choose from media library</h2>
        <button type="button" onClick={onClose} aria-label="Close" className="grid size-9 place-items-center rounded-lg hover:bg-offwhite">
          <X className="size-5" />
        </button>
      </div>
      <div className="max-h-[60vh] overflow-y-auto p-5">
        {error && <p className="text-sm text-red">Could not load media: {error}</p>}
        {!items && !error && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Loader2 className="size-4 animate-spin" /> Loading…
          </p>
        )}
        {items?.length === 0 && <p className="text-sm text-muted">No images uploaded yet.</p>}
        {items && items.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {items.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => toggle(m.id)}
                  aria-pressed={selected.includes(m.id)}
                  className="block w-full overflow-hidden rounded-xl border-2 border-transparent bg-offwhite text-left aria-pressed:border-red"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.url} alt={m.alt ?? ""} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  <span className="block truncate px-2 py-1.5 text-xs text-muted">{m.file_name}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="flex justify-end gap-2 border-t border-navy/10 px-5 py-4">
        <button type="button" onClick={onClose} className={cx(btn.base, btn.ghost)}>
          Cancel
        </button>
        <button
          type="button"
          disabled={!selected.length}
          onClick={() => {
            onPick((items ?? []).filter((m) => selected.includes(m.id)));
            onClose();
          }}
          className={cx(btn.base, btn.primary)}
        >
          Use {selected.length > 1 ? `${selected.length} images` : "image"}
        </button>
      </div>
    </dialog>
  );
}
