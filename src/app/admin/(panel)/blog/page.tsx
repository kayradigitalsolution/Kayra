import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Pencil, Plus } from "lucide-react";
import { requireAdmin } from "@/lib/admin/auth";
import { blogCategories, formatDateShort, labelFor, PAGE_SIZE, publishStatuses } from "@/lib/admin/constants";
import { pageFrom, sanitizeSearch } from "@/lib/admin/form";
import { Badge, btn, Card, cx, EmptyState, PageHeader, Table, td, th } from "@/components/admin/ui";
import { Filters } from "@/components/admin/Filters";
import { Pagination } from "@/components/admin/Pagination";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { QuickAction } from "@/components/admin/QuickAction";
import { deletePost, setPostStatus } from "./actions";

export const metadata: Metadata = { title: "Blog" };

type Row = { id: string; title: string; slug: string; category: string; status: string; author: string; cover_url: string | null; published_at: string | null; updated_at: string };
type SP = { q?: string; category?: string; status?: string; page?: string };

export default async function BlogAdminPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = pageFrom(sp.page);
  const q = sanitizeSearch(sp.q);

  let query = supabase
    .from("blog_posts")
    .select("id,title,slug,category,status,author,cover_url,published_at,updated_at", { count: "exact" })
    .order("updated_at", { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);
  if (q) query = query.or(`title.ilike.%${q}%,slug.ilike.%${q}%`);
  if (sp.category && (blogCategories as readonly string[]).includes(sp.category)) query = query.eq("category", sp.category);
  if (sp.status === "draft" || sp.status === "published") query = query.eq("status", sp.status);
  const { data, count, error } = await query;
  if (error) throw new Error(`Could not load posts: ${error.message}`);
  const rows = (data ?? []) as Row[];
  const filtered = Boolean(q || sp.category || sp.status);
  const now = Date.now();

  return (
    <>
      <PageHeader
        title="Blog"
        description="Published articles appear automatically on the public blog."
        actions={
          <Link href="/admin/blog/new" className={cx(btn.base, btn.primary)}>
            <Plus className="size-4" /> New post
          </Link>
        }
      />
      <Card>
        <Filters
          searchPlaceholder="Search by title…"
          filters={[
            { type: "select", name: "category", label: "Category", options: blogCategories.map((c) => ({ value: c, label: c })) },
            { type: "select", name: "status", label: "Status", options: publishStatuses },
          ]}
        />
        {rows.length === 0 ? (
          <EmptyState
            title={filtered ? "No posts match your filters" : "No blog posts yet"}
            text={filtered ? "Try a different search or clear the filters." : "Write your first article to share expertise with visitors."}
            action={!filtered ? <Link href="/admin/blog/new" className={cx(btn.base, btn.primary)}><Plus className="size-4" /> New post</Link> : undefined}
          />
        ) : (
          <Table>
            <thead>
              <tr>
                <th className={th}>Article</th>
                <th className={th}>Category</th>
                <th className={th}>Status</th>
                <th className={th}>Published</th>
                <th className={`${th} text-right`}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const s = labelFor(publishStatuses, p.status);
                const scheduled = p.status === "published" && p.published_at && Date.parse(p.published_at) > now;
                return (
                  <tr key={p.id} className="hover:bg-offwhite/50">
                    <td className={td}>
                      <Link href={`/admin/blog/${p.id}`} className="flex items-center gap-3">
                        <span className="block h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-offwhite">
                          {p.cover_url && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={p.cover_url} alt="" className="h-full w-full object-cover" loading="lazy" />
                          )}
                        </span>
                        <span className="min-w-0">
                          <span className="block max-w-md truncate font-semibold text-navy hover:text-red">{p.title}</span>
                          <span className="block truncate text-xs text-muted">By {p.author}</span>
                        </span>
                      </Link>
                    </td>
                    <td className={`${td} text-muted`}>{p.category}</td>
                    <td className={td}>
                      <QuickAction title={p.status === "published" ? "Unpublish" : "Publish"} action={setPostStatus.bind(null, p.id, p.status === "published" ? "draft" : "published")}>
                        <Badge tone={scheduled ? "amber" : s.tone}>{scheduled ? "Scheduled" : s.label}</Badge>
                      </QuickAction>
                    </td>
                    <td className={`${td} whitespace-nowrap text-muted`}>{p.published_at ? formatDateShort(p.published_at) : "—"}</td>
                    <td className={td}>
                      <div className="flex items-center justify-end gap-1">
                        <a href={`/api/preview?type=post&slug=${p.slug}`} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-offwhite hover:text-navy" title="Preview" aria-label="Preview">
                          <Eye className="size-4" />
                        </a>
                        <Link href={`/admin/blog/${p.id}`} className="grid size-9 place-items-center rounded-lg text-muted transition hover:bg-offwhite hover:text-navy" title="Edit" aria-label="Edit">
                          <Pencil className="size-4" />
                        </Link>
                        <ConfirmAction iconOnly title={`Delete “${p.title}”?`} description="The article will be permanently removed from the blog." action={deletePost.bind(null, p.id, false)} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
        <Pagination page={page} total={count ?? 0} basePath="/admin/blog" params={sp} />
      </Card>
      <p className="mt-3 text-xs text-muted">Tip: click a status badge to publish or unpublish a post.</p>
    </>
  );
}
