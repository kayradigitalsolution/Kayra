# Kayra Digital Solution — Website

Premium agency site built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber · GSAP (ScrollTrigger + SplitText) · Lenis**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Admin panel (CMS + CRM)

The admin panel is at **`/admin`** and runs on Supabase. **Setup steps are in [ADMIN_SETUP.md](./ADMIN_SETUP.md).** It covers:

- running the migrations
- turning off sign-up
- the environment variables
- `npm run admin:create -- you@domain.com`

It includes:

- **Dashboard** with real counts and charts
- **Portfolio Management**
- **Lead Management (CRM):** table and Kanban views, follow-ups, notes, history, CSV export
- **Blog Management:** Markdown editor, drafts, scheduling, SEO fields, preview
- **Client Management**
- **Contact Inquiries**
- **Media Library**
- **Website Settings**

Until Supabase is configured, the public site falls back to the static content in `src/lib/`, so it never breaks.

## Before going live: required content

| What | Where | Status |
|---|---|---|
| **Official logo** | Replace `public/brand/kayra-logo-light.svg` (for dark backgrounds) and `kayra-logo-dark.svg` (for light backgrounds). PNG works too; update the paths in `src/components/layout/Logo.tsx`. Also replace `src/app/icon.svg`. | Placeholder wordmark |
| **Supabase + admin login** | See [ADMIN_SETUP.md](./ADMIN_SETUP.md). | Not configured |
| **Email, phone, WhatsApp, address, hours, socials, footer, CTA, announcement** | Admin → Website Settings. Before Supabase is set up, `src/lib/site.ts` is used. Empty fields stay hidden. | Empty |
| **Real portfolio projects** | Admin → Portfolio Management. Only *Published* projects are shown. The 6 sample placeholders are shown only while Supabase is not configured. | Samples |
| **Blog** | Admin → Blog Management. The migration copies in the six starter articles. | Starter content |
| **Contact form** | Saved to Supabase (Admin → Contact Inquiries and Leads). Optional email copies via `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`. | Not configured: the form shows an honest "not available yet" error |
| **Site URL** | `NEXT_PUBLIC_SITE_URL` in the environment, for canonical URLs and the sitemap. | — |

## Structure

- `src/app/(site)/`: public pages (`/`, `/about`, `/services`, `/services/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/blog`, `/blog/[slug]`, `/contact`) with the shared public layout. `src/app/admin/`: admin panel. `src/app/api/`: contact form and draft preview. `supabase/migrations/`: database schema and row level security.
- `src/lib/data/`: server data layer that reads Supabase (or the static fallback). `src/lib/admin/`: admin auth, validation and helpers. `src/components/admin/`: admin UI.
- `src/components/three/`: lazy-loaded WebGL hero. It pauses when off-screen, scales down on mobile, and falls back to a CSS glow when WebGL is unavailable.
- `src/components/motion/`: Lenis smooth scroll, line/word reveals, scroll-fill text, magnetic buttons.
- `src/lib/`: all content and data (services, projects, posts, site info, form schema).

## Motion and accessibility

- `prefers-reduced-motion`: turns off smooth scrolling, the preloader, reveals, the page curtain and the 3D animation. All content stays visible.
- Includes a skip link, focus-visible styles, a focus-trapped mobile menu (Esc closes it), labelled form fields with inline server errors, and live-region updates for the filters and search.
- A failsafe un-hides any reveal element if scripts fail.
