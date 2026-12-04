"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/** Short brand intro on the first full page load. Skipped for reduced motion. */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const w = window as Window & { __kayraIntroDone?: boolean };
    const el = ref.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || reduce) {
      w.__kayraIntroDone = true;
      setDone(true);
      return;
    }
    const tl = gsap.timeline({
      onComplete: () => {
        w.__kayraIntroDone = true;
        setDone(true);
      },
    });
    tl.from(el.querySelectorAll("[data-pl-letter]"), { yPercent: 120, stagger: 0.05, duration: 0.8, ease: "expo.out" })
      .from(el.querySelector("[data-pl-bar]"), { scaleX: 0, duration: 0.7, ease: "expo.inOut" }, 0.1)
      .to(el.querySelectorAll("[data-pl-letter]"), { yPercent: -120, stagger: 0.03, duration: 0.5, ease: "expo.in" }, 0.85)
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.75, ease: "expo.inOut" }, 1.05);
    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="fixed inset-0 z-[90] grid place-items-center bg-navy text-white motion-reduce:hidden"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="flex overflow-hidden font-display text-5xl font-bold tracking-tight md:text-7xl">
          {"KAYRA".split("").map((l, i) => (
            <span key={i} data-pl-letter className="inline-block">
              {l}
            </span>
          ))}
          <span data-pl-letter className="inline-block text-red">
            .
          </span>
        </div>
        <div data-pl-bar className="h-[3px] w-40 origin-left bg-red" />
      </div>
    </div>
  );
}
