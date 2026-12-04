import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";

/** Admin-only: turn on preview mode and open a draft project or post on the public site. */
export async function GET(request: Request) {
  await requireAdmin();
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const slug = searchParams.get("slug") ?? "";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || (type !== "project" && type !== "post")) {
    return new Response("Invalid preview request", { status: 400 });
  }
  (await draftMode()).enable();
  redirect(type === "project" ? `/portfolio/${slug}` : `/blog/${slug}`);
}
