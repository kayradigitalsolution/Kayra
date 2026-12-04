/**
 * Central business information.
 *
 * Once Supabase is connected, contact details, socials, footer and CTA text are
 * managed in Admin → Website Settings (see src/lib/data/settings.ts). The values
 * below are only used before Supabase is configured.
 *
 * IMPORTANT: Only real, verified details belong here. Every contact field is
 * intentionally `null` until the business supplies it. The UI hides anything
 * that is `null`, so nothing invented is ever shown to visitors.
 */
export const site = {
  name: "Kayra Digital Solution",
  shortName: "Kayra",
  tagline: "Creative Digital Growth Agency",
  description:
    "Kayra Digital Solution is a creative digital growth agency building premium websites and performance-driven Meta Ads, Google Ads and real estate marketing campaigns that help businesses grow.",
  // `||` (not `??`) so an empty value falls back instead of breaking `new URL()` at build time.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),

  contact: {
    email: null as string | null, // e.g. "hello@yourdomain.com"
    phone: null as string | null, // e.g. "+91 00000 00000"
    /** WhatsApp number in international format, digits only, e.g. "919999999999" */
    whatsapp: null as string | null,
    /** Verified business address. When set, the Contact page shows a location section. */
    address: null as string | null,
    /** Google Maps embed URL for the verified address (optional). */
    mapEmbedUrl: null as string | null,
    hours: null as string | null,
  },

  /** Add the real profile URLs. Entries with `url: null` are hidden. */
  socials: [
    { label: "Instagram", url: null as string | null },
    { label: "Facebook", url: null as string | null },
    { label: "LinkedIn", url: null as string | null },
    { label: "YouTube", url: null as string | null },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
