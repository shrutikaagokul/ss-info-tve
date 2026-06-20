import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-url.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

// Standard client for public operations (if any)
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Returns a Supabase client authenticated with the service role key.
 * This client bypasses Row Level Security (RLS) and is intended for server-side API routes.
 */
export const getSupabaseAdmin = () => {
  if (!supabaseServiceRoleKey) {
    console.warn("SUPABASE_SERVICE_ROLE_KEY is not defined in environment variables. Falling back to anonymous client.");
    return supabase;
  }
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};
