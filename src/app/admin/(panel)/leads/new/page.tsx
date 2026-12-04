import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/ui";
import { LeadForm } from "../LeadForm";
import { saveLead } from "../actions";

export const metadata: Metadata = { title: "Add lead" };

export default async function NewLeadPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add lead" description="Record a lead from a phone call, WhatsApp, referral or any other source." />
      <div className="max-w-4xl">
        <LeadForm action={saveLead.bind(null, null)} />
      </div>
    </>
  );
}
