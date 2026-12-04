"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { blogCategories, formatDate, readingTime, type BlogCategory, type Article } from "@/lib/posts";
import { BlogCard } from "./BlogCard";

export function BlogIndex({ posts }: { posts: Article[] }) {
  const [category, setCategory] = useState<BlogCategory | "All">("All");
  const [query, setQuery] = useState("");
  const q = useDeferredValue(query.trim().toLowerCase());

  const featured = posts.find((p) => p.featured) ?? posts[0];
  const filtering = category !== "All" || q.length > 0;

  const results = useMemo(() => {
    return posts.filter((p) => {
      if (category !== "All" && p.category !== category) return false;
      if (!q) return true;
      return [p.title, p.excerpt, p.category].some((t) => t.toLowerCase().includes(q));
    });
  }, [posts, category, q]);

  const grid = filtering ? results : results.filter((p) => p.slug !== featured?.slug);

  return (
    <div>
      {/* Featured */}
      {featured && !filtering && (
        <article className="group relative grid overflow-hidden rounded-[32px] bg-navy text-white lg:grid-cols-2">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[460px]">
            {featured.cover && (
              <Image src={featured.cover} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-expo)] group-hover:scale-105" unoptimized={featured.cover.endsWith(".svg")} />
            )}
          </div>
          <div className="flex flex-col justify-center p-8 md:p-14">
            <div className="flex flex-wrap items-center gap-3 text-sm text-white/60">
              <span className="rounded-full bg-red px-3 py-1 text-xs font-bold text-white">Featured</span>
              <span>{featured.category}</span>
              <span aria-hidden>·</span>
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <span aria-hidden>·</span>
              <span>{readingTime(featured)} min read</span>
            </div>
            <h2 className="mt-6 font-display text-[clamp(1.7rem,3vw,2.7rem)] font-semibold leading-tight tracking-tight">
              <Link href={`/blog/${featured.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-white/65">{featured.excerpt}</p>
            <span aria-hidden className="mt-8 inline-flex items-center gap-2 font-semibold text-white">
              Read article
              <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45 group-hover:text-red" />
            </span>
          </div>
        </article>
      )}

      {/* Controls */}
      <div className="mt-16 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
          {(["All", ...blogCategories] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className="rounded-full border border-navy/15 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
            >
              {c}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles…"
            className="w-full rounded-full border border-navy/15 bg-white py-3 pl-11 pr-10 text-navy outline-none transition placeholder:text-muted focus:border-navy"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-navy/5">
              <X aria-hidden className="size-4" />
            </button>
          )}
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {results.length} {results.length === 1 ? "article" : "articles"} found
      </p>

      {grid.length === 0 ? (
        <div className="mt-14 rounded-[28px] border border-dashed border-navy/20 bg-white p-14 text-center">
          <p className="font-display text-xl font-semibold text-navy">No articles found.</p>
          <p className="mt-2 text-muted">Try a different search term or category.</p>
        </div>
      ) : (
        <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {grid.map((p, i) => (
            <li key={p.slug} className="animate-[page-in_0.8s_var(--ease-expo)_both]" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
              <BlogCard post={p} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
