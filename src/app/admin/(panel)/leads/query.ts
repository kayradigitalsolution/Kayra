import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { leadStatuses, serviceOptions, todayIST } from "@/lib/admin/constants";
import { sanitizeSearch } from "@/lib/admin/form";

export type LeadFilters = { q?: string; status?: string; service?: string; from?: string; to?: string; due?: string; source?: string };

export const LEAD_COLUMNS = "id,full_name,business_name,phone,email,service,budget,source,message,status,follow_up_date,notes,created_at,updated_at";

export type LeadRow = {
  id: string;
  full_name: string;
  business_name: string | null;
  phone: string | null;
  email: string | null;
  service: string | null;
  budget: string | null;
  source: string;
  message: string | null;
  status: string;
  follow_up_date: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

const isDate = (v?: string) => Boolean(v && /^\d{4}-\d{2}-\d{2}$/.test(v));

/** Applies the CRM filters (shared by the table, Kanban board and CSV export). */
export function leadsQuery(supabase: SupabaseClient, f: LeadFilters, opts: { count?: boolean } = {}) {
  let query = supabase.from("leads").select(LEAD_COLUMNS, opts.count ? { count: "exact" } : undefined);
  const q = sanitizeSearch(f.q);
  if (q) query = query.or(`full_name.ilike.%${q}%,phone.ilike.%${q}%,email.ilike.%${q}%,business_name.ilike.%${q}%`);
  if (f.status && leadStatuses.some((s) => s.value === f.status)) query = query.eq("status", f.status);
  if (f.service && (serviceOptions as readonly string[]).includes(f.service)) query = query.eq("service", f.service);
  if (isDate(f.from)) query = query.gte("created_at", `${f.from}T00:00:00+05:30`);
  if (isDate(f.to)) query = query.lte("created_at", `${f.to}T23:59:59.999+05:30`);
  if (f.due === "1") query = query.lte("follow_up_date", todayIST()).not("status", "in", "(converted,lost)");
  return query;
}
