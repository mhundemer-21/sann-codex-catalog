import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn("Sann Codex client requires VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY for checkout, download, and notify flows.");
}

export const supabase = createClient(SUPABASE_URL ?? "https://example.supabase.co", SUPABASE_ANON_KEY ?? "missing-anon-key", {
  auth: { persistSession: false, autoRefreshToken: false },
});
