import type { Metadata } from "next";
import { getPublishedArticles } from "@/lib/data/posts";
import { PageHero } from "@/components/sections/PageHero";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical insights on websites, Meta Ads, Google Ads, real estate marketing and business growth from Kayra Digital Solution.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const articles = await getPublishedArticles();
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas for Digital Growth."
        text="Practical, jargon-free articles on websites, advertising and growing your business online."
        compact
      />
      <section aria-label="Articles" className="bg-offwhite py-20 md:py-28">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          {articles.length === 0 ? (
            <div className="rounded-[28px] border border-dashed border-navy/20 bg-white p-14 text-center">
              <p className="font-display text-xl font-semibold text-navy">New articles are on the way.</p>
              <p className="mt-2 text-muted">Check back soon for practical guides on digital growth.</p>
            </div>
          ) : (
            <BlogIndex posts={articles} />
          )}
        </div>
      </section>
      <CTASection />
    </>
  );
}
