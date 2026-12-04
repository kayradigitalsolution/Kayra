"use client";

import Link from "next/link";
import { useOptimistic, useTransition, useState } from "react";
import { CalendarClock, Phone } from "lucide-react";
import { leadStatuses, formatDateShort } from "@/lib/admin/constants";
import { useToast } from "@/components/admin/Toaster";
import { cx } from "@/components/admin/ui";
import { setLeadStatus } from "./actions";
import type { LeadRow } from "./query";

const columnAccent: Record<string, string> = {
  new: "border-t-blue-500",
  contacted: "border-t-violet-500",
  follow_up: "border-t-amber-500",
  qualified: "border-t-teal-500",
  converted: "border-t-emerald-500",
  lost: "border-t-slate-400",
};

/** Drag a card to another column to change its status (or use the select on each card). */
export function Kanban({ leads, today }: { leads: LeadRow[]; today: string }) {
  const toast = useToast();
  const [, start] = useTransition();
  const [dragOver, setDragOver] = useState<string | null>(null);
  const [optimistic, move] = useOptimistic(leads, (cur: LeadRow[], { id, status }: { id: string; status: string }) =>
    cur.map((l) => (l.id === id ? { ...l, status } : l)),
  );

  const change = (id: string, status: string) => {
    const lead = optimistic.find((l) => l.id === id);
    if (!lead || lead.status === status) return;
    start(async () => {
      move({ id, status });
      const res = await setLeadStatus(id, status);
      if (res.ok === false) toast("error", res.error ?? "Could not update status.");
      else toast("success", `${lead.full_name}: ${res.message}`);
    });
  };

  return (
    <div className="flex gap-4 overflow-x-auto p-4 pb-6">
      {leadStatuses.map((col) => {
        const items = optimistic.filter((l) => l.status === col.value);
        return (
          <section
            key={col.value}
            aria-label={`${col.label} (${items.length})`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(col.value);
            }}
            onDragLeave={() => setDragOver((c) => (c === col.value ? null : c))}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(null);
              change(e.dataTransfer.getData("text/lead-id"), col.value);
            }}
            className={cx(
              "flex w-[272px] shrink-0 flex-col rounded-2xl border border-t-4 border-navy/10 bg-offwhite/70 transition",
              columnAccent[col.value],
              dragOver === col.value && "bg-navy/5 ring-2 ring-navy/20",
            )}
          >
            <header className="flex items-center justify-between px-4 py-3">
              <h3 className="text-sm font-semibold text-navy">{col.label}</h3>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-muted">{items.length}</span>
            </header>
            <ul className="flex min-h-24 flex-1 flex-col gap-2.5 px-3 pb-3">
              {items.map((l) => {
                const due = l.follow_up_date && l.follow_up_date <= today && !["converted", "lost"].includes(l.status);
                return (
                  <li
                    key={l.id}
                    draggable
                    onDragStart={(e) => e.dataTransfer.setData("text/lead-id", l.id)}
                    className="cursor-grab rounded-xl border border-navy/10 bg-white p-3.5 shadow-sm transition hover:border-navy/30 active:cursor-grabbing"
                  >
                    <Link href={`/admin/leads/${l.id}`} className="block font-semibold text-navy hover:text-red">
                      {l.full_name}
                    </Link>
                    {l.business_name && <p className="truncate text-xs text-muted">{l.business_name}</p>}
                    <div className="mt-2 flex flex-wrap gap-1.5 text-xs">
                      {l.service && <span className="rounded-md bg-offwhite px-1.5 py-0.5 text-navy">{l.service}</span>}
                      {l.budget && <span className="rounded-md bg-offwhite px-1.5 py-0.5 text-muted">{l.budget}</span>}
                    </div>
                    {l.phone && (
                      <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="mt-2 flex items-center gap-1.5 text-xs text-muted hover:text-navy">
                        <Phone className="size-3" /> {l.phone}
                      </a>
                    )}
                    {l.follow_up_date && (
                      <p className={cx("mt-1.5 flex items-center gap-1.5 text-xs", due ? "font-semibold text-red" : "text-muted")}>
                        <CalendarClock className="size-3" /> {due ? "Follow-up due " : "Follow-up "}
                        {formatDateShort(l.follow_up_date)}
                      </p>
                    )}
                    <label className="sr-only" htmlFor={`k-${l.id}`}>
                      Change status for {l.full_name}
                    </label>
                    <select id={`k-${l.id}`} value={l.status} onChange={(e) => change(l.id, e.target.value)} className="mt-2.5 w-full rounded-lg border border-navy/10 bg-offwhite/60 px-2 py-1 text-xs text-navy">
                      {leadStatuses.map((s) => (
                        <option key={s.value} value={s.value}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </li>
                );
              })}
              {items.length === 0 && <li className="rounded-xl border border-dashed border-navy/15 p-4 text-center text-xs text-muted">Drop leads here</li>}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
