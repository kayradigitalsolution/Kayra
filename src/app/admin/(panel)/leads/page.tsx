import type { Metadata } from "next";
import Link from "next/link";
import { Download, KanbanSquare, Plus, Rows3 } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateShort, labelFor, leadStatuses, PAGE_SIZE, serviceOptions, todayIST } from "@/lib/admin/constants";
import { pageFrom } from "@/lib/admin/form";
import { Badge, btn, Card, cx, EmptyState, PageHeader, Table, td, th } from "@/components/admin/ui";
import { Filters } from "@/components/admin/Filters";
import { Pagination } from "@/components/admin/Pagination";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { Kanban } from "./Kanban";
import { deleteLead } from "./actions";
import { leadsQuery, type LeadFilters, type LeadRow } from "./query";

export const metadata: Metadata = { title: "Leads" };

const KANBAN_LIMIT = 300;

export default async function LeadsPage({ searchParams }: { searchParams: Promise<LeadFilters & { page?: string; view?: string }> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const view = sp.view === "kanban" ? "kanban" : "table";
  const page = pageFrom(sp.page);
  const today = todayIST();

  const base = leadsQuery(supabase, sp, { count: true }).order("created_at", { ascending: false });
  const { data, count, error } = view === "kanban" ? await base.limit(KANBAN_LIMIT) : await base.range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (error) throw new Error(`Could not load leads: ${error.message}`);
  const rows = (data ?? []) as LeadRow[];
  const filtered = Boolean(sp.q || sp.status || sp.service || sp.from || sp.to || sp.due);

  const exportParams = new URLSearchParams(Object.entries(sp).filter(([k, v]) => v && !["page", "view"].includes(k)) as [string, string][]);
  const viewHref = (v: string) => {
    const p = new URLSearchParams(Object.entries(sp).filter(([k, val]) => val && k !== "page" && k !== "view") as [string, string][]);
    if (v === "kanban") p.set("view", "kanban");
    return p.size ? `/admin/leads?${p}` : "/admin/leads";
  };

  return (
    <>
      <PageHeader
        title="Lead Management"
        description="Every website enquiry is added here automatically. Track, follow up and convert."
        actions={
          <>
            <a href={`/admin/leads/export${exportParams.size ? `?${exportParams}` : ""}`} className={cx(btn.base, btn.ghost)}>
              <Download className="size-4" /> Export CSV
            </a>
            <Link href="/admin/leads/new" className={cx(btn.base, btn.primary)}>
              <Plus className="size-4" /> Add lead
            </Link>
          </>
        }
      />
      <Card>
        <div className="flex items-center justify-between gap-3 border-b border-navy/10 px-4 pt-3">
          <div className="flex gap-1" role="tablist" aria-label="View">
            {[
              { v: "table", label: "Table", icon: Rows3 },
              { v: "kanban", label: "Kanban", icon: KanbanSquare },
            ].map((t) => (
              <Link key={t.v} href={viewHref(t.v)} role="tab" aria-selected={view === t.v} className={cx("-mb-px inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-semibold", view === t.v ? "border-red text-navy" : "border-transparent text-muted hover:text-navy")}>
                <t.icon className="size-4" /> {t.label}
              </Link>
            ))}
          </div>
          {sp.due === "1" && <Badge tone="red">Showing follow-ups due</Badge>}
        </div>
        <Filters
          searchPlaceholder="Search name, phone, email or business…"
          filters={[
            { type: "select", name: "status", label: "Status", options: leadStatuses },
            { type: "select", name: "service", label: "Service", options: serviceOptions.map((s) => ({ value: s, label: s })) },
            { type: "date", name: "from", label: "From" },
            { type: "date", name: "to", label: "To" },
          ]}
        />

        {rows.length === 0 ? (
          <EmptyState
            title={filtered ? "No leads match your filters" : "No leads yet"}
            text={filtered ? "Try a different search or clear the filters." : "Contact form submissions are added automatically. You can also add leads manually."}
            action={!filtered ? <Link href="/admin/leads/new" className={cx(btn.base, btn.primary)}><Plus className="size-4" /> Add lead</Link> : undefined}
          />
        ) : view === "kanban" ? (
          <>
            <Kanban leads={rows} today={today} />
            {(count ?? 0) > KANBAN_LIMIT && <p className="px-4 pb-4 text-xs text-muted">Showing the newest {KANBAN_LIMIT} of {count} leads. Use filters to narrow the board.</p>}
          </>
        ) : (
          <>
            <Table>
              <thead>
                <tr>
                  <th className={th}>Lead</th>
                  <th className={th}>Contact</th>
                  <th className={th}>Service / Budget</th>
                  <th className={th}>Status</th>
                  <th className={th}>Follow-up</th>
                  <th className={th}>Source</th>
                  <th className={th}>Created</th>
                  <th className={`${th} text-right`}>
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((l) => {
                  const s = labelFor(leadStatuses, l.status);
                  const due = l.follow_up_date && l.follow_up_date <= today && !["converted", "lost"].includes(l.status);
                  return (
                    <tr key={l.id} className="hover:bg-offwhite/50">
                      <td className={td}>
                        <Link href={`/admin/leads/${l.id}`} className="font-semibold text-navy hover:text-red">
                          {l.full_name}
                        </Link>
                        <p className="text-xs text-muted">{l.business_name || "—"}</p>
                      </td>
                      <td className={`${td} text-xs`}>
                        {l.phone && (
                          <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="block text-navy hover:text-red">
                            {l.phone}
                          </a>
                        )}
                        {l.email && (
                          <a href={`mailto:${l.email}`} className="block max-w-[200px] truncate text-muted hover:text-red">
                            {l.email}
                          </a>
                        )}
                      </td>
                      <td className={`${td} text-xs`}>
                        <span className="block text-navy">{l.service || "—"}</span>
                        <span className="text-muted">{l.budget || ""}</span>
                      </td>
                      <td className={td}>
                        <Badge tone={s.tone}>{s.label}</Badge>
                      </td>
                      <td className={cx(td, "text-xs", due ? "font-semibold text-red" : "text-muted")}>{l.follow_up_date ? formatDateShort(l.follow_up_date) : "—"}</td>
                      <td className={`${td} text-xs text-muted`}>{l.source}</td>
                      <td className={`${td} whitespace-nowrap text-xs text-muted`}>{formatDateShort(l.created_at)}</td>
                      <td className={`${td} text-right`}>
                        <ConfirmAction iconOnly title={`Delete lead “${l.full_name}”?`} description="The lead and its full history will be permanently deleted." action={deleteLead.bind(null, l.id, false)} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
            <Pagination page={page} total={count ?? 0} basePath="/admin/leads" params={sp} />
          </>
        )}
      </Card>
    </>
  );
}
