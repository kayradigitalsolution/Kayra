import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { PageHeader } from "@/components/admin/ui";
import { PostForm } from "../PostForm";
import { savePost } from "../actions";

export const metadata: Metadata = { title: "New post" };

export default async function NewPostPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="New blog post" description="Save a draft, preview it, then publish when ready." />
      <PostForm action={savePost.bind(null, null)} />
    </>
  );
}
