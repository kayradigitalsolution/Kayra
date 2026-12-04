import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Mail, MailOpen, MessageCircle, Phone, UserPlus } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime, inquiryStatuses, labelFor } from "@/lib/admin/constants";
import { Badge, btn, Card, cx, PageHeader } from "@/components/admin/ui";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { QuickAction } from "@/components/admin/QuickAction";
import { convertInquiryToLead, deleteInquiry, setInquiryStatus } from "../actions";

export const metadata: Metadata = { title: "Inquiry" };

export default async function InquiryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data: r, error } = await supabase.from("inquiries").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load the inquiry: ${error.message}`);
  if (!r) notFound();
  const s = labelFor(inquiryStatuses, r.status);
  const digits = String(r.phone).replace(/[^\d]/g, "");

  const details: [string, string | null][] = [
    ["Business", r.business_name],
    ["Email", r.email],
    ["Phone", r.phone],
    ["Service required", r.service],
    ["Budget", r.budget],
    ["Source", r.source],
    ["Received", formatDateTime(r.created_at)],
  ];

  return (
    <>
      <PageHeader
        title={r.full_name}
        description="Website contact form submission"
        actions={
          <>
            {r.status !== "read" && (
              <QuickAction action={setInquiryStatus.bind(null, id, "read")} className={cx(btn.base, btn.ghost)}>
                <MailOpen className="size-4" /> Mark read
              </QuickAction>
            )}
            {r.status !== "resolved" ? (
              <QuickAction action={setInquiryStatus.bind(null, id, "resolved")} className={cx(btn.base, btn.dark)}>
                <CheckCircle2 className="size-4" /> Mark resolved
              </QuickAction>
            ) : (
              <QuickAction action={setInquiryStatus.bind(null, id, "new")} className={cx(btn.base, btn.ghost)}>
                <Mail className="size-4" /> Mark unread
              </QuickAction>
            )}
            {r.lead_id ? (
              <Link href={`/admin/leads/${r.lead_id}`} className={cx(btn.base, btn.primary)}>
                View lead
              </Link>
            ) : (
              <QuickAction action={convertInquiryToLead.bind(null, id)} className={cx(btn.base, btn.primary)}>
                <UserPlus className="size-4" /> Convert to lead
              </QuickAction>
            )}
            <ConfirmAction label="Delete" title={`Delete inquiry from “${r.full_name}”?`} description="The inquiry will be permanently deleted. Its lead in Lead Management is kept." action={deleteInquiry.bind(null, id, true)} />
          </>
        }
      />
      <div className="grid gap-6 xl:grid-cols-3">
        <Card title="Message" className="xl:col-span-2">
          <div className="p-5">
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-ink">{r.message}</p>
          </div>
        </Card>
        <div className="space-y-6">
          <Card title="Details">
            <dl className="divide-y divide-navy/5 px-5">
              <div className="flex items-center justify-between gap-4 py-3">
                <dt className="text-sm text-muted">Status</dt>
                <dd>
                  <Badge tone={s.tone}>{s.label}</Badge>
                </dd>
              </div>
              {details.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-3">
                  <dt className="shrink-0 text-sm text-muted">{k}</dt>
                  <dd className="break-all text-right text-sm font-medium text-navy">{v || "—"}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card title="Reply">
            <div className="grid gap-2 p-5">
              <a href={`mailto:${r.email}?subject=${encodeURIComponent("Re: your enquiry to Kayra Digital Solution")}`} className={cx(btn.base, btn.ghost, "justify-start")}>
                <Mail className="size-4" /> Email {r.email}
              </a>
              <a href={`tel:${digits}`} className={cx(btn.base, btn.ghost, "justify-start")}>
                <Phone className="size-4" /> Call {r.phone}
              </a>
              {digits.length >= 10 && (
                <a href={`https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`} target="_blank" rel="noopener noreferrer" className={cx(btn.base, btn.ghost, "justify-start")}>
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              )}
            </div>
          </Card>
        </div>
      </div>
      <Link href="/admin/inquiries" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-navy">
        <ArrowLeft className="size-4" /> Back to inquiries
      </Link>
    </>
  );
}
