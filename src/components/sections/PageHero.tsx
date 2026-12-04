import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  compact?: boolean;
};

/** Cinematic dark hero used on inner pages. */
export function PageHero({ eyebrow, title, text, children, aside, compact }: Props) {
  return (
    <section className={`grain relative isolate overflow-hidden bg-navy text-white ${compact ? "pb-16 pt-40 md:pb-20 md:pt-48" : "pb-20 pt-40 md:pb-28 md:pt-52"}`}>
      <div aria-hidden className="absolute inset-0 grid-lines" />
      <div aria-hidden className="blob -right-40 -top-40 size-[560px] bg-red/35" />
      <div aria-hidden className="blob -left-40 bottom-[-30%] size-[480px] bg-[#3a57b5]/30 [animation-delay:-8s]" />
      <div className="relative mx-auto grid max-w-[1400px] items-end gap-12 px-5 md:px-8 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-11"}>
          <Reveal immediate className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-red" aria-hidden />
            <span className="eyebrow text-white/60">{eyebrow}</span>
          </Reveal>
          <SplitReveal as="h1" intro className="display text-[clamp(2.5rem,7vw,6.6rem)]">
            {title}
          </SplitReveal>
          {text && (
            <Reveal immediate delay={0.5}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">{text}</p>
            </Reveal>
          )}
          {children && (
            <Reveal immediate delay={0.65} className="mt-10">
              {children}
            </Reveal>
          )}
        </div>
        {aside && (
          <Reveal immediate delay={0.4} className="lg:col-span-5">
            {aside}
          </Reveal>
        )}
      </div>
    </section>
  );
}
