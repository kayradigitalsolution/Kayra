import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime, inquiryStatuses, labelFor, PAGE_SIZE } from "@/lib/admin/constants";
import { pageFrom, sanitizeSearch } from "@/lib/admin/form";
import { Badge, Card, cx, EmptyState, PageHeader, Table, td, th } from "@/components/admin/ui";
import { Filters } from "@/components/admin/Filters";
import { Pagination } from "@/components/admin/Pagination";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { deleteInquiry } from "./actions";

export const metadata: Metadata = { title: "Contact inquiries" };

type Row = { id: string; full_name: string; business_name: string | null; email: string; phone: string; service: string; message: string; status: string; lead_id: string | null; created_at: string };
type SP = { q?: string; status?: string; page?: string };

export default async function InquiriesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = pageFrom(sp.page);
  const q = sanitizeSearch(sp.q);

  let query = supabase
    .from("inquiries")
    .select("id,full_name,business_name,email,phone,service,message,status,lead_id,created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,business_name.ilike.%${q}%`);
  if (sp.status && inquiryStatuses.some((s) => s.value === sp.status)) query = query.eq("status", sp.status);
  const { data, count, error } = await query;
  if (error) throw new Error(`Could not load inquiries: ${error.message}`);
  const rows = (data ?? []) as Row[];
  const filtered = Boolean(q || sp.status);

  return (
    <>
      <PageHeader title="Contact Inquiries" description="Every message sent through the website contact form. Each one is also added to Lead Management." />
      <Card>
        <Filters searchPlaceholder="Search name, phone, email or business…" filters={[{ type: "select", name: "status", label: "Status", options: inquiryStatuses }]} />
        {rows.length === 0 ? (
          <EmptyState
            title={filtered ? "No inquiries match your filters" : "No inquiries yet"}
            text={filtered ? "Try a different search or clear the filters." : "Messages from the website contact form will appear here as soon as they arrive."}
          />
        ) : (
          <Table>
            <thead>
              <tr>
                <th className={th}>From</th>
                <th className={th}>Message</th>
                <th className={th}>Service</th>
                <th className={th}>Status</th>
                <th className={th}>Received</th>
                <th className={`${th} text-right`}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const s = labelFor(inquiryStatuses, r.status);
                const unread = r.status === "new";
                return (
                  <tr key={r.id} className={cx("hover:bg-offwhite/50", unread && "bg-red/[0.03]")}>
                    <td className={td}>
                      <Link href={`/admin/inquiries/${r.id}`} className={cx("text-navy hover:text-red", unread ? "font-bold" : "font-semibold")}>
                        {unread && <span aria-hidden className="mr-1.5 inline-block size-2 rounded-full bg-red align-middle" />}
                        {r.full_name}
                      </Link>
                      <p className="text-xs text-muted">{r.phone} · {r.email}</p>
                    </td>
                    <td className={`${td} max-w-sm`}>
                      <Link href={`/admin/inquiries/${r.id}`} className="line-clamp-2 text-sm text-ink/80 hover:text-navy">
                        {r.message}
                      </Link>
                    </td>
                    <td className={`${td} text-xs text-muted`}>{r.service}</td>
                    <td className={td}>
                      <Badge tone={s.tone}>{s.label}</Badge>
                    </td>
                    <td className={`${td} whitespace-nowrap text-xs text-muted`}>{formatDateTime(r.created_at)}</td>
                    <td className={`${td} text-right`}>
                      <ConfirmAction iconOnly title={`Delete inquiry from “${r.full_name}”?`} description="The inquiry will be permanently deleted. Its lead in Lead Management is kept." action={deleteInquiry.bind(null, r.id, false)} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
        <Pagination page={page} total={count ?? 0} basePath="/admin/inquiries" params={sp} />
      </Card>
    </>
  );
}
