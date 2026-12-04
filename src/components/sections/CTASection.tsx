import { Button } from "@/components/ui/Button";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { getSiteSettings } from "@/lib/data/settings";

/** Without props it uses the homepage CTA text managed in Website Settings. */
export async function CTASection({
  title: titleProp,
  text: textProp,
  cta: ctaProp,
  href = "/contact",
}: {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
}) {
  const { cta: defaults } = await getSiteSettings();
  const title = titleProp ?? defaults.title;
  const text = textProp ?? defaults.text;
  const cta = ctaProp ?? defaults.button;
  return (
    <section aria-labelledby="cta-title" className="bg-offwhite px-3 py-3 md:px-5 md:py-5">
      <div className="grain relative isolate overflow-hidden rounded-[32px] bg-navy px-6 py-24 text-center text-white md:rounded-[48px] md:py-36">
        <div aria-hidden className="blob -left-24 -top-24 size-[460px] bg-red/50" />
        <div aria-hidden className="blob -bottom-40 -right-24 size-[520px] bg-[#3a57b5]/40 [animation-delay:-6s]" />
        <div aria-hidden className="absolute inset-0 grid-lines" />
        <div aria-hidden className="spin-slower absolute left-1/2 top-1/2 size-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
        <div aria-hidden className="spin-slow absolute left-1/2 top-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10">
          <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-red shadow-[0_0_24px_6px_rgba(229,57,69,0.6)]" />
        </div>

        <div className="relative mx-auto max-w-4xl">
          <SplitReveal as="h2" id="cta-title" className="display text-[clamp(2.4rem,6.5vw,5.8rem)]">
            {title}
          </SplitReveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-7 max-w-xl text-lg text-white/70">{text}</p>
            <div className="mt-11 flex justify-center">
              <Button href={href} className="!px-9 !py-5 text-base">
                {cta}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
