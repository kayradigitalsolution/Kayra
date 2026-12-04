import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;

  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getClaims();
    if (data?.claims?.sub) {
      const { data: isAdmin } = await supabase.rpc("is_admin");
      if (isAdmin) redirect("/admin");
    }
  }

  return (
    <main className="grain relative grid min-h-svh place-items-center overflow-hidden bg-navy px-4 py-12">
      <div aria-hidden className="absolute inset-0 grid-lines" />
      <div aria-hidden className="blob -right-40 -top-40 size-[520px] bg-red/30" />
      <div className="relative w-full max-w-md">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/kayra-logo-light.svg" alt="Kayra Digital Solution" className="mx-auto mb-8 h-10 w-auto" />
        <div className="rounded-3xl bg-white p-8 shadow-2xl shadow-navy-900/40">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-navy">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted">Authorised Kayra team members only.</p>
          {isSupabaseConfigured ? (
            <LoginForm next={next} notAuthorized={error === "not_authorized"} />
          ) : (
            <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Supabase is not connected yet.</p>
              <p className="mt-1">
                Set <code>NEXT_PUBLIC_SUPABASE_URL</code>, <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code>, run the database migrations, then create an admin user. See <code>ADMIN_SETUP.md</code> in the repository.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
