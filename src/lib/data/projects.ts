import "server-only";
import { cache } from "react";
import { projects as staticProjects, type Project, type ProjectCategory } from "@/lib/projects";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient, TAGS } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";

export type ProjectRow = {
  id: string;
  name: string;
  slug: string;
  client_name: string | null;
  category: ProjectCategory;
  summary: string | null;
  description: string | null;
  website_url: string | null;
  featured_image_url: string | null;
  completed_on: string | null;
  technologies: string[];
  services: string[];
  is_featured: boolean;
  status: "draft" | "published";
  sort_order: number;
  created_at: string;
  project_images?: { url: string; alt: string | null; sort_order: number }[];
};

const COLUMNS =
  "id,name,slug,client_name,category,summary,description,website_url,featured_image_url,completed_on,technologies,services,is_featured,status,sort_order,created_at,project_images(url,alt,sort_order)";

function displayUrl(url: string | null) {
  if (!url) return "kayra.digital";
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function rowToProject(r: ProjectRow): Project {
  const description = (r.description ?? "").split(/\n{2,}/).map((p) => p.trim()).filter(Boolean);
  return {
    slug: r.slug,
    title: r.name,
    client: r.client_name || "—",
    category: r.category,
    summary: r.summary || description[0] || "",
    description,
    services: r.services ?? [],
    technologies: r.technologies ?? [],
    screenshot: r.featured_image_url || "/portfolio/no-image.svg",
    displayUrl: displayUrl(r.website_url),
    liveUrl: r.website_url ?? undefined,
    year: r.completed_on ? r.completed_on.slice(0, 4) : undefined,
    completedOn: r.completed_on,
    featured: r.is_featured,
    sample: false,
    gallery: [...(r.project_images ?? [])].sort((a, b) => a.sort_order - b.sort_order).map(({ url, alt }) => ({ url, alt })),
  };
}

/** Published projects (featured first, then manual order, then newest). */
export const getPublishedProjects = cache(async (): Promise<Project[]> => {
  if (!isSupabaseConfigured) return staticProjects;
  const { data, error } = await createPublicClient([TAGS.projects])
    .from("projects")
    .select(COLUMNS)
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("completed_on", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .returns<ProjectRow[]>();
  if (error) throw new Error(`Failed to load projects: ${error.message}`);
  return data.map(rowToProject);
});

export async function getFeaturedProjects(limit = 4) {
  const all = await getPublishedProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getProjectsForCategories(categories: ProjectCategory[], limit = 3) {
  return (await getPublishedProjects()).filter((p) => categories.includes(p.category)).slice(0, limit);
}

/** In preview mode the admin's session is used so drafts can be viewed. */
export async function getProject(slug: string, preview = false): Promise<Project | null> {
  if (!isSupabaseConfigured) return staticProjects.find((p) => p.slug === slug) ?? null;
  const client = preview ? await createClient() : createPublicClient([TAGS.projects]);
  const { data, error } = await client.from("projects").select(COLUMNS).eq("slug", slug).maybeSingle<ProjectRow>();
  if (error) throw new Error(`Failed to load project: ${error.message}`);
  return data ? rowToProject(data) : null;
}
