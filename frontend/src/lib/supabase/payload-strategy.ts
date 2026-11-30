import { createServerClient, parseCookieHeader, serializeCookieHeader } from "@supabase/ssr";
import type { AuthStrategy, Payload } from "payload";

import type { User } from "../../payload-types";
import { supabaseAuthConfig } from "../supabase-env";

/**
 * Lets Payload trust the Supabase Auth session, so staff log in once at
 * /froebel-admin/login and are already logged in at /admin.
 *
 * On every admin/API request Payload runs this strategy: it reads the Supabase
 * auth cookies from the request, verifies the token, and returns the Payload
 * user with the same email. Payload's own email + password login is disabled
 * (src/collections/Users.ts).
 *
 * Relative imports on purpose: the Payload CLI (migrate, generate:types) loads
 * this file outside Next.js.
 */

/**
 * Create the Payload user on first visit when a Supabase user has none.
 * Sign-ups are off in Supabase (docs/database.md § 6), so every Supabase Auth
 * user is staff. Set to false to give CMS access only to users created by hand
 * in Payload (Users → Create, same email as in Supabase).
 */
const AUTO_CREATE_PAYLOAD_USERS = true;

export const supabaseStrategy: AuthStrategy = {
  name: "supabase",
  authenticate: async ({ headers, payload, canSetHeaders }) => {
    const cookieHeader = headers.get("cookie");
    // TEMP debug: remove once CMS access works.
    console.log(
      "[supabase strategy] cookie names",
      cookieHeader?.split(";").map((c) => c.split("=")[0].trim()),
    );
    if (!cookieHeader) return { user: null };

    const { url, key } = supabaseAuthConfig();
    const responseHeaders = new Headers();

    const supabase = createServerClient(url, key, {
      cookies: {
        getAll() {
          return parseCookieHeader(cookieHeader);
        },
        setAll(cookies) {
          // proxy.ts normally refreshes the session before Payload runs; this
          // only matters for requests it doesn't cover.
          if (!canSetHeaders) return;
          for (const { name, value, options } of cookies) {
            responseHeaders.append("Set-Cookie", serializeCookieHeader(name, value, options));
          }
        },
      },
    });

    const { data, error } = await supabase.auth.getClaims();
    const email = data?.claims?.email?.toLowerCase();
    // TEMP debug: remove once CMS access works.
    console.log("[supabase strategy] claims", { error, email, hasClaims: Boolean(data?.claims) });
    if (error || !email) return { user: null };

    const user = await findPayloadUser(payload, email);
    // TEMP debug: remove once CMS access works.
    console.log("[supabase strategy] payload user", user && { id: user.id, email: user.email });
    if (!user) return { user: null };

    return {
      user: { ...user, collection: "users", _strategy: "supabase" },
      responseHeaders,
    };
  },
};

async function findPayloadUser(payload: Payload, email: string): Promise<User | null> {
  const find = async () => {
    const { docs } = await payload.find({
      collection: "users",
      where: { email: { equals: email } },
      limit: 1,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    });
    return docs[0] ?? null;
  };

  const existing = await find();
  if (existing || !AUTO_CREATE_PAYLOAD_USERS) return existing;

  try {
    return await payload.create({
      collection: "users",
      data: { email },
      overrideAccess: true,
    });
  } catch (err) {
    // Two requests may race to create the same user: the email is unique, so
    // the loser fails here and the winner's row is returned instead.
    const created = await find();
    if (created) return created;
    payload.logger.error({ err, email }, "Could not create Payload user for Supabase user");
    return null;
  }
}
