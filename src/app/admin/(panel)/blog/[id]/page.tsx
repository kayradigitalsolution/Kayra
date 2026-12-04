import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDateTime } from "@/lib/admin/constants";
import { PageHeader } from "@/components/admin/ui";
import { ConfirmAction } from "@/components/admin/ConfirmAction";
import { PostForm, type PostFormValues } from "../PostForm";
import { deletePost, savePost } from "../actions";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("blog_posts").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Could not load the post: ${error.message}`);
  if (!data) notFound();

  return (
    <>
      <PageHeader
        title={data.title}
        description={`Last updated ${formatDateTime(data.updated_at)}`}
        actions={<ConfirmAction label="Delete post" title={`Delete “${data.title}”?`} description="The article will be permanently removed from the blog." action={deletePost.bind(null, id, true)} />}
      />
      <PostForm action={savePost.bind(null, id)} values={data as PostFormValues} />
    </>
  );
}
