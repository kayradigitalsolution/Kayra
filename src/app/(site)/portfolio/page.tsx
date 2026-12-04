import type { Metadata } from "next";
import { getPublishedProjects } from "@/lib/data/projects";
import { PageHero } from "@/components/sections/PageHero";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Websites, landing pages, e-commerce stores and marketing projects by Kayra Digital Solution.",
  alternates: { canonical: "/portfolio" },
};

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work That Speaks for Itself."
        text="A selection of websites and digital projects. Hover over any project to scroll through the full page."
      />
      <section aria-label="Projects" className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          {projects.some((p) => p.sample) && (
            <p className="mb-10 rounded-2xl border border-red/25 bg-red/5 px-5 py-4 text-sm text-navy">
              <strong>Note:</strong> Entries marked “Sample placeholder” demonstrate the layout only and will be replaced with real Kayra projects.
            </p>
          )}
          <PortfolioGrid projects={projects} />
        </div>
      </section>
      <CTASection title="Your Project Could Be Next." cta="Start Your Project" />
    </>
  );
}
