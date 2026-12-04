"use server";

import { revalidatePath, updateTag } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { fail, formToObject, success, zodFail, type ActionState } from "@/lib/admin/form";
import { settingsSchema } from "@/lib/admin/schemas";
import { TAGS } from "@/lib/supabase/public";

export async function saveSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const parsed = settingsSchema.safeParse(formToObject(formData));
  if (!parsed.success) return zodFail(parsed.error);
  const { data, error } = await supabase.from("site_settings").upsert({ id: 1, ...parsed.data }).select("id").maybeSingle();
  if (error) return fail(`Could not save settings: ${error.message}`);
  if (!data) return fail("Settings could not be saved.");
  updateTag(TAGS.settings);
  revalidatePath("/", "layout");
  return success("Settings saved — the website has been updated.");
}
