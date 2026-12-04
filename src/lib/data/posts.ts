import "server-only";
import { cache } from "react";
import { staticArticles, type Article } from "@/lib/posts";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createPublicClient, TAGS } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";

export type PostRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
  cover_url: string | null;
  excerpt: string | null;
  content: string;
  seo_title: string | null;
  meta_description: string | null;
  author: string;
  is_featured: boolean;
  status: "draft" | "published";
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

const COLUMNS = "id,title,slug,category,cover_url,excerpt,content,seo_title,meta_description,author,is_featured,status,published_at,created_at,updated_at";

export function rowToArticle(r: PostRow): Article {
  return {
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt ?? "",
    category: r.category,
    date: r.published_at ?? r.created_at,
    author: r.author,
    cover: r.cover_url,
    featured: r.is_featured,
    body: r.content,
    seoTitle: r.seo_title,
    metaDescription: r.meta_description,
  };
}

/** Published articles, newest first. RLS hides drafts and future-dated posts. */
export const getPublishedArticles = cache(async (): Promise<Article[]> => {
  if (!isSupabaseConfigured) return staticArticles;
  const { data, error } = await createPublicClient([TAGS.posts])
    .from("blog_posts")
    .select(COLUMNS)
    .eq("status", "published")
    .order("published_at", { ascending: false })
    .returns<PostRow[]>();
  if (error) throw new Error(`Failed to load blog posts: ${error.message}`);
  return data.map(rowToArticle);
});

/**
 * One article by slug. In preview (draft) mode the signed-in admin's session
 * is used, so unpublished drafts can be previewed; RLS still blocks everyone else.
 */
export async function getArticle(slug: string, preview = false): Promise<Article | null> {
  if (!isSupabaseConfigured) return staticArticles.find((a) => a.slug === slug) ?? null;
  const client = preview ? await createClient() : createPublicClient([TAGS.posts]);
  const { data, error } = await client.from("blog_posts").select(COLUMNS).eq("slug", slug).maybeSingle<PostRow>();
  if (error) throw new Error(`Failed to load blog post: ${error.message}`);
  return data ? rowToArticle(data) : null;
}

export function relatedArticles(article: Article, all: Article[], count = 3) {
  const others = all.filter((p) => p.slug !== article.slug);
  return [...others.filter((p) => p.category === article.category), ...others.filter((p) => p.category !== article.category)].slice(0, count);
}
