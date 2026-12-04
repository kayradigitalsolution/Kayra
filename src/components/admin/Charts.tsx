import { leadStatuses } from "@/lib/admin/constants";

const barColor: Record<string, string> = {
  new: "bg-blue-500",
  contacted: "bg-violet-500",
  follow_up: "bg-amber-500",
  qualified: "bg-teal-500",
  converted: "bg-emerald-500",
  lost: "bg-slate-400",
};

/** Horizontal bars: number of leads in each status. */
export function LeadStatusChart({ counts }: { counts: Record<string, number> }) {
  const max = Math.max(1, ...Object.values(counts));
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  return (
    <figure>
      <figcaption className="sr-only">Leads by status</figcaption>
      <ul className="space-y-3.5">
        {leadStatuses.map((s) => {
          const n = counts[s.value] ?? 0;
          return (
            <li key={s.value} className="grid grid-cols-[96px_1fr_44px] items-center gap-3 text-sm">
              <span className="text-muted">{s.label}</span>
              <span className="h-2.5 overflow-hidden rounded-full bg-offwhite">
                <span className={`block h-full rounded-full ${barColor[s.value]}`} style={{ width: `${(n / max) * 100}%` }} />
              </span>
              <span className="text-right font-semibold tabular-nums text-navy">{n}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs text-muted">{total.toLocaleString("en-IN")} leads in total</p>
    </figure>
  );
}

/** Columns: leads created per month. */
export function MonthlyLeadsChart({ months }: { months: { month: string; total: number }[] }) {
  const max = Math.max(1, ...months.map((m) => m.total));
  return (
    <figure>
      <figcaption className="sr-only">Leads per month</figcaption>
      <div className="flex h-48 items-end gap-3">
        {months.map((m) => {
          const label = new Date(m.month + "T00:00:00").toLocaleDateString("en-IN", { month: "short" });
          return (
            <div key={m.month} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
              <span className="text-xs font-semibold tabular-nums text-navy">{m.total}</span>
              <span className="w-full max-w-12 rounded-t-lg bg-navy transition-all last:bg-red" style={{ height: `${Math.max((m.total / max) * 100, m.total ? 4 : 1)}%` }} title={`${label}: ${m.total}`} />
              <span className="text-xs text-muted">{label}</span>
            </div>
          );
        })}
      </div>
    </figure>
  );
}
