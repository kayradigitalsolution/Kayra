"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/lib/projects";
import { projectCategories } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { ScrollTrigger } from "@/lib/gsap";

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory | "All">("All");
  const filters = ["All", ...projectCategories] as const;

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length };
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, [projects]);

  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => {
              setActive(f);
              requestAnimationFrame(() => ScrollTrigger.refresh());
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-semibold text-navy transition hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
          >
            {f}
            <span className="rounded-full bg-navy/5 px-2 py-0.5 text-xs text-muted transition group-aria-pressed:bg-white/15 group-aria-pressed:text-white/80">
              {counts[f] ?? 0}
            </span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
        {active !== "All" ? ` in ${active}` : ""}
      </p>

      {shown.length === 0 ? (
        <div className="mt-14 rounded-[28px] border border-dashed border-navy/20 bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold text-navy">No projects in this category yet.</p>
          <p className="mt-2 text-muted">New work is added regularly — check back soon.</p>
        </div>
      ) : (
        <ul className="mt-14 grid gap-x-8 gap-y-20 md:grid-cols-2">
          {shown.map((p, i) => (
            <li key={p.slug} className="animate-[page-in_0.8s_var(--ease-expo)_both]" style={{ animationDelay: `${(i % 4) * 70}ms` }}>
              <ProjectCard project={p} priority={i < 2} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
