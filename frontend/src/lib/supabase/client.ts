import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@/types/supabase/database.generated";

/**
 * Supabase client for Client Components ("use client").
 *
 * Uses the publishable key, so it acts as `anon` (visitors) or as the logged-in
 * Supabase Auth user. See docs/database.md § 5 for what each role may do.
 * createBrowserClient reuses a single instance in the browser, so calling this
 * in several components is fine.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (see .env.example).",
    );
  }

  return createBrowserClient<Database>(url, key);
}
