"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, SplitText, useIsoLayoutEffect } from "@/lib/gsap";

/** Words brighten from faint to solid as the paragraph scrolls through the viewport. */
export function ScrollFillText({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const split = SplitText.create(el, { type: "words" });
      gsap.fromTo(
        split.words,
        { opacity: 0.16 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
        },
      );
      return () => split.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
