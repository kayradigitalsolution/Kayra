"use client";

import { useActionState, useState } from "react";
import { initialActionState, type ActionState } from "@/lib/admin/form";
import type { SettingsRow } from "@/lib/data/settings";
import { useActionToast } from "@/components/admin/Toaster";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { Card, Field, inputCls, invalid } from "@/components/admin/ui";

export function SettingsForm({ action, values }: { action: (prev: ActionState, fd: FormData) => Promise<ActionState>; values: Partial<SettingsRow> }) {
  const [state, formAction] = useActionState(action, initialActionState);
  useActionToast(state);
  const e = state.fieldErrors;
  const [announce, setAnnounce] = useState(Boolean(values.announcement_enabled));
  const text = (name: keyof SettingsRow, label: string, opts: { type?: string; hint?: string; placeholder?: string; max?: number; span?: boolean } = {}) => (
    <Field label={label} name={name} error={e?.[name]} hint={opts.hint} className={opts.span ? "md:col-span-2" : undefined}>
      <input id={name} name={name} type={opts.type ?? "text"} defaultValue={(values[name] as string | null) ?? ""} placeholder={opts.placeholder} maxLength={opts.max} className={inputCls} {...invalid(e, name)} />
    </Field>
  );

  return (
    <form action={formAction} noValidate className="space-y-6">
      <Card title="Company">
        <div className="grid gap-5 p-5">
          <Field label="Company description" name="company_description" error={e?.company_description} hint="Shown in the website footer.">
            <textarea id="company_description" name="company_description" rows={3} maxLength={600} defaultValue={values.company_description ?? ""} className={inputCls} />
          </Field>
          {text("footer_text", "Footer information", { hint: "Short line shown at the bottom of every page (e.g. registered name, GST number).", max: 300 })}
        </div>
      </Card>

      <Card title="Contact details">
        <div className="grid gap-5 p-5 md:grid-cols-2">
          {text("contact_email", "Contact email", { type: "email", placeholder: "hello@yourdomain.com" })}
          {text("phone", "Phone number", { type: "tel", placeholder: "+91 98765 43210" })}
          {text("whatsapp", "WhatsApp number", { type: "tel", placeholder: "919876543210", hint: "Country code + number. Enables the WhatsApp button on the website." })}
          {text("business_hours", "Business hours", { placeholder: "Mon–Sat, 10am–7pm", max: 120 })}
          <Field label="Office address" name="address" error={e?.address} className="md:col-span-2" hint="Only add a verified address. Leave empty to hide the location section.">
            <textarea id="address" name="address" rows={2} maxLength={400} defaultValue={values.address ?? ""} className={inputCls} />
          </Field>
        </div>
        <p className="border-t border-navy/10 px-5 py-3 text-xs text-muted">Empty fields are hidden on the website — nothing placeholder is ever shown to visitors.</p>
      </Card>

      <Card title="Social media">
        <div className="grid gap-5 p-5 md:grid-cols-2">
          {text("instagram_url", "Instagram", { type: "url", placeholder: "https://instagram.com/…" })}
          {text("facebook_url", "Facebook", { type: "url", placeholder: "https://facebook.com/…" })}
          {text("linkedin_url", "LinkedIn", { type: "url", placeholder: "https://linkedin.com/company/…" })}
          {text("youtube_url", "YouTube", { type: "url", placeholder: "https://youtube.com/@…" })}
        </div>
      </Card>

      <Card title="Homepage call-to-action">
        <div className="grid gap-5 p-5 md:grid-cols-2">
          {text("cta_title", "Heading", { max: 120, span: true })}
          <Field label="Supporting text" name="cta_text" error={e?.cta_text} className="md:col-span-2">
            <textarea id="cta_text" name="cta_text" rows={2} maxLength={300} defaultValue={values.cta_text ?? ""} className={inputCls} />
          </Field>
          {text("cta_button_label", "Button label", { max: 40 })}
        </div>
      </Card>

      <Card title="Announcement bar">
        <div className="grid gap-5 p-5 md:grid-cols-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-navy/10 p-3 md:col-span-2">
            <input type="checkbox" name="announcement_enabled" checked={announce} onChange={(ev) => setAnnounce(ev.target.checked)} className="mt-0.5 size-4 accent-red" />
            <span>
              <span className="block text-sm font-semibold text-navy">Show announcement bar</span>
              <span className="block text-xs text-muted">A slim bar at the very top of every public page.</span>
            </span>
          </label>
          {text("announcement_text", "Announcement text", { max: 200, span: true, placeholder: "e.g. Now booking website projects for January." })}
          {text("announcement_link", "Link (optional)", { placeholder: "/contact or https://…" })}
        </div>
      </Card>

      <div className="sticky bottom-4 flex justify-end">
        <SubmitButton className="shadow-lg">Save settings</SubmitButton>
      </div>
    </form>
  );
}
