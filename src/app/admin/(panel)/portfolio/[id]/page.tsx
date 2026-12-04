import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/constants";
import { PageHeader } from "@/components/admin/ui";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { ProjectForm, type ProjectFormValues } from "../ProjectForm";
import { deleteProject, saveProject } from "../actions";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("projects").select("*, project_images(url,path,alt,sort_order)").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load the project: ${error.message}`);
  if (!data) notFound();

  const values: ProjectFormValues = {
    ...data,
    gallery: [...(data.project_images ?? [])]
      .sort((a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order)
      .map((g: { url: string; path: string | null; alt: string | null }) => ({ url: g.url, path: g.path, alt: g.alt ?? "" })),
  };

  return (
    <>
      <PageHeader
        title={data.name}
        description={`Last updated ${formatDateTime(data.updated_at)}`}
        actions={<ConfirmAction label="Delete project" title={`Delete “${data.name}”?`} description="The project will be removed from the website. Uploaded images stay in the Media Library." action={deleteProject.bind(null, id, true)} />}
      />
      <ProjectForm action={saveProject.bind(null, id)} values={values} />
    </>
  );
}
