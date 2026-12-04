import { requireAdmin } from "@/lib/admin/auth";
import { labelFor, leadStatuses, todayIST } from "@/lib/admin/constants";
import { leadsQuery, type LeadRow } from "../query";

/** CSV export of leads, honouring the same filters as the CRM table. Admin only. */
export async function GET(request: Request) {
  const { supabase } = await requireAdmin();
  const sp = Object.fromEntries(new URL(request.url).searchParams);
  const { data, error } = await leadsQuery(supabase, sp).order("created_at", { ascending: false }).limit(10000);
  if (error) return new Response(`Export failed: ${error.message}`, { status: 500 });

  const header = ["Full Name", "Business Name", "Phone", "Email", "Service", "Budget", "Source", "Status", "Follow-up Date", "Message", "Internal Notes", "Created"];
  // Prefix cells that spreadsheets would treat as formulas (CSV injection).
  const cell = (v: unknown) => {
    let s = v == null ? "" : String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const lines = ((data ?? []) as LeadRow[]).map((l) =>
    [l.full_name, l.business_name, l.phone, l.email, l.service, l.budget, l.source, labelFor(leadStatuses, l.status).label, l.follow_up_date, l.message, l.notes, new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })]
      .map(cell)
      .join(","),
  );
  const csv = "﻿" + [header.map(cell).join(","), ...lines].join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="kayra-leads-${todayIST()}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
