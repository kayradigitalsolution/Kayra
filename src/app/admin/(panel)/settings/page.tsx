import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/constants";
import type { SettingsRow } from "@/lib/data/settings";
import { PageHeader } from "@/components/admin/ui";
import { SettingsForm } from "./SettingsForm";
import { saveSettings } from "./actions";

export const metadata: Metadata = { title: "Website settings" };

export default async function SettingsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("site_settings").select("*").eq("id", 1).maybeSingle();
  if (error) throw new Error(`Could not load settings: ${error.message}`);
  const values = (data ?? {}) as Partial<SettingsRow>;
  return (
    <>
      <PageHeader title="Website Settings" description={values.updated_at ? `Last saved ${formatDateTime(values.updated_at)}` : "Contact details, social links and homepage text shown on the public website."} />
      <div className="max-w-4xl">
        <SettingsForm action={saveSettings} values={values} />
      </div>
    </>
  );
}
