"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Eye } from "lucide-react";
import { initialActionState, slugify, type ActionState } from "@/lib/admin/form";
import { blogCategories } from "@/lib/admin/constants";
import { useActionToast } from "@/components/admin/Toaster";
import { SubmitButton } from "@/components/admin/SubmitButton";
import { ImageField } from "@/components/admin/ImageField";
import { MarkdownEditor } from "@/components/admin/MarkdownEditor";
import { btn, Card, cx, Field, inputCls, invalid } from "@/components/admin/ui";

export type PostFormValues = {
  id?: string;
  title: string;
  slug: string;
  category: string;
  cover_url: string | null;
  cover_path: string | null;
  excerpt: string | null;
  content: string;
  seo_title: string | null;
  meta_description: string | null;
  author: string;
  is_featured: boolean;
  status: "draft" | "published";
  published_at: string | null;
};

/** ISO timestamp → value for <input type="datetime-local"> in IST. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(new Date(iso).getTime() + 330 * 60_000);
  return d.toISOString().slice(0, 16);
}

function Counter({ value, max }: { value: string; max: number }) {
  return <span className={cx("text-xs tabular-nums", value.length > max ? "text-red" : "text-muted")}>{value.length}/{max}</span>;
}

export function PostForm({ action, values }: { action: (prev: ActionState, fd: FormData) => Promise<ActionState>; values?: PostFormValues }) {
  const [state, formAction] = useActionState(action, initialActionState);
  useActionToast(state);
  const e = state.fieldErrors;
  const [title, setTitle] = useState(values?.title ?? "");
  const [slug, setSlug] = useState(values?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(values?.slug));
  const [excerpt, setExcerpt] = useState(values?.excerpt ?? "");
  const [seoTitle, setSeoTitle] = useState(values?.seo_title ?? "");
  const [meta, setMeta] = useState(values?.meta_description ?? "");
  const [status, setStatus] = useState(values?.status ?? "draft");

  return (
    <form action={formAction} noValidate className="grid gap-6 xl:grid-cols-3">
      <div className="space-y-6 xl:col-span-2">
        <Card title="Article">
          <div className="grid gap-5 p-5 md:grid-cols-2">
            <Field label="Title" name="title" required error={e?.title} className="md:col-span-2">
              <input
                id="title"
                name="title"
                value={title}
                onChange={(ev) => {
                  setTitle(ev.target.value);
                  if (!slugTouched) setSlug(slugify(ev.target.value));
                }}
                maxLength={200}
                className={inputCls}
                {...invalid(e, "title")}
              />
            </Field>
            <Field label="URL slug" name="slug" required error={e?.slug} hint={`Public address: /blog/${slug || "your-article"}`}>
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
            <Field label="Category" name="category" required error={e?.category}>
              <select id="category" name="category" defaultValue={values?.category ?? ""} className={inputCls} {...invalid(e, "category")}>
                <option value="" disabled>
                  Select a category
                </option>
                {blogCategories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Short description" name="excerpt" error={e?.excerpt} hint="Shown on blog cards and as the default meta description." className="md:col-span-2">
              <textarea id="excerpt" name="excerpt" rows={2} value={excerpt} onChange={(ev) => setExcerpt(ev.target.value)} maxLength={400} className={inputCls} {...invalid(e, "excerpt")} />
              <Counter value={excerpt} max={400} />
            </Field>
            <div className="md:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-navy">Content</span>
              <MarkdownEditor name="content" defaultValue={values?.content} error={e?.content} />
            </div>
          </div>
        </Card>
        <Card title="Search engine (SEO)">
          <div className="grid gap-5 p-5">
            <Field label="SEO title" name="seo_title" error={e?.seo_title} hint="Leave empty to use the article title. Aim for under 60 characters.">
              <input id="seo_title" name="seo_title" value={seoTitle} onChange={(ev) => setSeoTitle(ev.target.value)} maxLength={70} className={inputCls} {...invalid(e, "seo_title")} />
              <Counter value={seoTitle} max={70} />
            </Field>
            <Field label="Meta description" name="meta_description" error={e?.meta_description} hint="Leave empty to use the short description. Aim for 120–160 characters.">
              <textarea id="meta_description" name="meta_description" rows={2} value={meta} onChange={(ev) => setMeta(ev.target.value)} maxLength={170} className={inputCls} {...invalid(e, "meta_description")} />
              <Counter value={meta} max={170} />
            </Field>
            <div className="rounded-xl border border-navy/10 bg-offwhite/60 p-4" aria-label="Search result preview">
              <p className="truncate text-[15px] text-[#1a0dab]">{seoTitle || title || "Article title"} | Kayra Digital Solution</p>
              <p className="truncate text-xs text-emerald-700">/blog/{slug || "your-article"}</p>
              <p className="mt-1 line-clamp-2 text-xs text-muted">{meta || excerpt || "Your meta description will appear here."}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card title="Publishing">
          <div className="space-y-5 p-5">
            <Field label="Status" name="status">
              <select id="status" name="status" value={status} onChange={(ev) => setStatus(ev.target.value as "draft" | "published")} className={inputCls}>
                <option value="draft">Draft — hidden from blog</option>
                <option value="published">Published — visible on blog</option>
              </select>
            </Field>
            <Field label="Publication date" name="published_at" error={e?.published_at} hint={status === "published" ? "India time. Leave empty to publish now; a future date schedules the post." : "Optional. Used when you publish."}>
              <input id="published_at" name="published_at" type="datetime-local" defaultValue={toLocalInput(values?.published_at ?? null)} className={inputCls} {...invalid(e, "published_at")} />
            </Field>
            <Field label="Author" name="author" required error={e?.author}>
              <input id="author" name="author" defaultValue={values?.author ?? "Kayra Team"} maxLength={80} className={inputCls} {...invalid(e, "author")} />
            </Field>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-navy/10 p-3">
              <input type="checkbox" name="is_featured" defaultChecked={values?.is_featured} className="mt-0.5 size-4 accent-red" />
              <span>
                <span className="block text-sm font-semibold text-navy">Featured article</span>
                <span className="block text-xs text-muted">Highlighted at the top of the blog page.</span>
              </span>
            </label>
            {state.ok === false && state.error && <p role="alert" className="rounded-xl bg-red/5 p-3 text-sm text-red">{state.error}</p>}
            <div className="flex flex-wrap gap-2">
              <SubmitButton>{values?.id ? "Save changes" : status === "published" ? "Publish post" : "Save draft"}</SubmitButton>
              {values?.id && (
                <a href={`/api/preview?type=post&slug=${values.slug}`} target="_blank" rel="noopener noreferrer" className={cx(btn.base, btn.ghost)}>
                  <Eye className="size-4" /> Preview
                </a>
              )}
            </div>
            <Link href="/admin/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-navy">
              <ArrowLeft className="size-4" /> Back to posts
            </Link>
          </div>
        </Card>
        <Card title="Featured image">
          <div className="p-5">
            <ImageField name="cover" folder="blog" defaultUrl={values?.cover_url} defaultPath={values?.cover_path} error={e?.cover} />
            <p className="mt-2 text-xs text-muted">Recommended 1600 × 900 (16:9).</p>
          </div>
        </Card>
      </div>
    </form>
  );
}
