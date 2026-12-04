"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin/auth";
import { fail, success, type ActionState } from "@/lib/admin/form";

function refresh() {
  // The layout shows the unread-inquiry badge in the sidebar.
  revalidatePath("/admin", "layout");
}

export async function setInquiryStatus(id: string, status: "new" | "read" | "resolved"): Promise<ActionState> {
  if (!["new", "read", "resolved"].includes(status)) return fail("Invalid status.");
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("inquiries").update({ status }).eq("id", id).select("id").maybeSingle();
  if (error) return fail(`Could not update the inquiry: ${error.message}`);
  if (!data) return fail("Inquiry not found.");
  refresh();
  return success(status === "resolved" ? "Marked as resolved." : status === "read" ? "Marked as read." : "Marked as unread.");
}

export async function deleteInquiry(id: string, redirectAfter = false): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("inquiries").delete().eq("id", id).select("id").maybeSingle();
  if (error) return fail(`Could not delete the inquiry: ${error.message}`);
  if (!data) return fail("Inquiry not found — it may already have been deleted.");
  refresh();
  if (redirectAfter) redirect("/admin/inquiries?toast=deleted");
  return success("Inquiry deleted. Any lead created from it is kept.");
}

/**
 * Website submissions already create a lead automatically. This is for inquiries
 * whose lead was deleted (or that predate the CRM): it creates a fresh lead.
 */
export async function convertInquiryToLead(id: string): Promise<ActionState> {
  const { supabase } = await requireAdmin();
  const { data: inq, error } = await supabase
    .from("inquiries")
    .select("id,full_name,business_name,email,phone,service,budget,message,source,lead_id")
    .eq("id", id)
    .maybeSingle();
  if (error) return fail(`Could not load the inquiry: ${error.message}`);
  if (!inq) return fail("Inquiry not found.");
  if (inq.lead_id) redirect(`/admin/leads/${inq.lead_id}`);

  const { data: lead, error: insErr } = await supabase
    .from("leads")
    .insert({
      full_name: inq.full_name,
      business_name: inq.business_name,
      email: inq.email,
      phone: inq.phone,
      service: inq.service,
      budget: inq.budget,
      message: inq.message,
      source: inq.source || "Website contact form",
    })
    .select("id")
    .single();
  if (insErr) return fail(`Could not create the lead: ${insErr.message}`);

  const { error: linkErr } = await supabase.from("inquiries").update({ lead_id: lead.id, status: "read" }).eq("id", id);
  if (linkErr) return fail(`Lead created, but the inquiry could not be linked: ${linkErr.message}`);
  refresh();
  revalidatePath("/admin/leads");
  redirect(`/admin/leads/${lead.id}?toast=converted`);
}
