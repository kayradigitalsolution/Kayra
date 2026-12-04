import { HomeHero } from "@/components/home/HomeHero";
import { BrandIntro } from "@/components/home/BrandIntro";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { WhyChoose } from "@/components/home/WhyChoose";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { HomeProcess } from "@/components/home/HomeProcess";
import { CTASection } from "@/components/sections/CTASection";
import { Marquee } from "@/components/ui/Marquee";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <BrandIntro />
      <Marquee items={["Website Design", "Meta Ads", "Google Ads", "Real Estate Marketing", "Landing Pages", "E-commerce"]} />
      <ServicesOverview />
      <WhyChoose />
      <FeaturedWork />
      <HomeProcess />
      <CTASection />
    </>
  );
}
