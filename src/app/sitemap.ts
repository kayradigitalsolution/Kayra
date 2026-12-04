import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { getPublishedProjects } from "@/lib/data/projects";
import { getPublishedArticles } from "@/lib/data/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const [projects, articles] = await Promise.all([getPublishedProjects(), getPublishedArticles()]);
  const base = ["", "/about", "/services", "/portfolio", "/blog", "/contact"].map((p) => ({ url: `${site.url}${p}`, lastModified: now }));
  return [
    ...base,
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now })),
    ...projects.filter((p) => !p.sample).map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, lastModified: now })),
    ...articles.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
