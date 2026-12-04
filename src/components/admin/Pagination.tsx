import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PAGE_SIZE } from "@/lib/admin/constants";

export function Pagination({ page, total, basePath, params, pageSize = PAGE_SIZE }: { page: number; total: number; basePath: string; params: Record<string, string | undefined>; pageSize?: number }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const href = (p: number) => {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => v && k !== "page" && sp.set(k, v));
    if (p > 1) sp.set("page", String(p));
    const q = sp.toString();
    return q ? `${basePath}?${q}` : basePath;
  };
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  const link = "inline-flex items-center gap-1 rounded-lg border border-navy/15 px-3 py-1.5 text-sm font-semibold text-navy transition hover:bg-offwhite";
  const disabled = "inline-flex items-center gap-1 rounded-lg border border-navy/10 px-3 py-1.5 text-sm font-semibold text-navy/30";
  return (
    <nav aria-label="Pagination" className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-muted">
      <p>
        {total === 0 ? "No results" : `Showing ${from}–${to} of ${total.toLocaleString("en-IN")}`}
      </p>
      <div className="flex items-center gap-2">
        {page > 1 ? <Link className={link} href={href(page - 1)}><ChevronLeft className="size-4" />Prev</Link> : <span className={disabled}><ChevronLeft className="size-4" />Prev</span>}
        <span className="px-1">
          {page} / {pages}
        </span>
        {page < pages ? <Link className={link} href={href(page + 1)}>Next<ChevronRight className="size-4" /></Link> : <span className={disabled}>Next<ChevronRight className="size-4" /></span>}
      </div>
    </nav>
  );
}
