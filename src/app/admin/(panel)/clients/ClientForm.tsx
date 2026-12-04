"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { initialActionState, type ActionState } from "@/lib/admin/form";
import { clientStatuses, serviceOptions } from "@/lib/admin/constants";
import { useActionToast } from "@/components/admin/Toaster";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { Card, Field, inputCls, invalid } from "@/components/admin/ui";

export type ClientValues = {
  id: string;
  name: string;
  company: string | null;
  phone: string | null;
  email: string | null;
  service: string | null;
  project_status: string;
  start_date: string | null;
  notes: string | null;
  lead_id: string | null;
  created_at: string;
  updated_at: string;
};

export function ClientForm({ action, values }: { action: (prev: ActionState, fd: FormData) => Promise<ActionState>; values?: ClientValues }) {
  const [state, formAction] = useActionState(action, initialActionState);
  useActionToast(state);
  const e = state.fieldErrors;
  const services: readonly string[] = values?.service && !serviceOptions.includes(values.service as never) ? [values.service, ...serviceOptions] : serviceOptions;

  return (
    <form action={formAction} noValidate>
      <Card title={values ? "Client details" : "New client"}>
        <div className="grid gap-5 p-5 md:grid-cols-2">
          <Field label="Client name" name="name" required error={e?.name}>
            <input id="name" name="name" defaultValue={values?.name} maxLength={120} className={inputCls} {...invalid(e, "name")} />
          </Field>
          <Field label="Company" name="company" error={e?.company}>
            <input id="company" name="company" defaultValue={values?.company ?? ""} maxLength={160} className={inputCls} />
          </Field>
          <Field label="Phone" name="phone" error={e?.phone}>
            <input id="phone" name="phone" type="tel" defaultValue={values?.phone ?? ""} className={inputCls} {...invalid(e, "phone")} />
          </Field>
          <Field label="Email" name="email" error={e?.email}>
            <input id="email" name="email" type="email" defaultValue={values?.email ?? ""} className={inputCls} {...invalid(e, "email")} />
          </Field>
          <Field label="Service" name="service" error={e?.service}>
            <select id="service" name="service" defaultValue={values?.service ?? ""} className={inputCls}>
              <option value="">Not specified</option>
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Project status" name="project_status" error={e?.project_status}>
            <select id="project_status" name="project_status" defaultValue={values?.project_status ?? "not_started"} className={inputCls}>
              {clientStatuses.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Start date" name="start_date" error={e?.start_date}>
            <input id="start_date" name="start_date" type="date" defaultValue={values?.start_date ?? ""} className={inputCls} {...invalid(e, "start_date")} />
          </Field>
          <div className="hidden md:block" />
          <Field label="Notes" name="notes" error={e?.notes} className="md:col-span-2">
            <textarea id="notes" name="notes" rows={6} defaultValue={values?.notes ?? ""} className={inputCls} />
          </Field>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 px-5 py-4">
          <Link href="/admin/clients" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-navy">
            <ArrowLeft className="size-4" /> Back to clients
          </Link>
          <SubmitButton>{values ? "Save changes" : "Create client"}</SubmitButton>
        </div>
      </Card>
    </form>
  );
}
