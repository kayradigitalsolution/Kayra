# Kayra Digital Solution — Website

Premium agency site built with **Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · React Three Fiber · GSAP (ScrollTrigger + SplitText) · Lenis**.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Before going live — required content

| What | Where | Status |
|---|---|---|
| **Official logo** | Replace `public/brand/kayra-logo-light.svg` (for dark backgrounds) and `kayra-logo-dark.svg` (for light backgrounds). PNG works too; update the paths in `src/components/layout/Logo.tsx`. Also replace `src/app/icon.svg`. | Placeholder wordmark |
| **Email, phone, WhatsApp, address, hours, socials** | `src/lib/site.ts`. Anything left `null` stays hidden. | Empty |
| **Real portfolio projects** | `src/lib/projects.ts`: add to `realProjects` and set `SHOW_SAMPLE_PROJECTS = false`. Put tall full-page screenshots in `public/portfolio/`. | 6 clearly labelled samples |
| **Contact form delivery** | Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL` (a verified Resend domain). | Not configured: the form shows an honest "not available yet" error |
| **Site URL** | `NEXT_PUBLIC_SITE_URL` in the environment, for canonical URLs and the sitemap. | — |
| **Blog** | `src/lib/posts.ts`. Six starter articles; review and edit before publishing. | Draft content |

## Structure

- `src/app/`: pages (`/`, `/about`, `/services`, `/services/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/blog`, `/blog/[slug]`, `/contact`), `api/contact`, sitemap, robots, 404 and error pages.
- `src/components/three/`: lazy-loaded WebGL hero. It pauses when off-screen, scales down on mobile, and falls back to a CSS glow when WebGL is unavailable.
- `src/components/motion/`: Lenis smooth scroll, line/word reveals, scroll-fill text, magnetic buttons.
- `src/lib/`: all content and data (services, projects, posts, site info, form schema).

## Motion and accessibility

- `prefers-reduced-motion`: turns off smooth scrolling, the preloader, reveals, the page curtain and the 3D animation. All content stays visible.
- Includes a skip link, focus-visible styles, a focus-trapped mobile menu (Esc closes it), labelled form fields with inline server errors, and live-region updates for the filters and search.
- A failsafe un-hides any reveal element if scripts fail.
