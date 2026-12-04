"use client";

import { useRef } from "react";
import { gsap, introDelay, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: number;
  delay?: number;
  y?: number;
  scale?: number;
  /** Trigger immediately on mount (for above-the-fold content). */
  immediate?: boolean;
} & Omit<React.HTMLAttributes<HTMLElement>, "children">;

export function Reveal({
  children,
  className,
  as: Tag = "div",
  stagger,
  delay = 0,
  y = 48,
  scale,
  immediate,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const targets = stagger ? Array.from(el.children) : [el];
      gsap.set(el, { visibility: "visible" });
      gsap.fromTo(
        targets,
        { y, opacity: 0, scale: scale ?? 1 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          delay: immediate ? introDelay() + delay : delay,
          stagger: stagger ?? 0,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: immediate ? undefined : { trigger: el, start: "top 88%", once: true },
        },
      );
    });
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(el, { visibility: "visible" });
    });
    return () => mm.revert();
  }, []);

  return (
    <Tag ref={ref} className={className} data-reveal="" {...rest}>
      {children}
    </Tag>
  );
}
