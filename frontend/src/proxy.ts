import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

import { supabaseAuthConfig } from "@/lib/supabase-env";
import {
  PAYLOAD_ADMIN_PATH,
  STAFF_DASHBOARD_PATH,
  STAFF_LOGIN_PATH,
  STAFF_LOGOUT_PATH,
  safeNextPath,
} from "@/lib/staff-routes";

/**
 * Single sign-on for the staff area (/froebel-admin) and Payload (/admin, /api).
 *
 * Supabase Auth is the only login. This proxy:
 *  1. refreshes the Supabase session cookies on every matched request, so
 *     Server Components and Payload's auth strategy always see a valid token;
 *  2. sends logged-out visitors of /froebel-admin/* and /admin/* to
 *     /froebel-admin/login?next=…;
 *  3. replaces Payload's own login/logout screens with ours.
 *
 * It is only a first gate: Payload checks the session again in
 * src/lib/supabase/payload-strategy.ts, and pages check it before showing data.
 */

/** Logout URLs: ours, and the ones Payload's admin panel navigates to. */
const LOGOUT_PATHS = new Set([
  STAFF_LOGOUT_PATH,
  `${PAYLOAD_ADMIN_PATH}/logout`,
  `${PAYLOAD_ADMIN_PATH}/logout-inactivity`,
]);

/** Payload screens for its local (email + password) login, disabled in Users.ts. */
const PAYLOAD_LOCAL_AUTH_VIEWS = ["login", "create-first-user", "forgot", "reset", "verify"].map(
  (view) => `${PAYLOAD_ADMIN_PATH}/${view}`,
);

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const { url, key } = supabaseAuthConfig();

  // Cookies/headers Supabase wants on the response (refreshed or cleared session).
  let cookiesToSet: { name: string; value: string; options: CookieOptions }[] = [];
  let headersToSet: Record<string, string> = {};

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookies, headers) {
        // Also update the request, so whatever runs after the proxy (pages,
        // Payload) reads the refreshed session instead of the stale one.
        for (const { name, value } of cookies) request.cookies.set(name, value);
        cookiesToSet = cookies;
        headersToSet = headers ?? {};
      },
    },
  });

  const withSession = (response: NextResponse) => {
    for (const { name, value, options } of cookiesToSet) {
      response.cookies.set(name, value, options);
    }
    for (const [name, value] of Object.entries(headersToSet)) {
      response.headers.set(name, value);
    }
    return response;
  };
  // Created lazily: NextResponse.next({ request }) must see the updated cookies.
  const passThrough = () => withSession(NextResponse.next({ request }));
  const redirectTo = (target: string) =>
    withSession(NextResponse.redirect(new URL(target, request.url)));

  // ── Logout ────────────────────────────────────────────────────────────────
  if (LOGOUT_PATHS.has(pathname)) {
    // A <Link> pointing here may be prefetched: never log out on a prefetch.
    if (isPrefetch(request)) return new NextResponse(null, { status: 204 });

    await supabase.auth.signOut({ scope: "local" });
    const response = redirectTo(STAFF_LOGIN_PATH);
    // Leftover from Payload's old local login, if any.
    response.cookies.delete("payload-token");
    return response;
  }

  // Must run before any other auth logic: validates the token and refreshes
  // it when expired (writing the new cookies through setAll above).
  const { data } = await supabase.auth.getClaims();
  const isLoggedIn = Boolean(data?.claims?.sub);

  // ── Payload REST/GraphQL API ──────────────────────────────────────────────
  // Only refresh the session here. The API also serves public reads (media…),
  // and Payload decides access itself through its auth strategy.
  if (pathname.startsWith("/api/") || pathname === "/api") return passThrough();

  // ── Login page ────────────────────────────────────────────────────────────
  if (pathname === STAFF_LOGIN_PATH) {
    if (!isLoggedIn) return passThrough();
    return redirectTo(safeNextPath(request.nextUrl.searchParams.get("next")));
  }

  // ── Everything else in /froebel-admin/* and /admin/* needs a session ──────
  if (!isLoggedIn) {
    const loginURL = new URL(STAFF_LOGIN_PATH, request.url);
    loginURL.searchParams.set("next", `${pathname}${search}`);
    return withSession(NextResponse.redirect(loginURL));
  }

  // Logged in, but Payload wants to show its own login/first-user/reset
  // screens: that happens when the Supabase user has no Payload account.
  if (
    PAYLOAD_LOCAL_AUTH_VIEWS.some((view) => pathname === view || pathname.startsWith(`${view}/`))
  ) {
    return redirectTo(`${STAFF_DASHBOARD_PATH}?cms=no-access`);
  }

  return passThrough();
}

function isPrefetch(request: NextRequest): boolean {
  const { headers } = request;
  return (
    headers.has("next-router-prefetch") ||
    headers.get("purpose") === "prefetch" ||
    (headers.get("sec-purpose") ?? "").includes("prefetch")
  );
}

export const config = {
  matcher: ["/froebel-admin/:path*", "/admin/:path*", "/api/:path*"],
};
