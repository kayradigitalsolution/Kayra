import "server-only";
import { cache } from "react";
import { site } from "@/lib/site";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient, TAGS } from "@/lib/supabase/public";

export type SiteSettings = {
  companyDescription: string;
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  hours: string | null;
  socials: { label: string; url: string }[];
  footerText: string;
  cta: { title: string; text: string; button: string };
  announcement: { text: string; link: string | null } | null;
};

const DEFAULTS = {
  companyDescription:
    "A creative digital growth agency building premium websites and performance-driven marketing that helps businesses grow.",
  footerText: "Creative Digital Growth Agency",
  cta: {
    title: "Ready to Build Something Great?",
    text: "Let's create a digital experience that moves your business forward.",
    button: "Start Your Project",
  },
};

function staticSettings(): SiteSettings {
  return {
    companyDescription: DEFAULTS.companyDescription,
    email: site.contact.email,
    phone: site.contact.phone,
    whatsapp: site.contact.whatsapp,
    address: site.contact.address,
    hours: site.contact.hours,
    socials: site.socials.filter((s) => s.url).map((s) => ({ label: s.label, url: s.url as string })),
    footerText: DEFAULTS.footerText,
    cta: DEFAULTS.cta,
    announcement: null,
  };
}

export type SettingsRow = {
  company_description: string | null;
  contact_email: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string | null;
  business_hours: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
  youtube_url: string | null;
  footer_text: string | null;
  cta_title: string | null;
  cta_text: string | null;
  cta_button_label: string | null;
  announcement_enabled: boolean;
  announcement_text: string | null;
  announcement_link: string | null;
  updated_at: string;
};

/**
 * Website settings for the public site. Before Supabase is connected the
 * static values in src/lib/site.ts are used, so the live site keeps working.
 */
export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  if (!isSupabaseConfigured) return staticSettings();

  const { data, error } = await createPublicClient([TAGS.settings])
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle<SettingsRow>();
  if (error) throw new Error(`Failed to load website settings: ${error.message}`);
  if (!data) throw new Error("Website settings row is missing. Run the Supabase migrations.");

  const socials = [
    { label: "Instagram", url: data.instagram_url },
    { label: "Facebook", url: data.facebook_url },
    { label: "LinkedIn", url: data.linkedin_url },
    { label: "YouTube", url: data.youtube_url },
  ].filter((s): s is { label: string; url: string } => Boolean(s.url));

  return {
    companyDescription: data.company_description || DEFAULTS.companyDescription,
    email: data.contact_email,
    phone: data.phone,
    whatsapp: data.whatsapp,
    address: data.address,
    hours: data.business_hours,
    socials,
    footerText: data.footer_text || DEFAULTS.footerText,
    cta: {
      title: data.cta_title || DEFAULTS.cta.title,
      text: data.cta_text || DEFAULTS.cta.text,
      button: data.cta_button_label || DEFAULTS.cta.button,
    },
    announcement:
      data.announcement_enabled && data.announcement_text
        ? { text: data.announcement_text, link: data.announcement_link }
        : null,
  };
});

export function whatsappHref(settings: SiteSettings, message = "Hi Kayra, I'd like to discuss a project.") {
  return settings.whatsapp ? `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(message)}` : null;
}
