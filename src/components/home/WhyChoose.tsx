import { Compass, Sparkles, TrendingUp, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

const points = [
  { icon: Compass, title: "Strategy Before Execution", text: "We start by understanding your business, customers and goals — then decide what to build and where to advertise. No guesswork, no one-size-fits-all packages." },
  { icon: Sparkles, title: "Creative That Makes an Impact", text: "Premium design and sharp messaging that make people stop, trust what they see and take the next step." },
  { icon: Target, title: "Performance-Driven Approach", text: "Every website and campaign is built to be measured. We track what matters, learn from it and keep improving." },
  { icon: TrendingUp, title: "Focused on Business Growth", text: "Likes and clicks are not the goal. Enquiries, customers and long-term growth for your business are." },
];

export function WhyChoose() {
  return (
    <section aria-label="Why choose Kayra" className="relative bg-white py-28 md:py-40">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-5 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-36">
            <SectionHeading eyebrow="Why choose Kayra" title="Your Growth Deserves a Better Digital Partner." size="sm" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
                We work as an extension of your team — honest about what will work, clear about what we are doing and committed to results that matter to your business.
              </p>
            </Reveal>
          </div>
        </div>
        <ol className="grid gap-5 lg:col-span-7">
          {points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.05}>
              <div className="group relative overflow-hidden rounded-[28px] border border-navy/10 bg-offwhite p-8 transition-colors duration-500 hover:border-transparent hover:bg-navy md:p-10">
                <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-red/0 blur-2xl transition-colors duration-700 group-hover:bg-red/40" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-red shadow-sm transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-red group-hover:text-white">
                    <p.icon aria-hidden className="size-6" />
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-navy transition-colors duration-500 group-hover:text-white md:text-2xl">{p.title}</h3>
                      <span className="font-display text-sm font-semibold text-navy/30 transition-colors duration-500 group-hover:text-white/40">0{i + 1}</span>
                    </div>
                    <p className="mt-3 leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/65">{p.text}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
