import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

export const runtime = "nodejs";

// Basic in-memory rate limit (per server instance): 5 submissions / 10 minutes / IP.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "Too many submissions. Please wait a few minutes and try again." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      fieldErrors[key] ??= issue.message;
    }
    return NextResponse.json({ ok: false, error: "Please correct the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const data = parsed.data;
  if (data.company_website) {
    // Honeypot filled → silently treat as spam without sending. Return a generic error, not a fake success.
    return NextResponse.json({ ok: false, error: "Submission could not be processed." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Delivery not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL.");
    return NextResponse.json(
      { ok: false, error: "Online inquiries are not available yet. Please try again later.", code: "NOT_CONFIGURED" },
      { status: 503 },
    );
  }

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
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `New inquiry: ${data.service} — ${data.fullName}`,
        html,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[contact] Resend rejected the email (${res.status}): ${detail}`);
      return NextResponse.json({ ok: false, error: "We couldn't send your inquiry right now. Please try again shortly." }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Failed to reach email service:", err);
    return NextResponse.json({ ok: false, error: "We couldn't send your inquiry right now. Please try again shortly." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
