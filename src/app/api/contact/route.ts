import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { createServiceClient } from "@/lib/supabase/service";

export const runtime = "nodejs";

const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 5;
const MIN_FILL_MS = 3_000;

// Fast per-instance limiter. The database check below covers multiple instances.
const hits = new Map<string, number[]>();
function locallyRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_MAX;
}

const json = (body: Record<string, unknown>, status: number) => NextResponse.json(body, { status });
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function hashIp(ip: string) {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || "kayra";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

async function sendNotification(data: ContactInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return { configured: false as const, ok: false };

  const rows: [string, string][] = [
    ["Full name", data.fullName],
    ["Business name", data.businessName || "—"],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Service", data.service],
    ["Budget", data.budget],
  ];
  const html = `<h2 style="font-family:Arial,sans-serif;color:#101D3A">New project inquiry</h2>
<table style="font-family:Arial,sans-serif;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#687084">${k}</td><td style="padding:6px 0;color:#151B2B"><strong>${esc(v)}</strong></td></tr>`)
    .join("")}</table>
<h3 style="font-family:Arial,sans-serif;color:#101D3A">Project details</h3>
<p style="font-family:Arial,sans-serif;white-space:pre-wrap;color:#151B2B">${esc(data.details)}</p>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nProject details:\n${data.details}`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `New inquiry: ${data.service} — ${data.fullName}`, html, text }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error(`[contact] Resend rejected the email (${res.status}): ${await res.text().catch(() => "")}`);
      return { configured: true as const, ok: false };
    }
    return { configured: true as const, ok: true };
  } catch (err) {
    console.error("[contact] Failed to reach email service:", err);
    return { configured: true as const, ok: false };
  }
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (locallyRateLimited(ip)) {
    return json({ ok: false, error: "Too many submissions. Please wait a few minutes and try again." }, 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[String(issue.path[0] ?? "form")] ??= issue.message;
    return json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, 422);
  }
  const data = parsed.data;

  // Spam checks: honeypot filled, or submitted faster than a person could type.
  // Respond with an error (never a fake success) without saving anything.
  if (data.company_website || (data.started_at && Date.now() - data.started_at < MIN_FILL_MS)) {
    return json({ ok: false, error: "Your submission could not be processed. Please try again." }, 400);
  }

  const db = createServiceClient();

  if (db) {
    const ipHash = hashIp(ip);
    const since = new Date(Date.now() - RATE_WINDOW_MS).toISOString();
    const { count, error: countError } = await db
      .from("inquiries")
      .select("id", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("created_at", since);
    if (countError) {
      console.error("[contact] Rate-limit lookup failed:", countError.message);
      return json({ ok: false, error: "We couldn't save your inquiry right now. Please try again shortly." }, 502);
    }
    if ((count ?? 0) >= RATE_MAX) {
      return json({ ok: false, error: "Too many submissions. Please wait a few minutes and try again." }, 429);
    }

    const { error } = await db.rpc("submit_inquiry", {
      p_full_name: data.fullName,
      p_business_name: data.businessName ?? "",
      p_email: data.email,
      p_phone: data.phone,
      p_service: data.service,
      p_budget: data.budget,
      p_message: data.details,
      p_ip_hash: ipHash,
      p_user_agent: req.headers.get("user-agent") ?? "",
    });
    if (error) {
      console.error("[contact] Failed to save inquiry:", error.message);
      return json({ ok: false, error: "We couldn't save your inquiry right now. Please try again shortly." }, 502);
    }

    // The inquiry is safely stored; an email notification is a bonus.
    const mail = await sendNotification(data);
    if (mail.configured && !mail.ok) console.error("[contact] Inquiry saved but the notification email failed.");
    return json({ ok: true }, 200);
  }

  // Supabase not connected yet: email is the only delivery channel.
  const mail = await sendNotification(data);
  if (!mail.configured) {
    console.error("[contact] No delivery configured: set the Supabase variables (recommended) or the Resend variables.");
    return json({ ok: false, error: "Online inquiries are not available yet. Please try again later.", code: "NOT_CONFIGURED" }, 503);
  }
  if (!mail.ok) return json({ ok: false, error: "We couldn't send your inquiry right now. Please try again shortly." }, 502);
  return json({ ok: true }, 200);
}
