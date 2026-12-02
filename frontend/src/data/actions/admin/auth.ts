"use server";

import { connection } from "next/server";

import { safeNextPath } from "@/lib/staff-routes";
import { createServerClient } from "@/lib/supabase/server";

export type LoginResult = { data: string; error: null } | { data: null; error: string };

/**
 * Staff login (Supabase Auth). Runs on the server so the session cookies are
 * set on the response; the same session then opens /froebel-admin and /admin.
 */
export const loginStaff = async (
  email: string,
  password: string,
  next?: string | null,
): Promise<LoginResult> => {
  if (!email || !password) return { data: null, error: "Email e password sono obbligatori" };

  const supabase = await createServerClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.code === "invalid_credentials") {
      return { data: null, error: "Email o password non corretti" };
    }
    console.error("[staff login]", error);
    return { data: null, error: "Accesso non riuscito. Riprova tra qualche minuto." };
  }

  return { data: safeNextPath(next), error: null };
};

export const getUser = async () => {
  // getClaims() checks the token's expiry against Date.now(). With
  // partialPrefetching, Next prerenders the staff pages with the session
  // cookies available, and reading the clock while prerendering is an error.
  // connection() stops the prerender here, so the check runs at request time.
  await connection();

  const supabase = await createServerClient();

  const { data } = await supabase.auth.getClaims();
  const claims = data?.claims;

  return claims;
};
