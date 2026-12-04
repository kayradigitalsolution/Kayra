import type { Metadata } from "next";
import { Eye, Flag, Layers, Lightbulb, MessagesSquare, Gauge, ShieldCheck, Workflow } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollFillText } from "@/components/motion/ScrollFillText";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { kayraProcess } from "@/components/home/HomeProcess";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Kayra Digital Solution is a creative digital growth agency combining strategy, design, technology and performance marketing to help businesses grow.",
  alternates: { canonical: "/about" },
};

const differences = [
  { icon: Layers, title: "Websites and marketing under one roof", text: "Your website and your ad campaigns are planned together, so the message, design and goal stay consistent from first click to enquiry." },
  { icon: MessagesSquare, title: "Plain-language communication", text: "No jargon and no confusing reports. We explain what we are doing, why, and what it means for your business." },
  { icon: Gauge, title: "Built for performance", text: "Fast websites, focused landing pages and campaigns that are measured and improved — not set and forgotten." },
  { icon: ShieldCheck, title: "Honest recommendations", text: "We tell you what we believe will work for your budget and goals — even when that means doing less." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Kayra"
        title="Creative Minds. Growth-Focused Thinking."
        text="We are a creative digital growth agency helping businesses build a stronger presence online — through premium websites, smart strategy and performance-driven marketing."
        aside={
          <div className="relative mx-auto aspect-square w-full max-w-[380px]">
            <div aria-hidden className="spin-slow absolute inset-0 rounded-full border border-dashed border-white/20" />
            <div aria-hidden className="spin-slower absolute inset-[14%] rounded-full border border-white/10">
              <span className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-red shadow-[0_0_24px_6px_rgba(229,57,69,0.5)]" />
            </div>
            <div className="absolute inset-[28%] grid place-items-center rounded-[32%] bg-gradient-to-br from-red to-red-600 shadow-[0_30px_80px_-20px_rgba(229,57,69,0.6)] [transform:rotate(12deg)]">
              <span className="font-display text-5xl font-bold text-white [transform:rotate(-12deg)]">K</span>
            </div>
          </div>
        }
      />

      {/* Who we are */}
      <section aria-labelledby="who" className="bg-offwhite py-28 md:py-40">
        <div className="mx-auto grid max-w-[1400px] gap-14 px-5 md:px-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal className="flex items-center gap-3">
              <span className="h-px w-8 bg-red" aria-hidden />
              <h2 id="who" className="eyebrow text-muted">
                Who we are
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <ScrollFillText className="font-display text-[clamp(1.5rem,3vw,2.6rem)] font-medium leading-[1.3] tracking-tight text-navy">
              Kayra Digital Solution is a team of designers, developers and marketers who believe a business&apos;s digital presence should do more than exist. It should build trust, start conversations and create growth.
            </ScrollFillText>
            <Reveal className="mt-12 grid gap-8 md:grid-cols-2" stagger={0.12}>
              <p className="text-lg leading-relaxed text-muted">
                We work with business owners who want a professional, modern presence online — and who want their website and marketing to bring in real enquiries, not just look good.
              </p>
              <p className="text-lg leading-relaxed text-muted">
                Our work brings together four things: clear strategy, creative design, reliable technology and performance marketing on Meta and Google.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section aria-label="Vision and mission" className="bg-white py-4">
        <div className="mx-auto grid max-w-[1400px] gap-5 px-5 md:px-8 lg:grid-cols-2">
          <Reveal className="group relative overflow-hidden rounded-[32px] bg-navy p-10 text-white md:p-14">
            <div aria-hidden className="blob -right-24 -top-24 size-80 bg-red/40" />
            <Eye aria-hidden className="relative size-10 text-red" />
            <p className="eyebrow relative mt-10 text-white/50">Our Vision</p>
            <h2 className="relative mt-4 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight">
              To be the digital growth partner businesses trust to turn their ambitions into results.
            </h2>
            <p className="relative mt-6 max-w-lg leading-relaxed text-white/65">
              We see a future where every business — whatever its size — has access to the same quality of design and marketing as the biggest brands.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="group relative overflow-hidden rounded-[32px] bg-red p-10 text-white md:p-14">
            <div aria-hidden className="blob -bottom-24 -left-24 size-80 bg-navy/40" />
            <Flag aria-hidden className="relative size-10 text-white" />
            <p className="eyebrow relative mt-10 text-white/70">Our Mission</p>
            <h2 className="relative mt-4 font-display text-[clamp(1.6rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight">
              To create premium digital experiences and campaigns that help businesses grow with confidence.
            </h2>
            <p className="relative mt-6 max-w-lg leading-relaxed text-white/80">
              We do this by understanding each business deeply, building with care, measuring what matters and improving continuously.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section aria-label="Our approach" className="bg-white py-28 md:py-40">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
            <SectionHeading eyebrow="Our approach" title="Strategy First. Then Everything Else." />
            <Reveal>
              <p className="text-lg leading-relaxed text-muted">
                Every project follows the same simple principle: understand first, then build. It keeps our work focused, our recommendations honest and your investment pointed at the right goals.
              </p>
            </Reveal>
          </div>
          <div className="mt-20">
            <ProcessTimeline steps={kayraProcess} tone="light" />
          </div>
          <Reveal className="mt-20 grid gap-5 md:grid-cols-3" stagger={0.1}>
            {[
              { icon: Lightbulb, t: "Clarity", d: "Simple messaging and structure, so customers instantly understand your value." },
              { icon: Workflow, t: "Connection", d: "Website, ads and content working as one system rather than separate pieces." },
              { icon: Gauge, t: "Continuous improvement", d: "We measure, learn and refine — growth is a process, not a one-time launch." },
            ].map((x) => (
              <div key={x.t} className="rounded-[24px] border border-navy/10 bg-offwhite p-8">
                <x.icon aria-hidden className="size-7 text-red" />
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-navy">{x.t}</h3>
                <p className="mt-3 leading-relaxed text-muted">{x.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What makes Kayra different */}
      <section aria-label="What makes Kayra different" className="relative overflow-hidden bg-navy py-28 text-white md:py-40">
        <div aria-hidden className="absolute inset-0 grid-lines" />
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
          <SplitReveal as="h2" className="display max-w-5xl text-[clamp(2.2rem,5.4vw,5rem)]">
            What Makes Kayra <span className="text-red">Different.</span>
          </SplitReveal>
          <div className="mt-16 grid border-t border-white/10 md:grid-cols-2">
            {differences.map((d, i) => (
              <Reveal
                key={d.title}
                delay={(i % 2) * 0.08}
                className={`group border-b border-white/10 py-10 md:px-10 ${i % 2 === 0 ? "md:border-r md:pl-0" : "md:pr-0"}`}
              >
                <d.icon aria-hidden className="size-8 text-red transition-transform duration-500 group-hover:-translate-y-1" />
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-3 max-w-md leading-relaxed text-white/60">{d.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <Button href="/contact">Work with us</Button>
          </Reveal>
        </div>
      </section>

      <ServicesOverview eyebrow="What we offer" title="Services Built for Growth." />
      <CTASection />
    </>
  );
}
