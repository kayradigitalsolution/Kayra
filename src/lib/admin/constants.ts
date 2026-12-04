import { budgetOptions, serviceOptions } from "@/lib/contact-schema";
import { projectCategories } from "@/lib/projects";
import { blogCategories } from "@/lib/posts";

export { budgetOptions, serviceOptions, projectCategories, blogCategories };

export const PAGE_SIZE = 20;

export const leadStatuses = [
  { value: "new", label: "New", tone: "blue" },
  { value: "contacted", label: "Contacted", tone: "violet" },
  { value: "follow_up", label: "Follow-up", tone: "amber" },
  { value: "qualified", label: "Qualified", tone: "teal" },
  { value: "converted", label: "Converted", tone: "green" },
  { value: "lost", label: "Lost", tone: "gray" },
] as const;
export type LeadStatus = (typeof leadStatuses)[number]["value"];

export const clientStatuses = [
  { value: "not_started", label: "Not started", tone: "gray" },
  { value: "in_progress", label: "In progress", tone: "blue" },
  { value: "on_hold", label: "On hold", tone: "amber" },
  { value: "completed", label: "Completed", tone: "green" },
] as const;
export type ClientStatus = (typeof clientStatuses)[number]["value"];

export const inquiryStatuses = [
  { value: "new", label: "New", tone: "red" },
  { value: "read", label: "Read", tone: "blue" },
  { value: "resolved", label: "Resolved", tone: "green" },
] as const;

export const publishStatuses = [
  { value: "draft", label: "Draft", tone: "gray" },
  { value: "published", label: "Published", tone: "green" },
] as const;

export const leadSources = ["Manual", "Website contact form", "Phone call", "WhatsApp", "Referral", "Meta Ads", "Google Ads", "Walk-in", "Other"] as const;

export type Tone = "blue" | "violet" | "amber" | "teal" | "green" | "gray" | "red";

export function labelFor<T extends readonly { value: string; label: string; tone: Tone }[]>(list: T, value: string) {
  return list.find((s) => s.value === value) ?? { value, label: value, tone: "gray" as Tone };
}

/** Today's date in India (YYYY-MM-DD), used for follow-up calculations. */
export function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function formatDateShort(iso: string | null | undefined) {
  if (!iso) return "—";
  const d = iso.length === 10 ? new Date(iso + "T00:00:00+05:30") : new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });
}

export function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });
}
