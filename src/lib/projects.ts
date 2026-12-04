/**
 * Portfolio data.
 *
 * HOW TO ADD A REAL PROJECT
 * 1. Put a full-page screenshot (tall image, e.g. 1440 × 3000+) in /public/portfolio/
 *    and an optional cover in the same folder.
 * 2. Add an entry to `realProjects` below with `sample: false`.
 * 3. Once you have real projects, set SHOW_SAMPLE_PROJECTS to false.
 *
 * Once Supabase is connected, projects are managed in Admin → Portfolio and this
 * file is no longer used for the public site (see src/lib/data/projects.ts).
 *
 * The entries in `sampleProjects` are LAYOUT PLACEHOLDERS ONLY. They are
 * clearly labelled "Sample" on the site, are excluded from the sitemap and are
 * marked `noindex`. They do not represent real clients or real work.
 */

export const projectCategories = [
  "Business Websites",
  "E-commerce",
  "Real Estate",
  "Landing Pages",
  "Marketing Projects",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  summary: string;
  description: string[];
  services: string[];
  technologies: string[];
  /** Tall full-page screenshot used for the hover-scroll browser mockup */
  screenshot: string;
  /** Domain shown in the mockup's address bar */
  displayUrl: string;
  liveUrl?: string;
  year?: string;
  featured?: boolean;
  /** True for placeholder entries that must be replaced with real work */
  sample: boolean;
  gallery?: { url: string; alt: string | null }[];
  completedOn?: string | null;
};

export const SHOW_SAMPLE_PROJECTS = true;

const realProjects: Project[] = [
  // Example of a real entry:
  // {
  //   slug: "client-name-website",
  //   title: "Client Name — Corporate Website",
  //   client: "Client Name",
  //   category: "Business Websites",
  //   summary: "One-line summary of the project.",
  //   description: ["What the client needed.", "What Kayra delivered."],
  //   services: ["Website Design", "Development"],
  //   technologies: ["Next.js", "Tailwind CSS"],
  //   screenshot: "/portfolio/client-name-full.jpg",
  //   displayUrl: "clientname.com",
  //   liveUrl: "https://clientname.com",
  //   year: "2026",
  //   featured: true,
  //   sample: false,
  // },
];

const sampleNote =
  "This is a placeholder entry that demonstrates the portfolio layout. Replace it with a real Kayra project, including the actual client, scope and outcome.";

const sampleProjects: Project[] = [
  {
    slug: "sample-business-website",
    title: "Sample Project — Business Website",
    client: "Sample",
    category: "Business Websites",
    summary: "Placeholder showing how a multi-page business website appears in the portfolio.",
    description: [sampleNote],
    services: ["Website Design", "Website Development"],
    technologies: ["Add technologies used"],
    screenshot: "/portfolio/sample-business.svg",
    displayUrl: "your-project.com",
    featured: true,
    sample: true,
  },
  {
    slug: "sample-ecommerce-store",
    title: "Sample Project — E-commerce Store",
    client: "Sample",
    category: "E-commerce",
    summary: "Placeholder showing how an online store project appears in the portfolio.",
    description: [sampleNote],
    services: ["E-commerce Development"],
    technologies: ["Add technologies used"],
    screenshot: "/portfolio/sample-ecommerce.svg",
    displayUrl: "your-store.com",
    featured: true,
    sample: true,
  },
  {
    slug: "sample-real-estate-project",
    title: "Sample Project — Real Estate Launch",
    client: "Sample",
    category: "Real Estate",
    summary: "Placeholder showing how a property project website appears in the portfolio.",
    description: [sampleNote],
    services: ["Project Website", "Real Estate Marketing"],
    technologies: ["Add technologies used"],
    screenshot: "/portfolio/sample-realestate.svg",
    displayUrl: "your-property.com",
    featured: true,
    sample: true,
  },
  {
    slug: "sample-landing-page",
    title: "Sample Project — Campaign Landing Page",
    client: "Sample",
    category: "Landing Pages",
    summary: "Placeholder showing how a lead-generation landing page appears in the portfolio.",
    description: [sampleNote],
    services: ["Landing Page Design", "Development"],
    technologies: ["Add technologies used"],
    screenshot: "/portfolio/sample-landing.svg",
    displayUrl: "your-campaign.com",
    featured: true,
    sample: true,
  },
  {
    slug: "sample-marketing-campaign",
    title: "Sample Project — Marketing Campaign",
    client: "Sample",
    category: "Marketing Projects",
    summary: "Placeholder showing how a Meta / Google Ads campaign project appears in the portfolio.",
    description: [sampleNote],
    services: ["Meta Ads", "Google Ads"],
    technologies: ["Add platforms used"],
    screenshot: "/portfolio/sample-marketing.svg",
    displayUrl: "your-brand.com",
    sample: true,
  },
  {
    slug: "sample-corporate-website",
    title: "Sample Project — Corporate Website",
    client: "Sample",
    category: "Business Websites",
    summary: "Placeholder showing a second business website entry in the grid.",
    description: [sampleNote],
    services: ["Website Redesign"],
    technologies: ["Add technologies used"],
    screenshot: "/portfolio/sample-corporate.svg",
    displayUrl: "your-company.com",
    sample: true,
  },
];

export const projects: Project[] = [
  ...realProjects,
  ...(SHOW_SAMPLE_PROJECTS ? sampleProjects : []),
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsForCategories(categories: ProjectCategory[]) {
  return projects.filter((p) => categories.includes(p.category)).slice(0, 3);
}
