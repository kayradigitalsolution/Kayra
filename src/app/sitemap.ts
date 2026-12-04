import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { posts } from "@/lib/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = ["", "/about", "/services", "/portfolio", "/blog", "/contact"].map((p) => ({ url: `${site.url}${p}`, lastModified: now }));
  return [
    ...base,
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: now })),
    ...projects.filter((p) => !p.sample).map((p) => ({ url: `${site.url}/portfolio/${p.slug}`, lastModified: now })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date) })),
  ];
}
