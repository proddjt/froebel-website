import { getConfigParams } from "@/data/actions/admin/params";
import { useQuery } from "@/lib/tanstack/useQuery";
import type { ConfigParams } from "@/types/supabase/database.generated";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";

const CONFIG_PARAMS_QUERY_KEY = ["config-params"];

/**
 * Data is `{ params }`, where `params` is null when no row exists yet. The whole
 * data is null when loading failed (the error is already shown as a notification),
 * so the two cases stay distinct.
 */
function useQueryConfigParams() {
  const queryFn = useQuery<{ params: ConfigParams | null }>(async () => {
    const { data, error } = await getConfigParams();
    return error ? { data: null, error } : { data: { params: data }, error: null };
  });

  return tanstackUseQuery({ queryKey: CONFIG_PARAMS_QUERY_KEY, queryFn });
}

export { CONFIG_PARAMS_QUERY_KEY, useQueryConfigParams };
