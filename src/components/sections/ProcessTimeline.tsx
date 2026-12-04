"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useIsoLayoutEffect } from "@/lib/gsap";

type Step = { title: string; text: string };

/** Four connected steps; the connecting line draws itself as you scroll. */
export function ProcessTimeline({ steps, tone = "dark" }: { steps: Step[]; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLOListElement>(null);
  const dark = tone === "dark";

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const lines = el.querySelectorAll("[data-line]");
      gsap.fromTo(lines, { scaleX: 0, scaleY: 0 }, {
        scaleX: 1,
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 60%", scrub: 0.6 },
      });
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((step) => {
        gsap.fromTo(step, { opacity: 0.25, y: 30 }, {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: { trigger: step, start: "top 82%", toggleActions: "play none none reverse" },
        });
        const dot = step.querySelector("[data-dot]");
        if (dot) {
          gsap.fromTo(dot, { scale: 0.6, backgroundColor: dark ? "#1c2f5c" : "#dfe2ea" }, {
            scale: 1,
            backgroundColor: "#E53945",
            duration: 0.6,
            scrollTrigger: { trigger: step, start: "top 70%", toggleActions: "play none none reverse" },
          });
        }
      });
    });
    return () => mm.revert();
  }, [dark]);

  return (
    <ol ref={ref} className="relative grid gap-12 md:grid-cols-4 md:gap-8">
      {/* connecting line: horizontal on desktop, vertical on mobile */}
      <span aria-hidden className={`absolute left-[22px] top-2 hidden h-px w-[calc(100%-44px)] md:block ${dark ? "bg-white/10" : "bg-navy/10"}`} />
      <span aria-hidden data-line className="absolute left-[22px] top-2 hidden h-px w-[calc(100%-44px)] origin-left bg-red md:block" />
      <span aria-hidden className={`absolute bottom-0 left-[22px] top-2 w-px md:hidden ${dark ? "bg-white/10" : "bg-navy/10"}`} />
      <span aria-hidden data-line className="absolute bottom-0 left-[22px] top-2 w-px origin-top bg-red md:hidden" />

      {steps.map((s, i) => (
        <li key={s.title} data-step className="relative pl-16 md:pl-0">
          <span
            data-dot
            aria-hidden
            className={`absolute left-[14px] top-[0px] grid size-[17px] place-items-center rounded-full ring-4 md:left-[14px] ${dark ? "bg-red ring-navy" : "bg-red ring-offwhite"}`}
          />
          <div className="md:pt-12">
            <span className={`font-display text-5xl font-bold tracking-tight md:text-6xl ${dark ? "text-white/10" : "text-navy/10"}`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className={`mt-3 font-display text-2xl font-semibold tracking-tight ${dark ? "text-white" : "text-navy"}`}>{s.title}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
