import type { CollectionConfig } from "payload";

import { supabaseStrategy } from "../lib/supabase/payload-strategy";

/**
 * Admin panel accounts. Login happens only through Supabase Auth at
 * /froebel-admin/login: a Payload user is linked to the Supabase user with the
 * same email (see src/lib/supabase/payload-strategy.ts).
 */
export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "email",
    description:
      "Gli accessi si gestiscono in Supabase (Authentication → Users). L'email deve coincidere con quella dell'utente Supabase.",
    group: "Configurazione generale",
  },
  auth: {
    // No Payload passwords: Payload's own login, reset and first-user screens
    // are off. `enableFields` keeps the auth columns, so the database schema
    // doesn't change.
    disableLocalStrategy: { enableFields: true },
    strategies: [supabaseStrategy],
  },
  fields: [
    // Email added by default
  ],
};
