/**
 * Routes of the staff area and the rules for moving between them.
 *
 * Staff log in once at /froebel-admin/login (Supabase Auth). The same session
 * opens the staff dashboard (/froebel-admin) and Payload's admin panel (/admin):
 * see src/proxy.ts and src/lib/supabase/payload-strategy.ts.
 *
 * Kept free of server-only imports so proxy.ts, Server Actions and Client
 * Components can all use it.
 */

export const STAFF_DASHBOARD_PATH = "/froebel-admin";
export const STAFF_LOGIN_PATH = "/froebel-admin/login";
export const STAFF_LOGOUT_PATH = "/froebel-admin/logout";
export const PAYLOAD_ADMIN_PATH = "/admin";

/**
 * Where to send someone after login. Only paths inside the staff area or the
 * Payload admin are allowed, so `?next=` can't be used as an open redirect.
 */
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string" || !next.startsWith("/") || next.startsWith("//")) {
    return STAFF_DASHBOARD_PATH;
  }
  // Backslashes are treated as slashes by browsers ("/\evil.com").
  if (next.includes("\\")) return STAFF_DASHBOARD_PATH;

  const pathname = next.split(/[?#]/, 1)[0];
  const allowed = [STAFF_DASHBOARD_PATH, PAYLOAD_ADMIN_PATH].some(
    (base) => pathname === base || pathname.startsWith(`${base}/`),
  );
  const isAuthPage = [
    STAFF_LOGIN_PATH,
    STAFF_LOGOUT_PATH,
    `${PAYLOAD_ADMIN_PATH}/login`,
    `${PAYLOAD_ADMIN_PATH}/logout`,
    `${PAYLOAD_ADMIN_PATH}/logout-inactivity`,
  ].includes(pathname);

  return allowed && !isAuthPage ? next : STAFF_DASHBOARD_PATH;
}
