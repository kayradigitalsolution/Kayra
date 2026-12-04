import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import type { MediaItem } from "@/lib/admin/upload";
import { pageFrom, sanitizeSearch } from "@/lib/admin/form";
import { Card, EmptyState, PageHeader } from "@/components/admin/ui";
import { Filters } from "@/components/admin/Filters";
import { Pagination } from "@/components/admin/Pagination";
import { MediaUploader } from "./MediaUploader";
import { MediaCard } from "./MediaCard";

export const metadata: Metadata = { title: "Media library" };

const PER_PAGE = 24;
const folders = [
  { value: "library", label: "Library uploads" },
  { value: "portfolio", label: "Portfolio" },
  { value: "blog", label: "Blog" },
];

type SP = { q?: string; folder?: string; type?: string; page?: string };

export default async function MediaPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const page = pageFrom(sp.page);
  const q = sanitizeSearch(sp.q);

  let query = supabase
    .from("media")
    .select("id,url,path,file_name,mime_type,size_bytes,alt,folder,created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * PER_PAGE, page * PER_PAGE - 1);
  if (q) query = query.or(`file_name.ilike.%${q}%,alt.ilike.%${q}%`);
  if (sp.folder && folders.some((f) => f.value === sp.folder)) query = query.eq("folder", sp.folder);
  if (sp.type === "image") query = query.like("mime_type", "image/%");
  if (sp.type === "pdf") query = query.eq("mime_type", "application/pdf");
  const { data, count, error } = await query;
  if (error) throw new Error(`Could not load media: ${error.message}`);
  const items = (data ?? []) as MediaItem[];
  const filtered = Boolean(q || sp.folder || sp.type);

  return (
    <>
      <PageHeader title="Media Library" description="All images and files uploaded for projects, blog posts and the website." />
      <Card>
        <MediaUploader />
        <Filters
          searchPlaceholder="Search by file name or alt text…"
          filters={[
            { type: "select", name: "folder", label: "Folder", options: folders },
            { type: "select", name: "type", label: "Type", options: [{ value: "image", label: "Images" }, { value: "pdf", label: "PDF" }] },
          ]}
        />
        {items.length === 0 ? (
          <EmptyState title={filtered ? "No files match your filters" : "No files yet"} text={filtered ? "Try a different search or clear the filters." : "Upload images here, or add them while editing a project or blog post."} />
        ) : (
          <ul className="grid grid-cols-2 gap-4 p-4 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            {items.map((m) => (
              <MediaCard key={m.id} item={m} />
            ))}
          </ul>
        )}
        <Pagination page={page} total={count ?? 0} pageSize={PER_PAGE} basePath="/admin/media" params={sp} />
      </Card>
    </>
  );
}
