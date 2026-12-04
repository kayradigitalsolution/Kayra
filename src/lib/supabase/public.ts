import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseAnonKey, supabaseUrl } from "./env";

/** Cache tags used by the public website. Admin saves call updateTag() with these. */
export const TAGS = {
  projects: "projects",
  posts: "posts",
  settings: "settings",
} as const;

/**
 * Anonymous, cookie-free client for public pages. Responses are cached by
 * Next.js under the given tags so public pages stay fast; admin changes
 * invalidate them immediately, and the hourly revalidate is a safety net
 * (e.g. for blog posts scheduled in the future).
 */
export function createPublicClient(tags: string[]) {
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: {
      fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 3600, tags } }),
    },
  });
}
