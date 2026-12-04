"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { Service } from "@/lib/services";
import { ServiceVisual } from "./ServiceVisual";
import { useTilt } from "@/components/ui/useTilt";

export function ServiceCard({ service }: { service: Service }) {
  const ref = useTilt<HTMLElement>(6);
  return (
    <article
      ref={ref}
      className="spotlight group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-navy-800 to-navy p-7 text-white transition-[transform,border-color] duration-300 ease-out will-change-transform hover:border-red/40 md:p-8"
    >
      <div className="relative flex items-start justify-between">
        <span className="font-display text-sm font-semibold text-white/40">{service.index}</span>
        <span className="grid size-11 place-items-center rounded-full border border-white/15 transition-all duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red">
          <ArrowUpRight aria-hidden className="size-5" />
        </span>
      </div>
      <ServiceVisual kind={service.visual} className="relative mx-auto my-6 h-40 w-full max-w-[260px]" />
      <h3 className="relative font-display text-2xl font-semibold leading-tight tracking-tight">{service.title}</h3>
      <p className="relative mt-3 leading-relaxed text-white/60">{service.cardDescription}</p>
      <ul className="relative mt-6 space-y-2.5 border-t border-white/10 pt-6">
        {service.cardPoints.map((p) => (
          <li key={p} className="flex items-center gap-3 text-sm text-white/80">
            <Check aria-hidden className="size-4 text-red" />
            {p}
          </li>
        ))}
      </ul>
      <Link
        href={`/services/${service.slug}`}
        className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-white after:absolute after:inset-0 after:z-10 after:content-['']"
      >
        <span className="bg-gradient-to-r from-red to-red bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
          Explore service
        </span>
        <span className="sr-only">: {service.title}</span>
      </Link>
    </article>
  );
}
