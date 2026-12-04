"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { dbError, fail, formToObject, success, zodFail, type ActionState } from "@/lib/admin/form";
import { postSchema } from "@/lib/admin/schemas";
import { TAGS } from "@/lib/supabase/public";

function refresh(slug?: string) {
  updateTag(TAGS.posts);
  revalidatePath("/admin/blog");
  revalidatePath("/admin");
  if (slug) revalidatePath(`/blog/${slug}`);
}

/** `datetime-local` values have no zone; the business works in IST. */
function toTimestamp(v: string | null) {
  if (!v) return null;
  return /([zZ]|[+-]\d\d:?\d\d)$/.test(v) ? new Date(v).toISOString() : new Date(`${v.length === 16 ? `${v}:00` : v}+05:30`).toISOString();
}

export async function savePost(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const parsed = postSchema.safeParse(formToObject(formData));
  if (!parsed.success) return zodFail(parsed.error);
  const v = parsed.data;
  let publishedAt = toTimestamp(v.published_at);
  if (v.status === "published" && !publishedAt) publishedAt = new Date().toISOString();

  const row = { ...v, published_at: publishedAt };
  const res = id
    ? await supabase.from("blog_posts").update(row).eq("id", id).select("id").maybeSingle()
    : await supabase.from("blog_posts").insert(row).select("id").single();
  if (res.error) return dbError(res.error, "post");
  if (!res.data) return fail("This post no longer exists.");

  refresh(v.slug);
  if (!id) redirect(`/admin/blog/${res.data.id}?toast=created`);
  if (v.status === "draft") return success("Draft saved. It is not visible on the website.");
  return success(publishedAt && Date.parse(publishedAt) > Date.now() ? "Post scheduled — it will appear on the blog at the publication time." : "Post published — it's now live on the blog.");
}

export async function setPostStatus(id: string, status: "draft" | "published"): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data: current, error: readErr } = await supabase.from("blog_posts").select("slug,excerpt,content,published_at").eq("id", id).maybeSingle();
  if (readErr) return fail(`Could not load the post: ${readErr.message}`);
  if (!current) return fail("Post not found.");
  if (status === "published" && (!current.excerpt || current.content.trim().length < 50)) return fail("Add a short description and some content before publishing. Open the post to complete it.");
  const { error } = await supabase
    .from("blog_posts")
    .update({ status, published_at: status === "published" ? (current.published_at ?? new Date().toISOString()) : current.published_at })
    .eq("id", id);
  if (error) return fail(`Could not update the post: ${error.message}`);
  refresh(current.slug);
  return success(status === "published" ? "Post published — it's now live on the blog." : "Post moved to drafts and hidden from the blog.");
}

export async function deletePost(id: string, redirectAfter = false): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("blog_posts").delete().eq("id", id).select("slug").maybeSingle();
  if (error) return fail(`Could not delete the post: ${error.message}`);
  if (!data) return fail("Post not found — it may already have been deleted.");
  refresh(data.slug);
  if (redirectAfter) redirect("/admin/blog?toast=deleted");
  return success("Post deleted.");
}
