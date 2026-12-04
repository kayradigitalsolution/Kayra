import type { Metadata } from "next";
import { sortedPosts } from "@/lib/posts";
import { PageHero } from "@/components/sections/PageHero";
import { BlogIndex } from "@/components/sections/BlogIndex";
import { CTASection } from "@/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical insights on websites, Meta Ads, Google Ads, real estate marketing and business growth from Kayra Digital Solution.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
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
          <BlogIndex posts={sortedPosts} />
        </div>
      </section>
      <CTASection />
    </>
  );
}
