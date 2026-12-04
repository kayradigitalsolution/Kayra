import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { getService, services } from "@/lib/services";
import { getProjectsForCategories } from "@/lib/data/projects";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceVisual } from "@/components/sections/ServiceVisual";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { FAQ } from "@/components/sections/FAQ";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.hero.text,
    alternates: { canonical: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = await getProjectsForCategories(s.relatedCategories);
  const others = services.filter((x) => x.slug !== s.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        eyebrow={`${s.index} — ${s.hero.kicker}`}
        title={s.hero.headline}
        text={s.hero.text}
        aside={
          <div className="relative mx-auto max-w-[440px]">
            <div aria-hidden className="absolute inset-[10%] rounded-full bg-red/25 blur-3xl" />
            <div className="group relative rounded-[36px] border border-white/10 bg-white/[0.04] p-8 backdrop-blur">
              <ServiceVisual kind={s.visual} className="w-full" />
            </div>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">Discuss Your Project</Button>
          <Button href="#features" variant="outline-light" icon={false}>
            What&apos;s included
          </Button>
        </div>
      </PageHero>

      {/* Intro */}
      <section aria-label="Introduction" className="bg-offwhite py-28 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Overview" title={s.intro.heading} size="sm" />
          </div>
          <Reveal className="space-y-6 lg:col-span-6 lg:col-start-7 lg:pt-16" stagger={0.12}>
            {s.intro.body.map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-muted first:font-display first:text-xl first:font-medium first:leading-relaxed first:text-navy">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section id="features" aria-label="Key features" className="scroll-mt-24 bg-white py-28 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <SectionHeading eyebrow="Key features" title="What's Included." />
          <Reveal stagger={0.08} className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f, i) => (
              <div key={f.title} className="group relative bg-white p-8 transition-colors duration-500 hover:bg-navy md:p-10">
                <span className="font-display text-sm font-semibold text-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-navy transition-colors duration-500 group-hover:text-white">{f.title}</h3>
                <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/65">{f.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section aria-label="Business benefits" className="relative overflow-hidden bg-navy py-28 text-white md:py-36">
        <div aria-hidden className="absolute inset-0 grid-lines" />
        <div aria-hidden className="blob -left-40 top-10 size-[500px] bg-red/20" />
        <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Business benefits" title="What It Means for Your Business." tone="dark" size="sm" />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {s.benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={i * 0.06} className="rounded-[24px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-red/50">
                <CheckCircle2 aria-hidden className="size-7 text-red" />
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight">{b.title}</h3>
                <p className="mt-2 leading-relaxed text-white/60">{b.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section aria-label="Our working process" className="bg-offwhite py-28 md:py-36">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <SectionHeading eyebrow="Our working process" title="How We Work Together." />
          <div className="mt-20">
            <ProcessTimeline steps={s.process} tone="light" />
          </div>
        </div>
      </section>

      {/* Related work */}
      {related.length > 0 && (
        <section aria-label="Relevant projects" className="bg-white py-28 md:py-36">
          <div className="mx-auto max-w-[1400px] px-5 md:px-8">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <SectionHeading eyebrow="Relevant work" title="Related Projects." />
              <Reveal>
                <Button href="/portfolio" variant="outline-dark">
                  Full portfolio
                </Button>
              </Reveal>
            </div>
            <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <Reveal key={p.slug}>
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section aria-label="Frequently asked questions" className="bg-offwhite py-28 md:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="FAQ" title="Questions, Answered." size="sm" />
          </div>
          <Reveal className="lg:col-span-8">
            <FAQ items={s.faqs} />
          </Reveal>
        </div>
      </section>

      <CTASection title={`Let's Talk About ${s.shortTitle}.`} text="Tell us about your business and goals. We'll recommend the right approach — no pressure, no jargon." cta="Discuss Your Project" />

      {/* Other services */}
      <nav aria-label="Other services" className="bg-offwhite pb-24 pt-8">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <p className="eyebrow text-muted">Explore other services</p>
          <ul className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex items-center justify-between gap-6 py-7">
                  <span className="flex items-baseline gap-6">
                    <span className="font-display text-sm font-semibold text-navy/35">{o.index}</span>
                    <span className="font-display text-[clamp(1.4rem,3vw,2.4rem)] font-semibold tracking-tight text-navy transition-all duration-500 group-hover:translate-x-3 group-hover:text-red">
                      {o.title}
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden className="size-7 shrink-0 text-navy transition-transform duration-500 group-hover:rotate-45 group-hover:text-red" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
