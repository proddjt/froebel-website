import { createServerClient as createSupabaseServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

import type { Database } from "@/types/supabase/database.generated";

/**
 * Supabase client for Server Components, Server Actions and Route Handlers.
 *
 * Uses the publishable key plus the request's auth cookies, so it acts as `anon`
 * or as the logged-in Supabase Auth user (never `service_role`). Create a new
 * client per request: don't store it in a module-level variable.
 *
 * Reading cookies makes the caller dynamic: with `cacheComponents` on, render
 * the component that uses it inside <Suspense>.
 */
export async function createServerClient() {
  // Read cookies first: during prerendering this suspends the caller (it's
  // request-time data), so nothing below runs at build time and the build
  // doesn't need the Supabase env vars.
  const cookieStore = await cookies();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (see .env.example).",
    );
  }

  return createSupabaseServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Called from a Server Component, where cookies are read-only. Safe to
          // ignore as long as something else (e.g. proxy.ts) refreshes sessions.
        }
      },
    },
  });
}
