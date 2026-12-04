import type { Metadata } from "next";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { clientStatuses, formatDateShort, labelFor, PAGE_SIZE } from "@/lib/admin/constants";
import { pageFrom, sanitizeSearch } from "@/lib/admin/form";
import { Badge, btn, Card, cx, EmptyState, PageHeader, Table, td, th } from "@/components/admin/ui";
import { Filters } from "@/components/admin/Filters";
import { Pagination } from "@/components/admin/Pagination";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { deleteClient } from "./actions";
import type { ClientValues } from "./ClientForm";

export const metadata: Metadata = { title: "Clients" };

type SP = { q?: string; status?: string; page?: string };

export default async function ClientsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = pageFrom(sp.page);
  const q = sanitizeSearch(sp.q);

  let query = supabase
    .from("clients")
    .select("id,name,company,phone,email,service,project_status,start_date,notes,lead_id,created_at,updated_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (q) query = query.or(`name.ilike.%${q}%,company.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%`);
  if (sp.status && clientStatuses.some((s) => s.value === sp.status)) query = query.eq("project_status", sp.status);
  const { data, count, error } = await query;
  if (error) throw new Error(`Could not load clients: ${error.message}`);
  const rows = (data ?? []) as ClientValues[];
  const filtered = Boolean(q || sp.status);

  return (
    <>
      <PageHeader
        title="Clients"
        description="Businesses you are working with, and the status of their projects."
        actions={
          <Link href="/admin/clients/new" className={cx(btn.base, btn.primary)}>
            <Plus className="size-4" /> Add client
          </Link>
        }
      />
      <Card>
        <Filters searchPlaceholder="Search name, company, phone or email…" filters={[{ type: "select", name: "status", label: "Project status", options: clientStatuses }]} />
        {rows.length === 0 ? (
          <EmptyState
            title={filtered ? "No clients match your filters" : "No clients yet"}
            text={filtered ? "Try a different search or clear the filters." : "Add a client, or convert a qualified lead from Lead Management."}
            action={!filtered ? <Link href="/admin/clients/new" className={cx(btn.base, btn.primary)}><Plus className="size-4" /> Add client</Link> : undefined}
          />
        ) : (
          <Table>
            <thead>
              <tr>
                <th className={th}>Client</th>
                <th className={th}>Contact</th>
                <th className={th}>Service</th>
                <th className={th}>Project status</th>
                <th className={th}>Start date</th>
                <th className={`${th} text-right`}>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const s = labelFor(clientStatuses, c.project_status);
                return (
                  <tr key={c.id} className="hover:bg-offwhite/50">
                    <td className={td}>
                      <Link href={`/admin/clients/${c.id}`} className="font-semibold text-navy hover:text-red">
                        {c.name}
                      </Link>
                      <p className="text-xs text-muted">{c.company || "—"}</p>
                    </td>
                    <td className={`${td} text-xs`}>
                      {c.phone && (
                        <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="block text-navy hover:text-red">
                          {c.phone}
                        </a>
                      )}
                      {c.email && (
                        <a href={`mailto:${c.email}`} className="block max-w-[220px] truncate text-muted hover:text-red">
                          {c.email}
                        </a>
                      )}
                      {!c.phone && !c.email && <span className="text-muted">—</span>}
                    </td>
                    <td className={`${td} text-muted`}>{c.service || "—"}</td>
                    <td className={td}>
                      <Badge tone={s.tone}>{s.label}</Badge>
                    </td>
                    <td className={`${td} whitespace-nowrap text-muted`}>{formatDateShort(c.start_date)}</td>
                    <td className={`${td} text-right`}>
                      <ConfirmAction iconOnly title={`Delete client “${c.name}”?`} description="The client record will be permanently deleted." action={deleteClient.bind(null, c.id, false)} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
        <Pagination page={page} total={count ?? 0} basePath="/admin/clients" params={sp} />
      </Card>
    </>
  );
}
