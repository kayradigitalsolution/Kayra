import Link from "next/link";
import type { Tone } from "@/lib/admin/constants";

export const btn = {
  base: "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
  primary: "bg-red text-white hover:bg-red-600",
  dark: "bg-navy text-white hover:bg-navy-800",
  ghost: "border border-navy/15 bg-white text-navy hover:border-navy/40 hover:bg-offwhite",
  danger: "border border-red/30 bg-white text-red hover:bg-red hover:text-white",
};
export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-navy md:text-3xl">{title}</h1>
        {description && <p className="mt-1.5 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Card({ children, className = "", title, action }: { children: React.ReactNode; className?: string; title?: string; action?: React.ReactNode }) {
  return (
    <section className={cx("rounded-2xl border border-navy/10 bg-white", className)}>
      {title && (
        <div className="flex items-center justify-between gap-4 border-b border-navy/10 px-5 py-4">
          <h2 className="font-display text-base font-semibold tracking-tight text-navy">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

const toneCls: Record<Tone, string> = {
  blue: "bg-blue-50 text-blue-700 ring-blue-600/15",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/15",
  amber: "bg-amber-50 text-amber-800 ring-amber-600/20",
  teal: "bg-teal-50 text-teal-700 ring-teal-600/15",
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  gray: "bg-slate-100 text-slate-600 ring-slate-500/15",
  red: "bg-red/10 text-red ring-red/20",
};
export function Badge({ tone = "gray", children }: { tone?: Tone; children: React.ReactNode }) {
  return <span className={cx("inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset", toneCls[tone])}>{children}</span>;
}

export function EmptyState({ title, text, action }: { title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span aria-hidden className="mb-4 grid size-12 place-items-center rounded-2xl bg-offwhite text-xl text-navy/30">∅</span>
      <p className="font-display text-base font-semibold text-navy">{title}</p>
      {text && <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function StatCard({ label, value, hint, href, accent }: { label: string; value: number; hint?: string; href?: string; accent?: boolean }) {
  const inner = (
    <div className={cx("h-full rounded-2xl border p-5 transition", accent ? "border-transparent bg-navy text-white" : "border-navy/10 bg-white hover:border-navy/30")}>
      <p className={cx("text-xs font-semibold uppercase tracking-wider", accent ? "text-white/60" : "text-muted")}>{label}</p>
      <p className={cx("mt-3 font-display text-3xl font-semibold tracking-tight", accent ? "text-white" : "text-navy")}>{value.toLocaleString("en-IN")}</p>
      {hint && <p className={cx("mt-1 text-xs", accent ? "text-white/60" : "text-muted")}>{hint}</p>}
    </div>
  );
  return href ? (
    <Link href={href} className="block h-full">
      {inner}
    </Link>
  ) : (
    inner
  );
}

/* ---------- Form primitives ---------- */
export const inputCls =
  "w-full rounded-xl border border-navy/15 bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-navy focus:ring-2 focus:ring-navy/10 aria-[invalid=true]:border-red aria-[invalid=true]:ring-red/10";

export function Field({ label, name, error, hint, required, children, className = "" }: { label: string; name: string; error?: string; hint?: string; required?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-navy">
        {label}
        {required && <span className="text-red"> *</span>}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-xs font-medium text-red">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

export const invalid = (errors: Record<string, string> | undefined, name: string) =>
  errors?.[name] ? { "aria-invalid": true as const, "aria-describedby": `${name}-error` } : {};

export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">{children}</table>
    </div>
  );
}
export const th = "border-b border-navy/10 bg-offwhite/60 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted";
export const td = "border-b border-navy/5 px-4 py-3.5 align-middle";
