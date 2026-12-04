import { Plus } from "lucide-react";

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-navy/10 border-y border-navy/10">
      {items.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left font-display text-lg font-medium tracking-tight text-navy transition-colors hover:text-red md:text-xl">
            {f.q}
            <span className="faq-icon grid size-10 shrink-0 place-items-center rounded-full border border-navy/15 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:border-red">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="max-w-3xl pb-7 pr-16 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
