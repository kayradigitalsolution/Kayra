import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { draftMode } from "next/headers";
import { getProject, getPublishedProjects } from "@/lib/data/projects";
import { PageHero } from "@/components/sections/PageHero";
import { BrowserMockup } from "@/components/sections/BrowserMockup";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";

export async function generateStaticParams() {
  return (await getPublishedProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug, (await draftMode()).isEnabled);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/portfolio/${p.slug}` },
    robots: p.sample ? { index: false, follow: true } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProject(slug, (await draftMode()).isEnabled);
  if (!p) notFound();
  const projects = await getPublishedProjects();
  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects.length ? projects[(idx + 1) % projects.length] : undefined;
  const more = projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 2);

  return (
    <>
      <PageHero eyebrow={p.category} title={p.title} text={p.summary} compact>
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white">
          <ArrowLeft aria-hidden className="size-4" /> Back to portfolio
        </Link>
      </PageHero>

      <section aria-label="Project overview" className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-8 lg:grid-cols-12">
          <Reveal className="mock-card group lg:col-span-8">
            <BrowserMockup src={p.screenshot} alt={`Full-page preview of ${p.title}`} url={p.displayUrl} priority />
            <p className="mt-4 text-sm text-muted">Hover or focus the preview to scroll the full page.</p>
          </Reveal>

          <aside className="lg:col-span-4">
            <div className="space-y-8 lg:sticky lg:top-32">
              {p.sample && (
                <p className="rounded-2xl border border-red/25 bg-red/5 px-5 py-4 text-sm text-navy">
                  <strong>Sample placeholder.</strong> This page demonstrates the project layout and will be replaced with a real Kayra project.
                </p>
              )}
              <dl className="divide-y divide-navy/10 rounded-[24px] border border-navy/10 bg-white">
                {[
                  ["Client", p.client],
                  ["Category", p.category],
                  ...(p.year ? [["Year", p.year]] : []),
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-6 py-4">
                    <dt className="text-sm text-muted">{k}</dt>
                    <dd className="text-right font-semibold text-navy">{v}</dd>
                  </div>
                ))}
                <div className="px-6 py-4">
                  <dt className="text-sm text-muted">Services</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {p.services.map((s) => (
                      <span key={s} className="rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
                <div className="px-6 py-4">
                  <dt className="text-sm text-muted">Technologies</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {p.technologies.map((t) => (
                      <span key={t} className="rounded-full border border-navy/15 px-3 py-1 text-xs font-semibold text-navy">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              {p.liveUrl && (
                <Button href={p.liveUrl} external>
                  Visit live website
                </Button>
              )}
            </div>
          </aside>
        </div>
      </section>

      {p.gallery && p.gallery.length > 0 && (
        <section aria-label="Project gallery" className="bg-offwhite pb-20 md:pb-28">
          <div className="mx-auto max-w-[1400px] px-5 md:px-8">
            <h2 className="eyebrow mb-8 text-muted">Gallery</h2>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {p.gallery.map((g, i) => (
                <Reveal as="li" key={g.url} delay={(i % 3) * 0.06} className="overflow-hidden rounded-[24px] border border-navy/10 bg-white">
                  <Image src={g.url} alt={g.alt || `${p.title} — image ${i + 1}`} width={1200} height={800} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-label="About the project" className="bg-white py-24 md:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="The project" title="About This Project." />
          </div>
          <Reveal className="space-y-6 lg:col-span-6 lg:col-start-7" stagger={0.1}>
            {p.description.map((d, i) => (
              <p key={i} className="text-lg leading-relaxed text-muted">
                {d}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {more.length > 0 && (
        <section aria-label="More projects" className="bg-offwhite py-24 md:py-32">
          <div className="mx-auto max-w-[1400px] px-5 md:px-8">
            <SectionHeading eyebrow="More work" title={`More ${p.category}.`} />
            <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
              {more.map((m) => (
                <Reveal key={m.slug}>
                  <ProjectCard project={m} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {next && next.slug !== p.slug && (
        <Link href={`/portfolio/${next.slug}`} className="group relative block overflow-hidden bg-navy py-20 text-white md:py-28">
          <div aria-hidden className="absolute inset-0 grid-lines" />
          <div className="relative mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-5 md:px-8">
            <div>
              <p className="eyebrow text-white/50">Next project</p>
              <p className="display mt-4 text-[clamp(1.8rem,4.5vw,4rem)] transition-colors duration-500 group-hover:text-red">{next.title}</p>
            </div>
            <span className="grid size-16 shrink-0 place-items-center rounded-full border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red md:size-24">
              <ArrowUpRight aria-hidden className="size-7" />
            </span>
          </div>
          <div aria-hidden className="pointer-events-none absolute -right-20 top-1/2 hidden w-[420px] -translate-y-1/2 rotate-[-8deg] opacity-0 transition-all duration-700 group-hover:right-40 group-hover:opacity-30 lg:block">
            <Image src={next.screenshot} alt="" width={1440} height={3800} className="h-64 w-full rounded-xl object-cover object-top" unoptimized={next.screenshot.endsWith(".svg")} />
          </div>
        </Link>
      )}

      <CTASection />
    </>
  );
}
