"use client";

import { useRef } from "react";
import { gsap, introDelay, MOTION_OK, SplitText, useIsoLayoutEffect } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  as?: React.ElementType;
  className?: string;
  delay?: number;
  /** Play on mount (hero headings) rather than on scroll. */
  intro?: boolean;
  id?: string;
};

/** Line-by-line masked text reveal. Text stays real, selectable and SEO-friendly. */
export function SplitReveal({ children, as: Tag = "h2", className, delay = 0, intro, id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      let tween: gsap.core.Tween | undefined;
      const split = SplitText.create(el, {
        type: "lines,words",
        linesClass: "split-line",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { visibility: "visible" });
          tween?.kill();
          tween = gsap.from(self.words, {
            yPercent: 110,
            rotate: 2,
            duration: 1.25,
            ease: "expo.out",
            stagger: 0.035,
            delay: intro ? introDelay() + delay : delay,
            scrollTrigger: intro ? undefined : { trigger: el, start: "top 88%", once: true },
          });
          return tween;
        },
      });
      return () => split.revert();
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el, { visibility: "visible" });
    });
    return () => mm.revert();
  }, []);

  return (
    <Tag ref={ref} className={className} data-reveal="" id={id}>
      {children}
    </Tag>
  );
}
