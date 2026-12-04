import { HeroCanvas } from "@/components/three/HeroCanvas";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy text-white">
      {/* Animated gradient backdrop */}
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,#1c2f5c_0%,#101D3A_55%,#0a1328_100%)]" />
      <div aria-hidden className="absolute inset-0 grid-lines" />
      <div aria-hidden className="blob right-[5%] top-[10%] size-[520px] bg-red/25" />
      <div aria-hidden className="blob -left-40 bottom-0 size-[480px] bg-[#3a57b5]/25 [animation-delay:-7s]" />

      <HeroCanvas />

      {/* Readability scrim for text on small screens */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent lg:bg-gradient-to-r lg:from-navy/80 lg:via-navy/20 lg:to-transparent" />

      <div className="pointer-events-none relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-12 pt-36 md:px-8 md:pb-16 lg:justify-center lg:pb-24">
        <div className="pointer-events-auto max-w-[62rem]">
          <Reveal immediate className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pl-1.5 pr-4 backdrop-blur">
            <span className="rounded-full bg-red px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-widest">Kayra</span>
            <span className="text-sm text-white/75">Creative Digital Growth Agency</span>
          </Reveal>

          <SplitReveal as="h1" intro id="hero-title" className="display text-[clamp(2.3rem,5.8vw,6.2rem)] uppercase">
            We Build Digital Experiences That Drive <span className="text-red">Growth.</span>
          </SplitReveal>

          <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,28rem)_auto] md:items-end">
            <Reveal immediate delay={0.55}>
              <p className="text-lg leading-relaxed text-white/70">
                From powerful websites to performance-driven marketing, we help businesses build a stronger digital presence and turn opportunities into growth.
              </p>
            </Reveal>
            <Reveal immediate delay={0.7} stagger={0.1} className="flex flex-wrap gap-3">
              <Button href="/portfolio">Explore Our Work</Button>
              <Button href="/contact" variant="outline-light">
                Let&apos;s Discuss Your Project
              </Button>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative mx-auto hidden w-full max-w-[1400px] items-center justify-between px-8 pb-8 text-xs text-white/45 md:flex">
        <a href="#intro" className="group flex items-center gap-3 transition hover:text-white" aria-label="Scroll to next section">
          <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2">
            <span className="scroll-dot block size-1.5 rounded-full bg-red" />
          </span>
          <span className="eyebrow">Scroll to explore</span>
        </a>
        <span className="eyebrow">Websites · Meta Ads · Google Ads · Real Estate</span>
      </div>
    </section>
  );
}
