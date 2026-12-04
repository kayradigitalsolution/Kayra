import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Pencil, Plus, Star } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateShort, labelFor, PAGE_SIZE, projectCategories, publishStatuses } from "@/lib/admin/constants";
import { pageFrom, sanitizeSearch } from "@/lib/admin/form";
import { Badge, btn, Card, cx, EmptyState, PageHeader, Table, td, th } from "@/components/admin/ui";
import { Filters } from "@/components/admin/Filters";
import { Pagination } from "@/components/admin/Pagination";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { QuickAction } from "@/components/admin/QuickAction";
import { deleteProject, setProjectFeatured, setProjectStatus } from "./actions";

export const metadata: Metadata = { title: "Portfolio" };

type Row = { id: string; name: string; slug: string; client_name: string | null; category: string; status: string; is_featured: boolean; featured_image_url: string | null; completed_on: string | null; updated_at: string };
type SP = { q?: string; category?: string; status?: string; page?: string };

export default async function PortfolioAdminPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = pageFrom(sp.page);
  const q = sanitizeSearch(sp.q);

  let query = supabase
    .from("projects")
    .select("id,name,slug,client_name,category,status,is_featured,featured_image_url,completed_on,updated_at", { count: "exact" })
    .order("updated_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (q) query = query.or(`name.ilike.%${q}%,client_name.ilike.%${q}%`);
  if (sp.category && (projectCategories as readonly string[]).includes(sp.category)) query = query.eq("category", sp.category);
  if (sp.status === "draft" || sp.status === "published") query = query.eq("status", sp.status);
  const { data, count, error } = await query;
  if (error) throw new Error(`Could not load projects: ${error.message}`);
  const rows = (data ?? []) as Row[];

  return (
    <>
      <PageHeader
        title="Portfolio"
        description="Published projects appear automatically on the public portfolio page."
        actions={
          <Link href="/admin/portfolio/new" className={cx(btn.base, btn.primary)}>
            <Plus className="size-4" /> Add project
          </Link>
        }
      />
      <Card>
        <Filters
          searchPlaceholder="Search by project or client name…"
          filters={[
            { type: "select", name: "category", label: "Category", options: projectCategories.map((c) => ({ value: c, label: c })) },
            { type: "select", name: "status", label: "Status", options: publishStatuses },
          ]}
        />
        {rows.length === 0 ? (
          <EmptyState
            title={q || sp.category || sp.status ? "No projects match your filters" : "No projects yet"}
            text={q || sp.category || sp.status ? "Try a different search or clear the filters." : "Add your first website project to show it on the portfolio page."}
            action={!q && !sp.category && !sp.status ? <Link href="/admin/portfolio/new" className={cx(btn.base, btn.primary)}><Plus className="size-4" /> Add project</Link> : undefined}
          />
        ) : (
          <Table>
            <thead>
              <tr>
                <th className={th}>Project</th>
                <th className={th}>Category</th>
                <th className={th}>Status</th>
                <th className={th}>Featured</th>
                <th className={th}>Completed</th>
                <th className={`${th} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const s = labelFor(publishStatuses, p.status);
                return (
                  <tr key={p.id} className="hover:bg-offwhite/50">
                    <td className={td}>
                      <Link href={`/admin/portfolio/${p.id}`} className="flex items-center gap-3">
                        <span className="block h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-offwhite">
                          {p.featured_image_url && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.featured_image_url} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-navy hover:text-red">{p.name}</span>
                          <span className="block truncate text-xs text-muted">{p.client_name || "—"}</span>
                        </span>
                      </Link>
                    </td>
                    <td className={`${td} text-muted`}>{p.category}</td>
                    <td className={td}>
                      <QuickAction
                        title={p.status === "published" ? "Unpublish" : "Publish"}
                        action={setProjectStatus.bind(null, p.id, p.status === "published" ? "draft" : "published")}
                      >
                        <Badge tone={s.tone}>{s.label}</Badge>
                      </QuickAction>
                    </td>
                    <td className={td}>
                      <QuickAction title={p.is_featured ? "Remove from featured" : "Mark as featured"} action={setProjectFeatured.bind(null, p.id, !p.is_featured)}>
                        <Star className={cx("size-5", p.is_featured ? "fill-amber-400 text-amber-400" : "text-navy/25 hover:text-amber-400")} />
                      </QuickAction>
                    </td>
                    <td className={`${td} text-muted`}>{formatDateShort(p.completed_on)}</td>
                    <td className={`${td}`}>
                      <div className="flex items-center justify-end gap-1">
                        <a href={`/api/preview?type=project&slug=${p.slug}`} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-offwhite hover:text-navy" title="Preview" aria-label="Preview">
                          <Eye className="size-4" />
                        </a>
                        <Link href={`/admin/portfolio/${p.id}`} className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-offwhite hover:text-navy" title="Edit" aria-label="Edit">
                          <Pencil className="size-4" />
                        </Link>
                        <ConfirmAction iconOnly title={`Delete “${p.name}”?`} description="The project will be removed from the website. Uploaded images stay in the Media Library." action={deleteProject.bind(null, p.id, false)} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
        <Pagination page={page} total={count ?? 0} basePath="/admin/portfolio" params={sp} />
      </Card>
      <p className="mt-3 text-xs text-muted">Tip: click a status badge to publish or unpublish, and the star to feature a project on the homepage.</p>
    </>
  );
}
