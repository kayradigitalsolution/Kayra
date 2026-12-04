import { featuredProjects, projects } from "@/lib/projects";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function FeaturedWork() {
  const list = featuredProjects.length ? featuredProjects : projects.slice(0, 4);
  return (
    <section aria-label="Featured portfolio" className="relative bg-offwhite py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <SectionHeading eyebrow="Featured work" title="Work That Speaks for Itself." text="Hover over a project to scroll through the full website." />
          <Reveal className="shrink-0">
            <Button href="/portfolio" variant="dark">
              View all projects
            </Button>
          </Reveal>
        </div>

        {list.length === 0 ? (
          <Reveal className="mt-16 rounded-[28px] border border-dashed border-navy/20 p-12 text-center text-muted">
            Our latest case studies are being prepared. Check back soon.
          </Reveal>
        ) : (
          <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-2">
            {list.map((p, i) => (
              <Reveal key={p.slug} className={i % 2 === 1 ? "md:mt-32" : ""}>
                <ProjectCard project={p} large />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
