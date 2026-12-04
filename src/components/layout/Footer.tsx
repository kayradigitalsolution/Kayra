import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { nav, site } from "@/lib/site";
import { getSiteSettings, whatsappHref } from "@/lib/data/settings";
import { services } from "@/lib/services";
import { Logo } from "./Logo";

export async function Footer() {
  const settings = await getSiteSettings();
  const wa = whatsappHref(settings);
  const { email, phone, address, socials: activeSocials } = settings;
  const hasContact = Boolean(email || phone || address || wa);

  return (
    <footer className="relative overflow-hidden bg-navy-900 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-lines opacity-60" />
      <div aria-hidden className="blob -bottom-40 left-1/3 size-[520px] bg-red/20" />

      <div className="relative mx-auto max-w-[1400px] px-5 pt-24 md:px-8">
        <div className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo className="h-10 w-auto" />
            <p className="mt-6 max-w-sm leading-relaxed text-white/60">
              {settings.companyDescription}
            </p>
            {activeSocials.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-3" aria-label="Social media">
                {activeSocials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-sm text-white/70 transition hover:border-red hover:text-white"
                    >
                      {s.label}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow text-white/40">Explore</h2>
            <ul className="mt-6 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-white/75 transition hover:text-red">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-white/40">Services</h2>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-white/75 transition hover:text-red">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-white/40">Get in touch</h2>
            <ul className="mt-6 space-y-4 text-white/75">
              {email && (
                <li>
                  <a href={`mailto:${email}`} className="inline-flex items-center gap-3 hover:text-white">
                    <Mail aria-hidden className="size-4 text-red" /> {email}
                  </a>
                </li>
              )}
              {phone && (
                <li>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 hover:text-white">
                    <Phone aria-hidden className="size-4 text-red" /> {phone}
                  </a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-white">
                    <MessageCircle aria-hidden className="size-4 text-red" /> WhatsApp
                  </a>
                </li>
              )}
              {address && (
                <li className="flex gap-3">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0 text-red" /> {address}
                </li>
              )}
              {!hasContact && <li className="text-white/55">Tell us about your project and we&apos;ll get back to you.</li>}
              <li>
                <Link href="/contact" className="inline-flex items-center gap-2 font-semibold text-white hover:text-red">
                  Send a project inquiry <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="display select-none whitespace-nowrap py-10 text-center text-[13.5vw] leading-none text-white/[0.04] md:text-[11vw]">
          KAYRA
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-8 text-sm text-white/45 md:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{settings.footerText}</p>
        </div>
      </div>
    </footer>
  );
}
