"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Loader2, Search, X } from "lucide-react";
import { inputCls } from "./ui";

type SelectFilter = { type: "select"; name: string; label: string; options: readonly { value: string; label: string }[] };
type DateFilter = { type: "date"; name: string; label: string };
export type FilterDef = SelectFilter | DateFilter;

/** URL-driven search + filters. Changes update the query string (server re-renders the table). */
export function Filters({ searchPlaceholder, filters = [] }: { searchPlaceholder?: string; filters?: FilterDef[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const [q, setQ] = useState(params.get("q") ?? "");
  const timer = useRef<number>(undefined);

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    start(() => router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false }));
  };

  useEffect(() => {
    if (q === (params.get("q") ?? "")) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => update("q", q.trim()), 350);
    return () => window.clearTimeout(timer.current);
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  const active = [...params.keys()].some((k) => k !== "page" && k !== "view");

  return (
    <div className="flex flex-col gap-3 border-b border-navy/10 p-4 lg:flex-row lg:items-end">
      {searchPlaceholder && (
        <div className="relative flex-1">
          <label htmlFor="admin-search" className="sr-only">
            Search
          </label>
          <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input id="admin-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={searchPlaceholder} className={`${inputCls} pl-9`} />
        </div>
      )}
      <div className="flex flex-wrap items-end gap-3">
        {filters.map((f) => (
          <div key={f.name} className="min-w-[150px]">
            <label htmlFor={`f-${f.name}`} className="mb-1 block text-xs font-semibold text-muted">
              {f.label}
            </label>
            {f.type === "select" ? (
              <select id={`f-${f.name}`} value={params.get(f.name) ?? ""} onChange={(e) => update(f.name, e.target.value)} className={inputCls}>
                <option value="">All</option>
                {f.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            ) : (
              <input id={`f-${f.name}`} type="date" value={params.get(f.name) ?? ""} onChange={(e) => update(f.name, e.target.value)} className={inputCls} />
            )}
          </div>
        ))}
        {active && (
          <button
            type="button"
            onClick={() => {
              setQ("");
              const keep = new URLSearchParams();
              if (params.get("view")) keep.set("view", params.get("view")!);
              start(() => router.replace(keep.size ? `${pathname}?${keep}` : pathname, { scroll: false }));
            }}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-semibold text-muted hover:bg-offwhite hover:text-navy"
          >
            <X className="size-4" /> Clear
          </button>
        )}
        {pending && <Loader2 aria-label="Loading" className="mb-3 size-4 animate-spin text-muted" />}
      </div>
    </div>
  );
}
