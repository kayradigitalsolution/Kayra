"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye } from "lucide-react";
import { initialActionState, slugify, type ActionState } from "@/lib/admin/form";
import { projectCategories } from "@/lib/admin/constants";
import { useActionToast } from "@/components/admin/Toaster";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { ImageField } from "@/components/admin/ImageField";
import { GalleryField, type GalleryImage } from "@/components/admin/GalleryField";
import { TagInput } from "@/components/admin/TagInput";
import { btn, Card, cx, Field, inputCls, invalid } from "@/components/admin/ui";

export type ProjectFormValues = {
  id?: string;
  name: string;
  slug: string;
  client_name: string | null;
  category: string;
  summary: string | null;
  description: string | null;
  website_url: string | null;
  featured_image_url: string | null;
  featured_image_path: string | null;
  completed_on: string | null;
  technologies: string[];
  services: string[];
  is_featured: boolean;
  status: "draft" | "published";
  sort_order: number;
  gallery: GalleryImage[];
};

const techSuggestions = ["Next.js", "React", "WordPress", "Shopify", "WooCommerce", "Tailwind CSS", "Webflow", "Framer", "Figma", "Supabase", "Node.js", "PHP", "Laravel", "Elementor"];
const serviceSuggestions = ["Website Design", "Website Development", "E-commerce Development", "Landing Page", "Meta Ads", "Google Ads", "SEO", "Real Estate Marketing", "Branding"];

export function ProjectForm({ action, values }: { action: (prev: ActionState, fd: FormData) => Promise<ActionState>; values?: ProjectFormValues }) {
  const [state, formAction] = useActionState(action, initialActionState);
  useActionToast(state);
  const e = state.fieldErrors;
  const [name, setName] = useState(values?.name ?? "");
  const [slug, setSlug] = useState(values?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(values?.slug));

  return (
    <form action={formAction} noValidate className="grid gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <Card title="Project details">
          <div className="grid gap-5 p-5 md:grid-cols-2">
            <Field label="Project name" name="name" required error={e?.name} className="md:col-span-2">
              <input
                id="name"
                name="name"
                value={name}
                onChange={(ev) => {
                  setName(ev.target.value);
                  if (!slugTouched) setSlug(slugify(ev.target.value));
                }}
                maxLength={160}
                className={inputCls}
                {...invalid(e, "name")}
              />
            </Field>
            <Field label="URL slug" name="slug" required error={e?.slug} hint={`Public address: /portfolio/${slug || "your-project"}`}>
              <input
                id="slug"
                name="slug"
                value={slug}
                onChange={(ev) => {
                  setSlugTouched(true);
                  setSlug(slugify(ev.target.value));
                }}
                className={inputCls}
                {...invalid(e, "slug")}
              />
            </Field>
            <Field label="Client name" name="client_name" error={e?.client_name}>
              <input id="client_name" name="client_name" defaultValue={values?.client_name ?? ""} maxLength={160} className={inputCls} {...invalid(e, "client_name")} />
            </Field>
            <Field label="Category" name="category" required error={e?.category}>
              <select id="category" name="category" defaultValue={values?.category ?? ""} className={inputCls} {...invalid(e, "category")}>
                <option value="" disabled>
                  Select a category
                </option>
                {projectCategories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Website URL" name="website_url" error={e?.website_url}>
              <input id="website_url" name="website_url" type="url" defaultValue={values?.website_url ?? ""} placeholder="https://" className={inputCls} {...invalid(e, "website_url")} />
            </Field>
            <Field label="Short summary" name="summary" error={e?.summary} hint="One sentence shown on portfolio cards (max 300 characters)." className="md:col-span-2">
              <input id="summary" name="summary" defaultValue={values?.summary ?? ""} maxLength={300} className={inputCls} {...invalid(e, "summary")} />
            </Field>
            <Field label="Project description" name="description" error={e?.description} hint="What the client needed and what Kayra delivered. Leave a blank line between paragraphs." className="md:col-span-2">
              <textarea id="description" name="description" rows={8} defaultValue={values?.description ?? ""} className={inputCls} {...invalid(e, "description")} />
            </Field>
            <Field label="Completion date" name="completed_on" error={e?.completed_on}>
              <input id="completed_on" name="completed_on" type="date" defaultValue={values?.completed_on ?? ""} className={inputCls} {...invalid(e, "completed_on")} />
            </Field>
            <Field label="Display order" name="sort_order" error={e?.sort_order} hint="Lower numbers appear first.">
              <input id="sort_order" name="sort_order" type="number" defaultValue={values?.sort_order ?? 0} className={inputCls} />
            </Field>
            <Field label="Technologies used" name="technologies" className="md:col-span-2">
              <TagInput name="technologies" defaultValue={values?.technologies} placeholder="e.g. Next.js, Shopify" suggestions={techSuggestions} />
            </Field>
            <Field label="Services provided" name="services" className="md:col-span-2">
              <TagInput name="services" defaultValue={values?.services} placeholder="e.g. Website Design, Meta Ads" suggestions={serviceSuggestions} />
            </Field>
          </div>
        </Card>
        <Card title="Gallery images">
          <div className="p-5">
            <GalleryField name="gallery" defaultImages={values?.gallery} />
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="Publishing">
          <div className="space-y-5 p-5">
            <Field label="Status" name="status">
              <select id="status" name="status" defaultValue={values?.status ?? "draft"} className={inputCls}>
                <option value="draft">Draft — hidden from website</option>
                <option value="published">Published — visible on website</option>
              </select>
            </Field>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-navy/10 p-3">
              <input type="checkbox" name="is_featured" defaultChecked={values?.is_featured} className="mt-0.5 size-4 accent-red" />
              <span>
                <span className="block text-sm font-semibold text-navy">Featured project</span>
                <span className="block text-xs text-muted">Shown in “Work That Speaks for Itself” on the homepage.</span>
              </span>
            </label>
            {state.ok === false && state.error && <p role="alert" className="rounded-xl bg-red/5 p-3 text-sm text-red">{state.error}</p>}
            <div className="flex flex-wrap gap-2">
              <SubmitButton>{values?.id ? "Save changes" : "Create project"}</SubmitButton>
              {values?.id && (
                <a href={`/api/preview?type=project&slug=${values.slug}`} target="_blank" rel="noopener noreferrer" className={cx(btn.base, btn.ghost)}>
                  <Eye className="size-4" /> Preview
                </a>
              )}
            </div>
            <Link href="/admin/portfolio" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-navy">
              <ArrowLeft className="size-4" /> Back to projects
            </Link>
          </div>
        </Card>
        <Card title="Featured image">
          <div className="p-5">
            <ImageField name="featured_image" folder="portfolio" defaultUrl={values?.featured_image_url} defaultPath={values?.featured_image_path} error={e?.featured_image} tall />
            <p className="mt-2 text-xs text-muted">Use a full-page website screenshot (tall image). It scrolls inside the browser mockup on hover.</p>
          </div>
        </Card>
      </div>
    </form>
  );
}
