"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { useLenis } from "@/components/motion/SmoothScroll";
import { gsap } from "@/lib/gsap";

export function Nav({ socials, offsetTop = false }: { socials: { label: string; url: string }[]; offsetTop?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce) {
        gsap.fromTo(panel, { clipPath: "circle(0% at 100% 0%)" }, { clipPath: "circle(150% at 100% 0%)", duration: 0.9, ease: "expo.inOut" });
        gsap.fromTo(panel.querySelectorAll("[data-menu-item]"), { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.06, delay: 0.25 });
      }
      panel.querySelector<HTMLElement>("a")?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggleRef.current?.focus();
        }
        if (e.key === "Tab") {
          const f = panel.querySelectorAll<HTMLElement>("a, button");
          const firstEl = f[0];
          const lastEl = f[f.length - 1];
          if (e.shiftKey && document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          } else if (!e.shiftKey && document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
  }, [open, lenis]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <a href="#main" className="sr-only z-[100] rounded-full bg-red px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <header
        style={{ top: offsetTop && !scrolled ? 40 : 0 }}
        className={`fixed inset-x-0 z-50 transition-[transform,top] duration-500 ease-[var(--ease-expo)] ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className={`mx-auto transition-all duration-500 ease-[var(--ease-expo)] ${scrolled ? "max-w-6xl px-3 pt-3" : "max-w-[1400px] px-5 pt-5 md:px-8"}`}>
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between gap-6 rounded-full transition-all duration-500 ease-[var(--ease-expo)] ${
              scrolled ? "border border-white/10 bg-navy/75 py-2.5 pl-6 pr-2.5 shadow-2xl shadow-navy-900/30 backdrop-blur-xl" : "border border-transparent py-2"
            }`}
          >
            <Logo className={`w-auto transition-all duration-500 ${scrolled ? "h-8" : "h-9 md:h-10"}`} />

            <ul className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="group relative block overflow-hidden rounded-full px-4 py-2 text-sm font-medium text-white/75 transition-colors hover:text-white aria-[current=page]:text-white"
                  >
                    <span className="relative block transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-[130%]">{item.label}</span>
                    <span aria-hidden className="absolute inset-x-4 top-2 block translate-y-[130%] text-white transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-y-0">
                      {item.label}
                    </span>
                    {isActive(item.href) && <span aria-hidden className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-red" />}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <Button href="/contact" className="!px-5 !py-2.5 text-sm">
                  Let&apos;s Talk
                </Button>
              </div>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="relative z-[60] grid size-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20 lg:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-navy px-6 pb-10 pt-32 text-white lg:hidden"
      >
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-red/30 blur-3xl" />
        <ul className="relative space-y-1">
          {nav.map((item, i) => (
            <li key={item.href} className="overflow-hidden">
              <Link
                data-menu-item
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex items-baseline gap-4 py-2 font-display text-[clamp(2rem,9vw,3.5rem)] font-semibold tracking-tight text-white/85 aria-[current=page]:text-red"
              >
                <span className="font-sans text-xs font-bold text-white/35">0{i + 1}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative mt-auto pt-10">
          <Button href="/contact">Let&apos;s Talk</Button>
          {socials.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-5 text-sm text-white/60">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}
