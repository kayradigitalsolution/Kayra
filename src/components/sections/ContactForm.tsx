"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { budgetOptions, serviceOptions } from "@/lib/contact-schema";
import { Button } from "@/components/ui/Button";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

const field =
  "peer w-full rounded-2xl border bg-white px-5 pb-3 pt-7 text-navy outline-none transition placeholder:text-transparent focus:border-navy aria-[invalid=true]:border-red";
const label =
  "pointer-events-none absolute left-5 top-2.5 text-xs font-semibold text-muted transition-all peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2.5 peer-focus:text-xs peer-focus:font-semibold";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, [status.kind]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = { ...Object.fromEntries(new FormData(form).entries()), started_at: startedAt.current };
    setStatus({ kind: "sending" });
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> } | null;
      if (res.ok && json?.ok) {
        setStatus({ kind: "success" });
        form.reset();
        return;
      }
      if (json?.fieldErrors) setErrors(json.fieldErrors);
      setStatus({ kind: "error", message: json?.error ?? `Something went wrong (error ${res.status}). Please try again.` });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="flex min-h-[520px] flex-col items-center justify-center rounded-[32px] bg-white p-10 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-red/10">
          <CheckCircle2 aria-hidden className="size-10 text-red" />
        </span>
        <h2 className="mt-8 font-display text-3xl font-semibold tracking-tight text-navy">Thank you — inquiry sent.</h2>
        <p className="mt-4 max-w-md text-muted">We&apos;ve received your project details and will get back to you soon.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="mt-8 font-semibold text-navy underline underline-offset-4 hover:text-red">
          Send another inquiry
        </button>
      </div>
    );
  }

  const err = (name: string) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-red">
        <AlertCircle aria-hidden className="size-4" /> {errors[name]}
      </p>
    ) : null;
  const a11y = (name: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate={false} className="rounded-[32px] bg-white p-6 shadow-[0_40px_100px_-40px_rgba(16,29,58,0.35)] md:p-10">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <div className="relative">
            <input id="fullName" name="fullName" required minLength={2} maxLength={100} autoComplete="name" placeholder="Full Name" className={`${field} border-navy/15`} {...a11y("fullName")} />
            <label htmlFor="fullName" className={label}>Full Name *</label>
          </div>
          {err("fullName")}
        </div>
        <div>
          <div className="relative">
            <input id="businessName" name="businessName" maxLength={120} autoComplete="organization" placeholder="Business Name" className={`${field} border-navy/15`} {...a11y("businessName")} />
            <label htmlFor="businessName" className={label}>Business Name</label>
          </div>
          {err("businessName")}
        </div>
        <div>
          <div className="relative">
            <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" placeholder="Email Address" className={`${field} border-navy/15`} {...a11y("email")} />
            <label htmlFor="email" className={label}>Email Address *</label>
          </div>
          {err("email")}
        </div>
        <div>
          <div className="relative">
            <input id="phone" name="phone" type="tel" required pattern="[+()\d\s\-]{7,20}" autoComplete="tel" placeholder="Phone Number" className={`${field} border-navy/15`} {...a11y("phone")} />
            <label htmlFor="phone" className={label}>Phone Number *</label>
          </div>
          {err("phone")}
        </div>
        <div>
          <div className="relative">
            <select id="service" name="service" required defaultValue="" className={`${field} appearance-none border-navy/15`} {...a11y("service")}>
              <option value="" disabled>Select a service</option>
              {serviceOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
            <label htmlFor="service" className="pointer-events-none absolute left-5 top-2.5 text-xs font-semibold text-muted">Service Required *</label>
            <span aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-muted">▾</span>
          </div>
          {err("service")}
        </div>
        <div>
          <div className="relative">
            <select id="budget" name="budget" required defaultValue="" className={`${field} appearance-none border-navy/15`} {...a11y("budget")}>
              <option value="" disabled>Select a budget</option>
              {budgetOptions.map((o) => <option key={o}>{o}</option>)}
            </select>
            <label htmlFor="budget" className="pointer-events-none absolute left-5 top-2.5 text-xs font-semibold text-muted">Project Budget *</label>
            <span aria-hidden className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-muted">▾</span>
          </div>
          {err("budget")}
        </div>
        <div className="md:col-span-2">
          <div className="relative">
            <textarea id="details" name="details" required minLength={20} maxLength={5000} rows={6} placeholder="Project Details" className={`${field} resize-y border-navy/15`} {...a11y("details")} />
            <label htmlFor="details" className={label}>Project Details *</label>
          </div>
          {err("details")}
        </div>
        {/* Honeypot (hidden from people and assistive tech) */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="company_website">Leave this field empty</label>
          <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status.kind === "error" && (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-2xl border border-red/30 bg-red/5 p-4 text-sm text-navy">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-red" />
          <p>{status.message}</p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">Fields marked * are required.</p>
        <Button type="submit" disabled={status.kind === "sending"} icon={status.kind !== "sending"}>
          {status.kind === "sending" ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 aria-hidden className="size-4 animate-spin" /> Sending…
            </span>
          ) : (
            "Send Project Inquiry"
          )}
        </Button>
      </div>
    </form>
  );
}
