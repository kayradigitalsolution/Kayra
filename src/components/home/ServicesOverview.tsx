import { services } from "@/lib/services";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function ServicesOverview({ eyebrow = "Our services", title = "What We Do Best." }: { eyebrow?: string; title?: string }) {
  return (
    <section aria-label="Services" className="relative overflow-hidden bg-navy py-28 text-white md:py-40">
      <div aria-hidden className="absolute inset-0 grid-lines" />
      <div aria-hidden className="blob -right-60 top-20 size-[600px] bg-red/15" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            tone="dark"
            text="Four focused services, one goal: a digital presence that brings your business real opportunities."
          />
          <Reveal className="shrink-0">
            <Button href="/services" variant="outline-light">
              All services
            </Button>
          </Reveal>
        </div>
        <Reveal stagger={0.12} className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
