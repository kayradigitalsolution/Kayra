import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { BrowserMockup } from "./BrowserMockup";

export function ProjectCard({ project, priority, large }: { project: Project; priority?: boolean; large?: boolean }) {
  return (
    <article className="mock-card group relative">
      <div className="relative transition-transform duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-2">
        <BrowserMockup src={project.screenshot} alt={`Full-page preview of ${project.title}`} url={project.displayUrl} priority={priority} />
        {project.sample && (
          <span className="absolute left-4 top-16 rounded-full bg-navy px-3 py-1 text-[0.7rem] font-bold uppercase tracking-widest text-white shadow-lg">
            Sample placeholder
          </span>
        )}
      </div>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <p className="eyebrow text-red">{project.category}</p>
          <h3 className={`mt-2 font-display font-semibold leading-tight tracking-tight text-navy ${large ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"}`}>
            <Link href={`/portfolio/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 max-w-lg text-muted">{project.summary}</p>
        </div>
        <span
          aria-hidden
          className="mt-1 hidden shrink-0 items-center gap-2 rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold text-navy transition-all duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-white sm:inline-flex"
        >
          View Project <ArrowUpRight className="size-4" />
        </span>
      </div>
    </article>
  );
}
