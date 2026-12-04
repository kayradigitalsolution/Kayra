"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { fail, success, type ActionState } from "@/lib/admin/form";

export async function updateMediaAlt(id: string, alt: string): Promise<ActionState> {
  const parsed = z.string().trim().max(300, "Alt text must be 300 characters or fewer.").safeParse(alt);
  if (!parsed.success) return fail(parsed.error.issues[0].message);
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("media").update({ alt: parsed.data || null }).eq("id", id).select("id").maybeSingle();
  if (error) return fail(`Could not save the alt text: ${error.message}`);
  if (!data) return fail("File not found.");
  revalidatePath("/admin/media");
  return success("Alt text saved.");
}

/** Removes the stored file and its library record. */
export async function deleteMedia(id: string): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data: item, error } = await supabase.from("media").select("id,path,bucket,url").eq("id", id).maybeSingle();
  if (error) return fail(`Could not load the file: ${error.message}`);
  if (!item) return fail("File not found — it may already have been deleted.");

  const head = { count: "exact", head: true } as const;
  const checks = await Promise.all([
    supabase.from("projects").select("id", head).eq("featured_image_url", item.url),
    supabase.from("project_images").select("id", head).eq("url", item.url),
    supabase.from("blog_posts").select("id", head).eq("cover_url", item.url),
    supabase.from("blog_posts").select("id", head).ilike("content", `%${item.path}%`),
  ]);
  const checkErr = checks.find((c) => c.error)?.error;
  if (checkErr) return fail(`Could not check where the file is used: ${checkErr.message}`);
  const inUse = checks.reduce((n, c) => n + (c.count ?? 0), 0);
  if (inUse > 0) return fail(`This file is used by ${inUse} project/post item${inUse === 1 ? "" : "s"}. Replace it there before deleting.`);

  const { error: rmErr } = await supabase.storage.from(item.bucket).remove([item.path]);
  if (rmErr) return fail(`Could not delete the file from storage: ${rmErr.message}`);
  const { error: delErr } = await supabase.from("media").delete().eq("id", id);
  if (delErr) return fail(`File removed from storage, but its record could not be deleted: ${delErr.message}`);
  revalidatePath("/admin/media");
  return success("File deleted.");
}
