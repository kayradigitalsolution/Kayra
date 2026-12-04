"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { initialActionState, type ActionState } from "@/lib/admin/form";
import { budgetOptions, leadSources, leadStatuses, serviceOptions } from "@/lib/admin/constants";
import { useActionToast } from "@/components/admin/Toaster";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { Card, Field, inputCls, invalid } from "@/components/admin/ui";
import type { LeadRow } from "./query";

export function LeadForm({ action, values }: { action: (prev: ActionState, fd: FormData) => Promise<ActionState>; values?: LeadRow }) {
  const [state, formAction] = useActionState(action, initialActionState);
  useActionToast(state);
  const e = state.fieldErrors;
  const opt = (list: readonly string[], current?: string | null) => (current && !list.includes(current) ? [current, ...list] : list);

  return (
    <form action={formAction} noValidate>
      <Card title={values ? "Lead details" : "New lead"}>
        <div className="grid gap-5 p-5 md:grid-cols-2">
          <Field label="Full name" name="full_name" required error={e?.full_name}>
            <input id="full_name" name="full_name" defaultValue={values?.full_name} maxLength={120} className={inputCls} {...invalid(e, "full_name")} />
          </Field>
          <Field label="Business name" name="business_name" error={e?.business_name}>
            <input id="business_name" name="business_name" defaultValue={values?.business_name ?? ""} maxLength={160} className={inputCls} />
          </Field>
          <Field label="Phone number" name="phone" error={e?.phone} hint="Phone or email is required.">
            <input id="phone" name="phone" type="tel" defaultValue={values?.phone ?? ""} className={inputCls} {...invalid(e, "phone")} />
          </Field>
          <Field label="Email" name="email" error={e?.email}>
            <input id="email" name="email" type="email" defaultValue={values?.email ?? ""} className={inputCls} {...invalid(e, "email")} />
          </Field>
          <Field label="Service required" name="service" error={e?.service}>
            <select id="service" name="service" defaultValue={values?.service ?? ""} className={inputCls}>
              <option value="">Not specified</option>
              {opt(serviceOptions, values?.service).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Project budget" name="budget" error={e?.budget}>
            <select id="budget" name="budget" defaultValue={values?.budget ?? ""} className={inputCls}>
              <option value="">Not specified</option>
              {opt(budgetOptions, values?.budget).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Lead source" name="source" required error={e?.source}>
            <select id="source" name="source" defaultValue={values?.source ?? "Manual"} className={inputCls}>
              {opt(leadSources, values?.source).map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Lead status" name="status" error={e?.status}>
            <select id="status" name="status" defaultValue={values?.status ?? "new"} className={inputCls}>
              {leadStatuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Follow-up date" name="follow_up_date" error={e?.follow_up_date}>
            <input id="follow_up_date" name="follow_up_date" type="date" defaultValue={values?.follow_up_date ?? ""} className={inputCls} />
          </Field>
          <div className="hidden md:block" />
          <Field label="Message / requirement" name="message" error={e?.message} className="md:col-span-2">
            <textarea id="message" name="message" rows={4} defaultValue={values?.message ?? ""} className={inputCls} />
          </Field>
          <Field label="Internal notes" name="notes" error={e?.notes} hint="Private — never shown to the customer." className="md:col-span-2">
            <textarea id="notes" name="notes" rows={4} defaultValue={values?.notes ?? ""} className={inputCls} />
          </Field>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 px-5 py-4">
          <Link href="/admin/leads" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-navy">
            <ArrowLeft className="size-4" /> Back to leads
          </Link>
          <SubmitButton>{values ? "Save changes" : "Create lead"}</SubmitButton>
        </div>
      </Card>
    </form>
  );
}
