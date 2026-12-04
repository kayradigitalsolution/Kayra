"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Briefcase, FileText, Image as ImageIcon, Inbox, LayoutDashboard, LogOut, Menu, Settings, Users, UserRoundCheck, X, ExternalLink } from "lucide-react";
import { signOut } from "@/lib/admin/session-actions";
import { cx } from "./ui";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/portfolio", label: "Portfolio Management", icon: Briefcase },
  { href: "/admin/leads", label: "Lead Management (CRM)", icon: UserRoundCheck },
  { href: "/admin/blog", label: "Blog Management", icon: FileText },
  { href: "/admin/clients", label: "Client Management", icon: Users },
  { href: "/admin/inquiries", label: "Contact Inquiries", icon: Inbox, badgeKey: "inquiries" as const },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/settings", label: "Website Settings", icon: Settings },
];

export function Sidebar({ email, newInquiries }: { email: string; newInquiries: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  const nav = (
    <nav aria-label="Admin" className="flex h-full flex-col">
      <div className="flex items-center justify-between px-5 pb-6 pt-6">
        <Link href="/admin" className="flex items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/kayra-logo-light.svg" alt="Kayra Digital Solution" className="h-8 w-auto" />
        </Link>
        <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-lg text-white/70 hover:bg-white/10 lg:hidden" aria-label="Close menu">
          <X className="size-5" />
        </button>
      </div>
      <p className="px-5 pb-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/35">Admin panel</p>
      <ul className="flex-1 space-y-0.5 overflow-y-auto px-3">
        {items.map((it) => (
          <li key={it.href}>
            <Link
              href={it.href}
              aria-current={active(it.href) ? "page" : undefined}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/70 transition hover:bg-white/5 hover:text-white aria-[current=page]:bg-white/10 aria-[current=page]:text-white"
            >
              <it.icon aria-hidden className="size-[18px] shrink-0 text-white/50 group-aria-[current=page]:text-red" />
              <span className="flex-1">{it.label}</span>
              {it.badgeKey && newInquiries > 0 && <span className="rounded-full bg-red px-2 py-0.5 text-[0.7rem] font-bold text-white">{newInquiries}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <div className="space-y-1 border-t border-white/10 p-3">
        <a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/60 transition hover:bg-white/5 hover:text-white">
          <ExternalLink aria-hidden className="size-[18px]" /> View website
        </a>
        <form action={signOut}>
          <button type="submit" className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/60 transition hover:bg-red/15 hover:text-white">
            <LogOut aria-hidden className="size-[18px]" /> Logout
          </button>
        </form>
        <p className="truncate px-3 pt-2 text-xs text-white/35" title={email}>
          {email}
        </p>
      </div>
    </nav>
  );

  return (
    <>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-navy/10 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/kayra-logo-dark.svg" alt="Kayra Digital Solution" className="h-7 w-auto" />
        <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="admin-sidebar" className="grid size-10 place-items-center rounded-xl border border-navy/15 text-navy" aria-label="Open menu">
          <Menu className="size-5" />
        </button>
      </div>
      {open && <div className="fixed inset-0 z-40 bg-navy/50 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} aria-hidden />}
      <aside id="admin-sidebar" className={cx("fixed inset-y-0 left-0 z-50 w-[264px] bg-navy transition-transform duration-300 lg:translate-x-0", open ? "translate-x-0" : "-translate-x-full")}>
        {nav}
      </aside>
    </>
  );
}
