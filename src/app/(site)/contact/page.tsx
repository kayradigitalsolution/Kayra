import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Clock, ArrowUpRight } from "lucide-react";
import { site } from "@/lib/site";
import { getSiteSettings, whatsappHref } from "@/lib/data/settings";
import { ContactForm } from "@/components/sections/ContactForm";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your business and goals. Send a project inquiry to Kayra Digital Solution.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const { email, phone, address, hours, socials: activeSocials } = settings;
  const mapEmbedUrl = site.contact.mapEmbedUrl;
  const wa = whatsappHref(settings);

  return (
    <>
      <section className="grain relative isolate overflow-hidden bg-navy pb-48 pt-40 text-white md:pb-64 md:pt-52">
        <div aria-hidden className="absolute inset-0 grid-lines" />
        <div aria-hidden className="blob -right-40 -top-40 size-[560px] bg-red/35" />
        <div aria-hidden className="blob -left-40 bottom-0 size-[460px] bg-[#3a57b5]/30 [animation-delay:-8s]" />
        <div className="relative mx-auto max-w-[1400px] px-5 md:px-8">
          <Reveal immediate className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-red" aria-hidden />
            <span className="eyebrow text-white/60">Contact</span>
          </Reveal>
          <SplitReveal as="h1" intro className="display max-w-6xl text-[clamp(2.5rem,6.6vw,6.4rem)]">
            Let&apos;s Make Your Next Big Idea <span className="text-red">Happen.</span>
          </SplitReveal>
          <Reveal immediate delay={0.5}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
              Tell us about your business, your goals and what you want to achieve. Let&apos;s explore how Kayra can help.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-label="Contact form and details" className="relative bg-offwhite pb-28">
        <div className="mx-auto -mt-32 grid max-w-[1400px] gap-8 px-5 md:-mt-44 md:px-8 lg:grid-cols-12">
          <Reveal immediate delay={0.6} className="relative lg:col-span-8">
            <ContactForm />
          </Reveal>

          <aside className="space-y-5 lg:col-span-4 lg:pt-0">
            <Reveal immediate delay={0.7} className="rounded-[32px] bg-navy p-8 text-white md:p-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight">Contact information</h2>
              <ul className="mt-8 space-y-5">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="group flex items-center gap-4">
                      <span className="grid size-11 place-items-center rounded-full bg-white/10 transition group-hover:bg-red"><Mail aria-hidden className="size-5" /></span>
                      <span><span className="block text-xs text-white/50">Email</span>{email}</span>
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="group flex items-center gap-4">
                      <span className="grid size-11 place-items-center rounded-full bg-white/10 transition group-hover:bg-red"><Phone aria-hidden className="size-5" /></span>
                      <span><span className="block text-xs text-white/50">Phone</span>{phone}</span>
                    </a>
                  </li>
                )}
                {hours && (
                  <li className="flex items-center gap-4">
                    <span className="grid size-11 place-items-center rounded-full bg-white/10"><Clock aria-hidden className="size-5" /></span>
                    <span><span className="block text-xs text-white/50">Hours</span>{hours}</span>
                  </li>
                )}
                {address && (
                  <li className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/10"><MapPin aria-hidden className="size-5" /></span>
                    <span><span className="block text-xs text-white/50">Address</span>{address}</span>
                  </li>
                )}
                {!email && !phone && !address && (
                  <li className="leading-relaxed text-white/65">
                    The quickest way to reach us is the project inquiry form. Share a few details and we&apos;ll respond as soon as possible.
                  </li>
                )}
              </ul>
            </Reveal>

            <Reveal immediate delay={0.8} className="rounded-[32px] border border-navy/10 bg-white p-8 md:p-10">
              <h2 className="font-display text-xl font-semibold tracking-tight text-navy">Prefer WhatsApp?</h2>
              <p className="mt-3 leading-relaxed text-muted">Start a quick conversation about your project.</p>
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 font-semibold text-white transition hover:brightness-95"
                >
                  <MessageCircle aria-hidden className="size-5" /> Chat on WhatsApp
                </a>
              ) : (
                <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-dashed border-navy/20 px-6 py-3.5 text-sm font-semibold text-muted">
                  <MessageCircle aria-hidden className="size-5" /> WhatsApp chat coming soon
                </p>
              )}
            </Reveal>

            {activeSocials.length > 0 && (
              <Reveal immediate delay={0.9} className="rounded-[32px] border border-navy/10 bg-white p-8 md:p-10">
                <h2 className="font-display text-xl font-semibold tracking-tight text-navy">Follow Kayra</h2>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {activeSocials.map((s) => (
                    <li key={s.label}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-navy/15 px-4 py-2 text-sm font-semibold text-navy transition hover:border-red hover:text-red">
                        {s.label} <ArrowUpRight aria-hidden className="size-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </aside>
        </div>

        {address && mapEmbedUrl && (
          <div className="mx-auto mt-16 max-w-[1400px] px-5 md:px-8">
            <Reveal className="overflow-hidden rounded-[32px] border border-navy/10">
              <iframe title={`Map showing ${site.name}`} src={mapEmbedUrl} className="h-[420px] w-full grayscale-[40%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </Reveal>
          </div>
        )}
      </section>
    </>
  );
}
