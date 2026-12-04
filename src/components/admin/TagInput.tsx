"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { inputCls } from "./ui";

/** Free-text tags (e.g. technologies). Submits a JSON array in `name`. */
export function TagInput({ name, defaultValue = [], placeholder, suggestions = [] }: { name: string; defaultValue?: string[]; placeholder?: string; suggestions?: string[] }) {
  const [tags, setTags] = useState<string[]>(defaultValue);
  const [text, setText] = useState("");
  const add = (raw: string) => {
    const v = raw.trim().slice(0, 40);
    if (v && !tags.some((t) => t.toLowerCase() === v.toLowerCase()) && tags.length < 20) setTags([...tags, v]);
    setText("");
  };
  return (
    <div>
      <input type="hidden" name={name} value={JSON.stringify(tags)} />
      <div className="flex flex-wrap gap-2 rounded-xl border border-navy/15 bg-white p-2 focus-within:border-navy">
        {tags.map((t) => (
          <span key={t} className="inline-flex items-center gap-1 rounded-lg bg-navy px-2.5 py-1 text-xs font-semibold text-white">
            {t}
            <button type="button" onClick={() => setTags(tags.filter((x) => x !== t))} aria-label={`Remove ${t}`} className="opacity-70 hover:opacity-100">
              <X className="size-3" />
            </button>
          </span>
        ))}
        <input
          id={name}
          value={text}
          list={`${name}-suggestions`}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              add(text);
            } else if (e.key === "Backspace" && !text && tags.length) setTags(tags.slice(0, -1));
          }}
          onBlur={() => text && add(text)}
          placeholder={tags.length ? "" : placeholder}
          className={`${inputCls} min-w-[140px] flex-1 border-0 px-1.5 py-1 focus:ring-0`}
        />
        <datalist id={`${name}-suggestions`}>
          {suggestions.map((s) => (
            <option key={s} value={s} />
          ))}
        </datalist>
      </div>
      <p className="mt-1.5 text-xs text-muted">Press Enter or comma to add.</p>
    </div>
  );
}
