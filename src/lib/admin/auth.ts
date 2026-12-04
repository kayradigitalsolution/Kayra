import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/**
 * Verifies the request comes from a signed-in administrator. Call at the top of
 * every admin page, route handler and server action. Returns a Supabase client
 * acting as that admin, so Row Level Security still guards every query.
 */
export const requireAdmin = cache(async () => {
  // Admin pages are always rendered per request, never prerendered at build time.
  await connection();
  if (!isSupabaseConfigured) redirect("/admin/login");
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId) redirect("/admin/login");

  const { data: isAdmin, error: adminError } = await supabase.rpc("is_admin");
  if (adminError) throw new Error(`Could not verify admin access: ${adminError.message}`);
  if (!isAdmin) redirect("/admin/login?error=not_authorized");

  return { supabase, userId, email: (data.claims.email as string | undefined) ?? "" };
});

/** For server actions: same check, but returns an error instead of redirecting. */
export async function getAdminOrNull() {
  if (!isSupabaseConfigured) return null;
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) return null;
  const { data: isAdmin } = await supabase.rpc("is_admin");
  return isAdmin ? { supabase, userId: data.claims.sub as string } : null;
}
