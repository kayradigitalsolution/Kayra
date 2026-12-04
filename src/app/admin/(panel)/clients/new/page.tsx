import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/ui";
import { ClientForm } from "../ClientForm";
import { saveClient } from "../actions";

export const metadata: Metadata = { title: "Add client" };

export default async function NewClientPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add client" description="Clients can also be created from a converted lead." />
      <div className="max-w-4xl">
        <ClientForm action={saveClient.bind(null, null)} />
      </div>
    </>
  );
}
