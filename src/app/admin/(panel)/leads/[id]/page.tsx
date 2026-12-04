import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock, CircleDot, MessageSquareText, Pencil, PlusCircle, UserPlus } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateShort, formatDateTime, labelFor, leadStatuses, todayIST } from "@/lib/admin/constants";
import { Badge, Card, PageHeader, btn, cx } from "@/components/admin/ui";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { QuickAction } from "@/components/admin/QuickAction";
import { LeadForm } from "../LeadForm";
import { addLeadNote, createClientFromLead, deleteLead, deleteLeadNote, saveLead, scheduleFollowUp, setLeadStatus } from "../actions";
import { LEAD_COLUMNS, type LeadRow } from "../query";
import { FollowUpForm, NoteForm, StatusSwitcher } from "./LeadSidePanel";

export const metadata: Metadata = { title: "Lead" };

const icons = { created: PlusCircle, status_change: CircleDot, follow_up: CalendarClock, note: MessageSquareText, updated: Pencil };

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const [{ data, error }, history, client, inquiry] = await Promise.all([
    supabase.from("leads").select(LEAD_COLUMNS).eq("id", id).maybeSingle(),
    supabase.from("lead_activities").select("id,type,message,created_at").eq("lead_id", id).order("created_at", { ascending: false }),
    supabase.from("clients").select("id").eq("lead_id", id).maybeSingle(),
    supabase.from("inquiries").select("id").eq("lead_id", id).maybeSingle(),
  ]);
  if (error) throw new Error(`Could not load the lead: ${error.message}`);
  if (!data) notFound();
  if (history.error) throw new Error(`Could not load lead history: ${history.error.message}`);
  const lead = data as LeadRow;
  const s = labelFor(leadStatuses, lead.status);
  const due = lead.follow_up_date && lead.follow_up_date <= todayIST() && !["converted", "lost"].includes(lead.status);

  return (
    <>
      <PageHeader
        title={lead.full_name}
        description={`${lead.source} · created ${formatDateTime(lead.created_at)}`}
        actions={
          <>
            {client.data ? (
              <Link href={`/admin/clients/${client.data.id}`} className={cx(btn.base, btn.ghost)}>
                View client
              </Link>
            ) : (
              <QuickAction action={createClientFromLead.bind(null, id)} className={cx(btn.base, btn.ghost)}>
                <UserPlus className="size-4" /> Create client
              </QuickAction>
            )}
            {inquiry.data && (
              <Link href={`/admin/inquiries/${inquiry.data.id}`} className={cx(btn.base, btn.ghost)}>
                Original inquiry
              </Link>
            )}
            <ConfirmAction label="Delete" title={`Delete lead “${lead.full_name}”?`} description="The lead and its full history will be permanently deleted." action={deleteLead.bind(null, id, true)} />
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <LeadForm action={saveLead.bind(null, id)} values={lead} />
        </div>
        <div className="space-y-6">
          <Card title="Status">
            <div className="space-y-4 p-5">
              <div className="flex items-center gap-2 text-sm text-muted">
                Current: <Badge tone={s.tone}>{s.label}</Badge>
              </div>
              <StatusSwitcher status={lead.status} action={setLeadStatus.bind(null, id)} />
            </div>
          </Card>
          <Card title="Follow-up">
            <div className="space-y-3 p-5">
              {lead.follow_up_date && (
                <p className={cx("text-sm", due ? "font-semibold text-red" : "text-muted")}>
                  {due ? "Due: " : "Scheduled: "}
                  {formatDateShort(lead.follow_up_date)}
                </p>
              )}
              <FollowUpForm current={lead.follow_up_date} action={scheduleFollowUp.bind(null, id)} />
            </div>
          </Card>
          <Card title="History">
            <div className="space-y-5 p-5">
              <NoteForm action={addLeadNote.bind(null, id)} />
              <ol className="relative space-y-4 border-l border-navy/10 pl-5">
                {(history.data ?? []).map((h) => {
                  const Icon = icons[h.type as keyof typeof icons] ?? CircleDot;
                  return (
                    <li key={h.id} className="relative">
                      <span className="absolute -left-[31px] top-0 grid size-5 place-items-center rounded-full bg-white text-navy ring-1 ring-navy/15">
                        <Icon className="size-3" />
                      </span>
                      <div className="flex items-start justify-between gap-2">
                        <p className={cx("text-sm", h.type === "note" ? "whitespace-pre-wrap rounded-lg bg-offwhite px-3 py-2 text-ink" : "text-navy")}>{h.message}</p>
                        {h.type === "note" && <ConfirmAction iconOnly title="Delete this note?" action={deleteLeadNote.bind(null, h.id, id)} />}
                      </div>
                      <p className="mt-1 text-xs text-muted">{formatDateTime(h.created_at)}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
