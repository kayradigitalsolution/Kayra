import { ScrollFillText } from "@/components/motion/ScrollFillText";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

const pillars = ["Strategy", "Creative", "Technology", "Performance"];

export function BrandIntro() {
  return (
    <section id="intro" aria-labelledby="intro-title" className="relative overflow-hidden bg-offwhite py-28 md:py-40">
      <div aria-hidden className="absolute inset-0 grid-lines-dark" />
      <div className="relative mx-auto grid max-w-[1400px] gap-16 px-5 md:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-red" aria-hidden />
            <span className="eyebrow text-muted">Who we are</span>
          </Reveal>
          <SplitReveal as="h2" id="intro-title" className="display text-[clamp(2.2rem,5.4vw,5rem)] text-navy">
            More Than Digital. <span className="text-red">Built for Growth.</span>
          </SplitReveal>
          <ScrollFillText className="mt-12 max-w-3xl font-display text-[clamp(1.25rem,2.2vw,1.9rem)] font-medium leading-[1.45] tracking-tight text-navy">
            Kayra brings creative design, smart strategy and modern technology together. We build websites that earn trust, run campaigns that reach the right people, and connect everything to one goal — helping your business grow.
          </ScrollFillText>
          <Reveal className="mt-12 grid max-w-3xl gap-8 sm:grid-cols-2" stagger={0.12}>
            <p className="leading-relaxed text-muted">
              Many businesses have a website that does not bring enquiries, or ads that spend money without clear results. We fix that by starting with your goals and building every piece around them.
            </p>
            <p className="leading-relaxed text-muted">
              From the first design to the latest campaign, everything we create is meant to work together — so your digital presence becomes a real driver of growth.
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <Button href="/about" variant="dark">
              More about Kayra
            </Button>
          </Reveal>
        </div>

        {/* Orbit visual */}
        <Reveal scale={0.9} className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-5 lg:mt-24">
          <div aria-hidden className="spin-slower absolute inset-0 rounded-full border border-navy/10" />
          <div aria-hidden className="spin-slow absolute inset-[12%] rounded-full border border-dashed border-navy/20">
            <span className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-red shadow-[0_0_20px_4px_rgba(229,57,69,0.45)]" />
            <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-navy" />
          </div>
          <div aria-hidden className="absolute inset-[27%] rounded-full bg-gradient-to-br from-navy-700 via-navy to-navy-900 shadow-[0_40px_80px_-20px_rgba(16,29,58,0.6)]">
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-[clamp(2rem,4vw,3rem)] font-bold tracking-tight text-white">
                K<span className="text-red">.</span>
              </span>
            </div>
            <div className="absolute inset-[18%] rounded-full border border-white/10" />
          </div>
          <ul className="absolute inset-0">
            {pillars.map((p, i) => {
              const pos = ["left-1/2 top-[4%] -translate-x-1/2", "right-0 top-1/2 -translate-y-1/2", "bottom-[4%] left-1/2 -translate-x-1/2", "left-0 top-1/2 -translate-y-1/2"][i];
              return (
                <li
                  key={p}
                  className={`absolute ${pos} rounded-full border border-navy/10 bg-white px-4 py-2 text-sm font-semibold text-navy shadow-[0_12px_30px_-12px_rgba(16,29,58,0.35)]`}
                >
                  <span className="mr-2 inline-block size-1.5 rounded-full bg-red align-middle" aria-hidden />
                  {p}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
