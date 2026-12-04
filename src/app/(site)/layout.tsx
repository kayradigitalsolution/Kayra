import Link from "next/link";
import { draftMode } from "next/headers";
import { ArrowUpRight } from "lucide-react";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/layout/Preloader";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { getSiteSettings } from "@/lib/data/settings";
import { site } from "@/lib/site";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();
  const preview = (await draftMode()).isEnabled;

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    ...(settings.socials.length ? { sameAs: settings.socials.map((s) => s.url) } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.phone ? { telephone: settings.phone } : {}),
  };

  return (
    <SmoothScroll>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <Preloader />
      {preview && (
        <div className="fixed inset-x-0 bottom-0 z-[95] flex items-center justify-center gap-4 bg-red px-4 py-2.5 text-sm font-semibold text-white">
          Preview mode — you are seeing unpublished content.
          <a href="/api/preview/exit" className="rounded-full bg-white/20 px-3 py-1 hover:bg-white/30">
            Exit preview
          </a>
        </div>
      )}
      {settings.announcement && (
        <div className="relative z-[55] bg-red text-center text-sm font-medium text-white">
          {settings.announcement.link ? (
            <Link href={settings.announcement.link} className="group inline-flex items-center gap-2 px-4 py-2.5">
              {settings.announcement.text}
              <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />
            </Link>
          ) : (
            <p className="px-4 py-2.5">{settings.announcement.text}</p>
          )}
        </div>
      )}
      <Nav socials={settings.socials} offsetTop={Boolean(settings.announcement)} />
      <main id="main">{children}</main>
      <Footer />
    </SmoothScroll>
  );
}
