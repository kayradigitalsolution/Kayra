import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  text?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2";
  /** "sm" for headings that sit in a narrow column. */
  size?: "lg" | "sm";
};

/** tone="dark" means a dark background (white text). */
export function SectionHeading({ eyebrow, title, text, tone = "light", align = "left", className = "", as = "h2", size = "lg" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      {eyebrow && (
        <Reveal className={`mb-6 flex items-center gap-3 ${center ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-red" aria-hidden />
          <span className={`eyebrow ${tone === "dark" ? "text-white/60" : "text-muted"}`}>{eyebrow}</span>
        </Reveal>
      )}
      <SplitReveal as={as} className={`display ${size === "sm" ? "text-[clamp(2rem,3.6vw,3.4rem)]" : "text-[clamp(2.1rem,5vw,4.6rem)]"} ${tone === "dark" ? "text-white" : "text-navy"}`}>
        {title}
      </SplitReveal>
      {text && (
        <Reveal delay={0.15}>
          <p className={`mt-7 max-w-2xl text-lg leading-relaxed ${center ? "mx-auto" : ""} ${tone === "dark" ? "text-white/65" : "text-muted"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
