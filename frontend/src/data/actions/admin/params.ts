"use server";

import { createServerClient } from "@/lib/supabase/server";
import type { ConfigParams } from "@/types/supabase/database.generated";

/** Editable columns of `config_params` (everything but `id` and `created_at`). */
export type ConfigParamsValues = Omit<ConfigParams, "id" | "created_at">;

/** `config_params` is meant to hold a single row: returns it, or null if none exists yet. */
export const getConfigParams = async () => {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .schema("froebel_booking")
    .from("config_params")
    .select("*")
    .order("id", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data, error: null };
};

/** Updates the row `id`, or creates the single row when `id` is null. */
export const saveConfigParams = async (id: number | null, values: ConfigParamsValues) => {
  const supabase = await createServerClient();
  const table = supabase.schema("froebel_booking").from("config_params");

  const { data, error } =
    id === null
      ? await table.insert(values).select().single()
      : await table.update(values).eq("id", id).select().single();

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data, error: null };
};
