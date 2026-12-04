"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { dbError, fail, formToObject, success, zodFail, type ActionState } from "@/lib/admin/form";
import { clientSchema } from "@/lib/admin/schemas";

function refresh() {
  revalidatePath("/admin/clients");
  revalidatePath("/admin");
}

export async function saveClient(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const parsed = clientSchema.safeParse(formToObject(formData));
  if (!parsed.success) return zodFail(parsed.error);
  const res = id
    ? await supabase.from("clients").update(parsed.data).eq("id", id).select("id").maybeSingle()
    : await supabase.from("clients").insert(parsed.data).select("id").single();
  if (res.error) return dbError(res.error, "client");
  if (!res.data) return fail("This client no longer exists.");
  refresh();
  if (!id) redirect(`/admin/clients/${res.data.id}?toast=created`);
  return success("Client saved.");
}

export async function deleteClient(id: string, redirectAfter = false): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("clients").delete().eq("id", id).select("id").maybeSingle();
  if (error) return fail(`Could not delete the client: ${error.message}`);
  if (!data) return fail("Client not found — it may already have been deleted.");
  refresh();
  if (redirectAfter) redirect("/admin/clients?toast=deleted");
  return success("Client deleted.");
}
