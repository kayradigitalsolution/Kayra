import { z } from "zod";
import { blogCategories, budgetOptions, clientStatuses, leadStatuses, projectCategories, serviceOptions } from "./constants";
import { checkbox, jsonArray, optionalDate, optionalEmail, optionalPhone, optionalText, optionalUrl, slugSchema } from "./form";

const statusEnum = z.enum(["draft", "published"], { message: "Choose a status." });

export const projectSchema = z
  .object({
    name: z.string().trim().min(2, "Project name is required.").max(160),
    slug: slugSchema,
    client_name: optionalText(160),
    category: z.enum(projectCategories, { message: "Choose a category." }),
    summary: optionalText(300),
    description: optionalText(20000),
    website_url: optionalUrl,
    featured_image_url: optionalText(1000),
    featured_image_path: optionalText(500),
    completed_on: optionalDate,
    technologies: jsonArray(z.string().trim().min(1).max(40)).pipe(z.array(z.string()).max(20)),
    services: jsonArray(z.string().trim().min(1).max(60)).pipe(z.array(z.string()).max(12)),
    is_featured: checkbox,
    status: statusEnum,
    sort_order: z.coerce.number().int().min(-9999).max(9999).default(0),
    gallery: jsonArray(z.object({ url: z.string().url().max(1000), path: z.string().max(500).nullable(), alt: z.string().max(300) })).pipe(z.array(z.any()).max(40)),
  })
  .superRefine((v, ctx) => {
    if (v.status === "published") {
      if (!v.featured_image_url) ctx.addIssue({ code: "custom", path: ["featured_image"], message: "Add a featured image before publishing." });
      if (!v.description) ctx.addIssue({ code: "custom", path: ["description"], message: "Add a description before publishing." });
    }
  });

export const postSchema = z
  .object({
    title: z.string().trim().min(3, "Title is required.").max(200),
    slug: slugSchema,
    category: z.enum(blogCategories, { message: "Choose a category." }),
    cover_url: optionalText(1000),
    cover_path: optionalText(500),
    excerpt: optionalText(400),
    content: z.string().max(100000, "Content is too long."),
    seo_title: optionalText(70),
    meta_description: optionalText(170),
    author: z.string().trim().min(2, "Author is required.").max(80),
    is_featured: checkbox,
    status: statusEnum,
    published_at: z
      .string()
      .trim()
      .transform((v) => (v === "" ? null : v))
      .nullable()
      .optional()
      .transform((v) => v ?? null)
      .refine((v) => v === null || !Number.isNaN(Date.parse(v)), "Enter a valid date and time."),
  })
  .superRefine((v, ctx) => {
    if (v.status === "published") {
      if (v.content.trim().length < 50) ctx.addIssue({ code: "custom", path: ["content"], message: "Write at least a short article (50+ characters) before publishing." });
      if (!v.excerpt) ctx.addIssue({ code: "custom", path: ["excerpt"], message: "Add a short description before publishing." });
    }
  });

export const leadSchema = z
  .object({
    full_name: z.string().trim().min(2, "Name is required.").max(120),
    business_name: optionalText(160),
    phone: optionalPhone,
    email: optionalEmail,
    service: optionalText(80),
    budget: optionalText(60),
    source: z.string().trim().min(1).max(80),
    message: optionalText(5000),
    status: z.enum(leadStatuses.map((s) => s.value) as [string, ...string[]]),
    follow_up_date: optionalDate,
    notes: optionalText(10000),
  })
  .superRefine((v, ctx) => {
    if (!v.phone && !v.email) ctx.addIssue({ code: "custom", path: ["phone"], message: "Add a phone number or an email address." });
  });

export const clientSchema = z.object({
  name: z.string().trim().min(2, "Client name is required.").max(120),
  company: optionalText(160),
  phone: optionalPhone,
  email: optionalEmail,
  service: optionalText(80),
  project_status: z.enum(clientStatuses.map((s) => s.value) as [string, ...string[]]),
  start_date: optionalDate,
  notes: optionalText(10000),
});

const httpsUrl = z
  .string()
  .trim()
  .transform((v) => (v === "" ? null : v))
  .nullable()
  .optional()
  .transform((v) => v ?? null)
  .refine((v) => v === null || /^https:\/\/[^\s]+\.[^\s]+$/i.test(v), "Use a full https:// link.");

export const settingsSchema = z.object({
  company_description: optionalText(600),
  contact_email: optionalEmail,
  phone: optionalPhone,
  whatsapp: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s+()-]/g, ""))
    .transform((v) => (v === "" ? null : v))
    .refine((v) => v === null || /^[0-9]{8,15}$/.test(v), "Use the full number with country code, digits only (e.g. 919876543210)."),
  address: optionalText(400),
  business_hours: optionalText(120),
  instagram_url: httpsUrl,
  facebook_url: httpsUrl,
  linkedin_url: httpsUrl,
  youtube_url: httpsUrl,
  footer_text: optionalText(300),
  cta_title: optionalText(120),
  cta_text: optionalText(300),
  cta_button_label: optionalText(40),
  announcement_enabled: checkbox,
  announcement_text: optionalText(200),
  announcement_link: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : v))
    .refine((v) => v === null || /^(\/[^\s]*|https:\/\/[^\s]+)$/.test(v), "Use a page path like /contact or a full https:// link."),
}).superRefine((v, ctx) => {
  if (v.announcement_enabled && !v.announcement_text) ctx.addIssue({ code: "custom", path: ["announcement_text"], message: "Add the announcement text, or turn the announcement off." });
});

export { budgetOptions, serviceOptions };
