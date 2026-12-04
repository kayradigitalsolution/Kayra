"use client";

import { useRef, useState } from "react";
import { Bold, Heading2, Heading3, ImagePlus, Italic, Link2, List, ListOrdered, Loader2, Quote } from "lucide-react";
import { Markdown } from "@/components/ui/Markdown";
import { uploadMedia } from "@/lib/admin/upload";
import { useToast } from "./Toaster";
import { cx, inputCls } from "./ui";

/** Markdown writing area with a formatting toolbar, inline image upload and live preview. */
export function MarkdownEditor({ name, defaultValue = "", error }: { name: string; defaultValue?: string; error?: string }) {
  const [value, setValue] = useState(defaultValue);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [uploading, setUploading] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const toast = useToast();

  const apply = (before: string, after = "", placeholder = "text", linePrefix = false) => {
    const el = area.current;
    if (!el) return;
    const { selectionStart: s, selectionEnd: e } = el;
    const sel = value.slice(s, e) || placeholder;
    let insert: string;
    if (linePrefix) insert = sel.split("\n").map((l, i) => (before === "1. " ? `${i + 1}. ` : before) + l).join("\n");
    else insert = before + sel + after;
    const needsBreak = linePrefix && s > 0 && value[s - 1] !== "\n" ? "\n" : "";
    const next = value.slice(0, s) + needsBreak + insert + value.slice(e);
    setValue(next);
    requestAnimationFrame(() => {
      el.focus();
      const start = s + needsBreak.length + (linePrefix ? 0 : before.length);
      el.setSelectionRange(start, start + (linePrefix ? insert.length : sel.length));
    });
  };

  async function onImage(f: File | undefined) {
    if (!f) return;
    setUploading(true);
    try {
      const m = await uploadMedia(f, "blog");
      apply(`\n![${f.name.replace(/\.[^.]+$/, "")}](${m.url})\n`, "", "", false);
      toast("success", "Image inserted.");
    } catch (e) {
      toast("error", (e as Error).message);
    } finally {
      setUploading(false);
      if (file.current) file.current.value = "";
    }
  }

  const tools = [
    { icon: Heading2, label: "Heading", run: () => apply("## ", "", "Heading", true) },
    { icon: Heading3, label: "Subheading", run: () => apply("### ", "", "Subheading", true) },
    { icon: Bold, label: "Bold", run: () => apply("**", "**", "bold text") },
    { icon: Italic, label: "Italic", run: () => apply("*", "*", "italic text") },
    { icon: Link2, label: "Link", run: () => apply("[", "](https://)", "link text") },
    { icon: List, label: "Bullet list", run: () => apply("- ", "", "List item", true) },
    { icon: ListOrdered, label: "Numbered list", run: () => apply("1. ", "", "List item", true) },
    { icon: Quote, label: "Quote", run: () => apply("> ", "", "Quote", true) },
  ];

  const words = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div className={cx("overflow-hidden rounded-xl border bg-white", error ? "border-red" : "border-navy/15")}>
      <input type="hidden" name={name} value={value} />
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/10 bg-offwhite/60 px-2 py-1.5">
        <div className="flex flex-wrap items-center gap-0.5" role="toolbar" aria-label="Formatting">
          {tools.map((t) => (
            <button key={t.label} type="button" title={t.label} aria-label={t.label} disabled={tab === "preview"} onClick={t.run} className="grid size-8 place-items-center rounded-lg text-navy/70 transition hover:bg-white hover:text-navy disabled:opacity-30">
              <t.icon className="size-4" />
            </button>
          ))}
          <button type="button" title="Insert image" aria-label="Insert image" disabled={tab === "preview" || uploading} onClick={() => file.current?.click()} className="grid size-8 place-items-center rounded-lg text-navy/70 transition hover:bg-white hover:text-navy disabled:opacity-30">
            {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImagePlus className="size-4" />}
          </button>
        </div>
        <div className="flex rounded-lg bg-white p-0.5 text-xs font-semibold" role="tablist">
          {(["write", "preview"] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={cx("rounded-md px-3 py-1.5 capitalize", tab === t ? "bg-navy text-white" : "text-muted hover:text-navy")}>
              {t}
            </button>
          ))}
        </div>
      </div>
      {tab === "write" ? (
        <textarea
          ref={area}
          id={name}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={22}
          placeholder={"Write your article in Markdown.\n\n## A heading\n\nA paragraph with **bold** text and a [link](https://example.com).\n\n- A bullet point"}
          className={`${inputCls} rounded-none border-0 font-mono text-[13px] leading-relaxed focus:ring-0`}
        />
      ) : (
        <div className="max-h-[560px] min-h-[300px] overflow-y-auto px-6 py-5">
          {value.trim() ? <Markdown source={value} /> : <p className="text-sm text-muted">Nothing to preview yet.</p>}
        </div>
      )}
      <div className="border-t border-navy/10 px-3 py-1.5 text-right text-xs text-muted">{words.toLocaleString("en-IN")} words · ~{Math.max(1, Math.round(words / 200))} min read</div>
      <input ref={file} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif" className="sr-only" tabIndex={-1} onChange={(e) => onImage(e.target.files?.[0])} />
    </div>
  );
}
