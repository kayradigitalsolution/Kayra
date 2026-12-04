"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/auth";
import { leadStatuses } from "@/lib/admin/constants";
import { fail, formToObject, success, zodFail, type ActionState } from "@/lib/admin/form";
import { leadSchema } from "@/lib/admin/schemas";

function refresh(id?: string) {
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
  if (id) revalidatePath(`/admin/leads/${id}`);
}

export async function saveLead(id: string | null, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const parsed = leadSchema.safeParse(formToObject(formData));
  if (!parsed.success) return zodFail(parsed.error);

  const res = id
    ? await supabase.from("leads").update(parsed.data).eq("id", id).select("id").maybeSingle()
    : await supabase.from("leads").insert(parsed.data).select("id").single();
  if (res.error) return fail(`Could not save the lead: ${res.error.message}`);
  if (!res.data) return fail("This lead no longer exists.");
  refresh(res.data.id);
  if (!id) redirect(`/admin/leads/${res.data.id}?toast=created`);
  return success("Lead updated.");
}

const statusSchema = z.enum(leadStatuses.map((s) => s.value) as [string, ...string[]]);

export async function setLeadStatus(id: string, status: string): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const s = statusSchema.safeParse(status);
  if (!s.success) return fail("Unknown status.");
  const { data, error } = await supabase.from("leads").update({ status: s.data }).eq("id", id).select("id").maybeSingle();
  if (error) return fail(`Could not update the status: ${error.message}`);
  if (!data) return fail("Lead not found.");
  refresh(id);
  return success(`Status changed to ${leadStatuses.find((x) => x.value === s.data)!.label}.`);
}

export async function scheduleFollowUp(id: string, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const raw = String(formData.get("follow_up_date") ?? "");
  if (raw && !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return fail("Enter a valid date.");
  const update: Record<string, unknown> = { follow_up_date: raw || null };
  if (raw && formData.get("mark_follow_up") === "on") update.status = "follow_up";
  const { error } = await supabase.from("leads").update(update).eq("id", id);
  if (error) return fail(`Could not schedule the follow-up: ${error.message}`);
  refresh(id);
  return success(raw ? "Follow-up scheduled." : "Follow-up cleared.");
}

export async function addLeadNote(leadId: string, _prev: ActionState, formData: FormData): Promise<ActionState> {
  const { supabase, userId } = await requireAdmin();
  const message = String(formData.get("note") ?? "").trim();
  if (!message) return fail("Write a note first.", { note: "Required." });
  if (message.length > 5000) return fail("Notes can be up to 5,000 characters.", { note: "Too long." });
  const { error } = await supabase.from("lead_activities").insert({ lead_id: leadId, type: "note", message, created_by: userId });
  if (error) return fail(`Could not add the note: ${error.message}`);
  refresh(leadId);
  return success("Note added to the lead history.");
}

export async function deleteLeadNote(noteId: string, leadId: string): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("lead_activities").delete().eq("id", noteId).eq("type", "note");
  if (error) return fail(`Could not delete the note: ${error.message}`);
  refresh(leadId);
  return success("Note deleted.");
}

export async function deleteLead(id: string, redirectAfter = false): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("leads").delete().eq("id", id).select("id").maybeSingle();
  if (error) return fail(`Could not delete the lead: ${error.message}`);
  if (!data) return fail("Lead not found — it may already have been deleted.");
  refresh();
  revalidatePath("/admin/inquiries");
  if (redirectAfter) redirect("/admin/leads?toast=deleted");
  return success("Lead deleted.");
}

export async function createClientFromLead(leadId: string): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data: lead, error } = await supabase.from("leads").select("full_name,business_name,phone,email,service,notes").eq("id", leadId).maybeSingle();
  if (error || !lead) return fail(error ? `Could not load the lead: ${error.message}` : "Lead not found.");
  const { data: existing } = await supabase.from("clients").select("id").eq("lead_id", leadId).maybeSingle();
  if (existing) redirect(`/admin/clients/${existing.id}`);
  const { data: client, error: insErr } = await supabase
    .from("clients")
    .insert({ name: lead.full_name, company: lead.business_name, phone: lead.phone, email: lead.email, service: lead.service, notes: lead.notes, lead_id: leadId, project_status: "not_started" })
    .select("id")
    .single();
  if (insErr) return fail(`Could not create the client: ${insErr.message}`);
  await supabase.from("leads").update({ status: "converted" }).eq("id", leadId).neq("status", "converted");
  refresh(leadId);
  revalidatePath("/admin/clients");
  redirect(`/admin/clients/${client.id}?toast=client`);
}
