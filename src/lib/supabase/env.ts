/**
 * Public Supabase settings. Both values are safe to expose to the browser:
 * the publishable/anon key only grants what Row Level Security allows.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
export const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/** True once the project has been connected to Supabase. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);
