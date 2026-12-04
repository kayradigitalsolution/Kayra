import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateShort, labelFor, leadStatuses, publishStatuses, todayIST } from "@/lib/admin/constants";
import { Badge, btn, Card, cx, EmptyState, PageHeader, StatCard } from "@/components/admin/ui";
import { LeadStatusChart, MonthlyLeadsChart } from "@/components/admin/Charts";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const { supabase } = await requireAdmin();
  const today = todayIST();
  const head = { count: "exact" as const, head: true };

  const [projects, leads, newLeads, followUps, converted, posts, clients, statusRes, monthlyRes, recentLeads, recentProjects] = await Promise.all([
    supabase.from("projects").select("id", head),
    supabase.from("leads").select("id", head),
    supabase.from("leads").select("id", head).eq("status", "new"),
    supabase.from("leads").select("id", head).lte("follow_up_date", today).not("status", "in", "(converted,lost)"),
    supabase.from("leads").select("id", head).eq("status", "converted"),
    supabase.from("blog_posts").select("id", head),
    supabase.from("clients").select("id", head),
    supabase.rpc("lead_status_counts"),
    supabase.rpc("lead_monthly_counts", { p_months: 6 }),
    supabase.from("leads").select("id,full_name,business_name,service,status,created_at").order("created_at", { ascending: false }).limit(6),
    supabase.from("projects").select("id,name,category,status,updated_at").order("updated_at", { ascending: false }).limit(5),
  ]);

  const failed = [projects, leads, newLeads, followUps, converted, posts, clients, statusRes, monthlyRes, recentLeads, recentProjects].find((r) => r.error);
  if (failed?.error) throw new Error(`Could not load dashboard data: ${failed.error.message}`);

  const statusCounts = Object.fromEntries(((statusRes.data ?? []) as { status: string; total: number }[]).map((r) => [r.status, Number(r.total)]));
  const months = ((monthlyRes.data ?? []) as { month: string; total: number }[]).map((m) => ({ month: m.month, total: Number(m.total) }));
  const rl = (recentLeads.data ?? []) as { id: string; full_name: string; business_name: string | null; service: string | null; status: string; created_at: string }[];
  const rp = (recentProjects.data ?? []) as { id: string; name: string; category: string; status: string; updated_at: string }[];

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="An overview of your website content and sales pipeline."
        actions={
          <>
            <Link href="/admin/leads/new" className={cx(btn.base, btn.ghost)}>
              <Plus className="size-4" /> Add lead
            </Link>
            <Link href="/admin/portfolio/new" className={cx(btn.base, btn.primary)}>
              <Plus className="size-4" /> Add project
            </Link>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard accent label="Total leads" value={leads.count ?? 0} href="/admin/leads" />
        <StatCard label="New leads" value={newLeads.count ?? 0} hint="Not yet contacted" href="/admin/leads?status=new" />
        <StatCard label="Follow-ups due" value={followUps.count ?? 0} hint="Due today or overdue" href="/admin/leads?due=1" />
        <StatCard label="Converted leads" value={converted.count ?? 0} href="/admin/leads?status=converted" />
        <StatCard label="Total projects" value={projects.count ?? 0} href="/admin/portfolio" />
        <StatCard label="Blog posts" value={posts.count ?? 0} href="/admin/blog" />
        <StatCard label="Clients" value={clients.count ?? 0} href="/admin/clients" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Leads by status">
          <div className="p-5">
            <LeadStatusChart counts={statusCounts} />
          </div>
        </Card>
        <Card title="New leads per month">
          <div className="p-5">
            <MonthlyLeadsChart months={months} />
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-5">
        <Card
          className="lg:col-span-3"
          title="Recent leads"
          action={
            <Link href="/admin/leads" className="inline-flex items-center gap-1 text-sm font-semibold text-red">
              View all <ArrowRight className="size-4" />
            </Link>
          }
        >
          {rl.length === 0 ? (
            <EmptyState title="No leads yet" text="Website enquiries will appear here automatically." />
          ) : (
            <ul className="divide-y divide-navy/5">
              {rl.map((l) => {
                const s = labelFor(leadStatuses, l.status);
                return (
                  <li key={l.id}>
                    <Link href={`/admin/leads/${l.id}`} className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-offwhite/60">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-navy">{l.full_name}</p>
                        <p className="truncate text-xs text-muted">
                          {[l.business_name, l.service].filter(Boolean).join(" · ") || "—"}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden text-xs text-muted sm:inline">{formatDateShort(l.created_at)}</span>
                        <Badge tone={s.tone}>{s.label}</Badge>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
        <Card
          className="lg:col-span-2"
          title="Recent projects"
          action={
            <Link href="/admin/portfolio" className="inline-flex items-center gap-1 text-sm font-semibold text-red">
              View all <ArrowRight className="size-4" />
            </Link>
          }
        >
          {rp.length === 0 ? (
            <EmptyState title="No projects yet" action={<Link href="/admin/portfolio/new" className={cx(btn.base, btn.primary)}>Add your first project</Link>} />
          ) : (
            <ul className="divide-y divide-navy/5">
              {rp.map((p) => {
                const s = labelFor(publishStatuses, p.status);
                return (
                  <li key={p.id}>
                    <Link href={`/admin/portfolio/${p.id}`} className="flex items-center justify-between gap-4 px-5 py-3.5 transition hover:bg-offwhite/60">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-navy">{p.name}</p>
                        <p className="text-xs text-muted">{p.category}</p>
                      </div>
                      <Badge tone={s.tone}>{s.label}</Badge>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </>
  );
}
