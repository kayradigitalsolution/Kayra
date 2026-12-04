import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/ui";
import { ProjectForm } from "../ProjectForm";
import { saveProject } from "../actions";

export const metadata: Metadata = { title: "Add project" };

export default async function NewProjectPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Add project" description="Save as a draft first, preview it, then publish when ready." />
      <ProjectForm action={saveProject.bind(null, null)} />
    </>
  );
}
