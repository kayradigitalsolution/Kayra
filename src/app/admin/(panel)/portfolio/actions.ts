"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { dbError, fail, formToObject, success, zodFail, type ActionState } from "@/lib/admin/form";
import { projectSchema } from "@/lib/admin/schemas";
import { TAGS } from "@/lib/supabase/public";

function refresh(slug?: string) {
  updateTag(TAGS.projects);
  revalidatePath("/admin/portfolio");
  revalidatePath("/admin");
  if (slug) revalidatePath(`/portfolio/${slug}`);
}

export async function saveProject(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const parsed = projectSchema.safeParse(formToObject(formData));
  if (!parsed.success) return zodFail(parsed.error);
  const { gallery, ...v } = parsed.data;

  let publishedAt: string | null | undefined;
  if (v.status === "published") {
    if (id) {
      const { data: current } = await supabase.from("projects").select("published_at").eq("id", id).maybeSingle();
      publishedAt = current?.published_at ?? new Date().toISOString();
    } else publishedAt = new Date().toISOString();
  } else publishedAt = null;

  const row = { ...v, published_at: publishedAt };
  const res = id
    ? await supabase.from("projects").update(row).eq("id", id).select("id").maybeSingle()
    : await supabase.from("projects").insert(row).select("id").single();
  if (res.error) return dbError(res.error, "project");
  if (!res.data) return fail("This project no longer exists.");
  const projectId = res.data.id as string;

  // Replace gallery images with the submitted list (keeps the chosen order).
  const del = await supabase.from("project_images").delete().eq("project_id", projectId);
  if (del.error) return fail(`Project saved, but the gallery could not be updated: ${del.error.message}`);
  if (gallery.length) {
    const ins = await supabase
      .from("project_images")
      .insert(gallery.map((g, i) => ({ project_id: projectId, url: g.url, path: g.path, alt: g.alt || null, sort_order: i })));
    if (ins.error) return fail(`Project saved, but the gallery could not be saved: ${ins.error.message}`);
  }

  refresh(v.slug);
  if (!id) redirect(`/admin/portfolio/${projectId}?toast=created`);
  return success(v.status === "published" ? "Project saved and published." : "Project saved as draft.");
}

export async function setProjectStatus(id: string, status: "draft" | "published"): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  if (status === "published") {
    const { data } = await supabase.from("projects").select("featured_image_url,description").eq("id", id).maybeSingle();
    if (!data?.featured_image_url || !data?.description) return fail("Add a featured image and a description before publishing. Open the project to complete it.");
  }
  const { data, error } = await supabase
    .from("projects")
    .update({ status, ...(status === "published" ? { published_at: new Date().toISOString() } : { published_at: null }) })
    .eq("id", id)
    .select("slug")
    .maybeSingle();
  if (error) return fail(`Could not update the project: ${error.message}`);
  refresh(data?.slug);
  return success(status === "published" ? "Project published — it's now live on the portfolio page." : "Project moved to drafts and hidden from the website.");
}

export async function setProjectFeatured(id: string, featured: boolean): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("projects").update({ is_featured: featured }).eq("id", id);
  if (error) return fail(`Could not update the project: ${error.message}`);
  refresh();
  return success(featured ? "Marked as featured." : "Removed from featured.");
}

export async function deleteProject(id: string, redirectAfter = false): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("projects").delete().eq("id", id).select("slug").maybeSingle();
  if (error) return fail(`Could not delete the project: ${error.message}`);
  if (!data) return fail("Project not found — it may already have been deleted.");
  refresh(data.slug);
  if (redirectAfter) redirect("/admin/portfolio?toast=deleted");
  return success("Project deleted. Its images remain in the Media Library.");
}
