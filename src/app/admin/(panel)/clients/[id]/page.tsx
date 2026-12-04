import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/constants";
import { btn, cx, PageHeader } from "@/components/admin/ui";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { ClientForm, type ClientValues } from "../ClientForm";
import { deleteClient, saveClient } from "../actions";

export const metadata: Metadata = { title: "Client" };

export default async function ClientPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("clients").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load the client: ${error.message}`);
  if (!data) notFound();
  const c = data as ClientValues;

  return (
    <>
      <PageHeader
        title={c.name}
        description={`Client since ${formatDateTime(c.created_at)}`}
        actions={
          <>
            {c.lead_id && (
              <Link href={`/admin/leads/${c.lead_id}`} className={cx(btn.base, btn.ghost)}>
                View original lead
              </Link>
            )}
            <ConfirmAction label="Delete" title={`Delete client “${c.name}”?`} description="The client record will be permanently deleted. The original lead (if any) is kept." action={deleteClient.bind(null, id, true)} />
          </>
        }
      />
      <div className="max-w-4xl">
        <ClientForm action={saveClient.bind(null, id)} values={c} />
      </div>
    </>
  );
}
