"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useLayoutEffect } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ ease: "expo.out", duration: 1.1 });
}

export { gsap, ScrollTrigger, SplitText };

export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Delay (seconds) to let the first-load preloader finish before hero intros play. */
export function introDelay() {
  if (typeof window === "undefined") return 0;
  const w = window as Window & { __kayraIntroDone?: boolean };
  return w.__kayraIntroDone ? 0.15 : 1.25;
}
