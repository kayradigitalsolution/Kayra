import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/services";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { CTASection } from "@/components/sections/CTASection";
import { HomeProcess } from "@/components/home/HomeProcess";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design & development, Meta Ads, Google Ads and real estate digital marketing from Kayra Digital Solution.",
  alternates: { canonical: "/services" },
};

const panelBg = ["bg-navy", "bg-navy-800", "bg-navy-700", "bg-red"];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything You Need to Grow Online."
        text="Clear, focused services for business owners who want results — explained simply, delivered with care."
      >
        <ul className="flex flex-wrap gap-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/80 transition hover:border-red hover:bg-red hover:text-white"
              >
                {s.shortTitle}
                <ArrowUpRight aria-hidden className="size-4" />
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Stacking service panels */}
      <section aria-label="Our services" className="bg-offwhite px-3 py-16 md:px-5 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          {services.map((s, i) => (
            <article
              key={s.slug}
              className={`group sticky mb-6 overflow-hidden rounded-[32px] text-white shadow-[0_-30px_60px_-30px_rgba(16,29,58,0.5)] md:rounded-[44px] ${panelBg[i]}`}
              style={{ top: `calc(96px + ${i * 22}px)` }}
            >
              <div aria-hidden className="absolute inset-0 grid-lines opacity-70" />
              <div className="relative grid min-h-[70vh] items-center gap-10 p-8 md:p-14 lg:grid-cols-12 lg:p-16">
                <div className="lg:col-span-7">
                  <span className="font-display text-sm font-semibold text-white/45">{s.index} / 04</span>
                  <h2 className="display mt-5 text-[clamp(2rem,4.4vw,4rem)]">{s.title}</h2>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{s.hero.text}</p>
                  <ul className="mt-8 grid max-w-xl gap-3 sm:grid-cols-2">
                    {s.cardPoints.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-white/90">
                        <Check aria-hidden className={`size-4 ${i === 3 ? "text-white" : "text-red"}`} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    <Button href={`/services/${s.slug}`} variant={i === 3 ? "dark" : "primary"}>
                      Explore {s.shortTitle}
                    </Button>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <ServiceVisual kind={s.visual} className="mx-auto w-full max-w-[460px]" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <HomeProcess />
      <CTASection />
    </>
  );
}
