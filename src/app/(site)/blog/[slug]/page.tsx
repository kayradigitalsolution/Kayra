import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { draftMode } from "next/headers";
import { ArrowLeft, Clock } from "lucide-react";
import { formatDate, readingTime } from "@/lib/posts";
import { getArticle, getPublishedArticles, relatedArticles } from "@/lib/data/posts";
import { Markdown } from "@/components/ui/Markdown";
import { site } from "@/lib/site";
import { BlogCard } from "@/components/sections/BlogCard";
import { ReadingProgress } from "@/components/sections/ReadingProgress";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { CTASection } from "@/components/sections/CTASection";

export async function generateStaticParams() {
  return (await getPublishedArticles()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getArticle(slug, (await draftMode()).isEnabled);
  if (!p) return {};
  const title = p.seoTitle || p.title;
  const description = p.metaDescription || p.excerpt;
  return {
    title: { absolute: p.seoTitle ? p.seoTitle : `${p.title} — Kayra Digital Solution` },
    description,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: "article", title, description, publishedTime: p.date, ...(p.cover ? { images: [p.cover] } : {}) },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const preview = (await draftMode()).isEnabled;
  const post = await getArticle(slug, preview);
  if (!post) notFound();
  const related = relatedArticles(post, await getPublishedArticles());

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: site.name },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <>
      <ReadingProgress />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="grain relative isolate overflow-hidden bg-navy pb-40 pt-40 text-white md:pb-56 md:pt-48">
          <div aria-hidden className="absolute inset-0 grid-lines" />
          <div aria-hidden className="blob -right-40 -top-40 size-[520px] bg-red/30" />
          <div className="relative mx-auto max-w-4xl px-5 md:px-8">
            <Reveal immediate>
              <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-white/60 transition hover:text-white">
                <ArrowLeft aria-hidden className="size-4" /> All articles
              </Link>
              <p className="mt-8">
                <span className="rounded-full bg-red px-3 py-1 text-xs font-bold">{post.category}</span>
              </p>
            </Reveal>
            <SplitReveal as="h1" intro className="display mt-6 text-[clamp(2rem,5vw,4.2rem)] !leading-[1.05]">
              {post.title}
            </SplitReveal>
            <Reveal immediate delay={0.4} className="mt-8 flex flex-wrap items-center gap-3 text-sm text-white/60">
              <span>{post.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock aria-hidden className="size-3.5" /> {readingTime(post)} min read
              </span>
            </Reveal>
          </div>
        </header>

        <div className="bg-offwhite">
          <div className="mx-auto -mt-28 max-w-5xl px-5 md:-mt-40 md:px-8">
            {post.cover ? (
              <Reveal immediate delay={0.5} className="relative aspect-[16/9] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-30px_rgba(16,29,58,0.5)]">
                <Image src={post.cover} alt="" fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" unoptimized={post.cover.endsWith(".svg")} />
              </Reveal>
            ) : (
              <div className="h-28 md:h-40" aria-hidden />
            )}
          </div>

          <div className="mx-auto max-w-[44rem] px-5 py-20 md:py-28">
            <p className="font-display text-xl font-medium leading-relaxed text-navy md:text-2xl">{post.excerpt}</p>
            <Markdown source={post.body} className="prose-kayra mt-10" />
          </div>
        </div>
      </article>

      {related.length > 0 && (
      <section aria-label="Related articles" className="border-t border-navy/10 bg-white py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <h2 className="display text-[clamp(1.8rem,3.5vw,3rem)] text-navy">Related Articles.</h2>
          <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.slug}>
                <BlogCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}

      <CTASection />
    </>
  );
}
