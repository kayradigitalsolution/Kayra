import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const kayraProcess = [
  { title: "Discover", text: "Understand the business and its goals." },
  { title: "Strategize", text: "Build the right digital strategy." },
  { title: "Execute", text: "Design, develop and launch." },
  { title: "Optimize", text: "Measure, improve and scale." },
];

export function HomeProcess() {
  return (
    <section aria-label="Our process" className="relative overflow-hidden bg-navy-900 py-28 text-white md:py-40">
      <div aria-hidden className="absolute inset-0 grid-lines" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
        <SectionHeading eyebrow="How we work" title="From First Conversation to Digital Growth." tone="dark" />
        <div className="mt-20">
          <ProcessTimeline steps={kayraProcess} />
        </div>
      </div>
    </section>
  );
}
