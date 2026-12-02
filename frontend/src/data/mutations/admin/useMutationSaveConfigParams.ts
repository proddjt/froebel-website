import { useMutation as useTanstackMutation, useQueryClient } from "@tanstack/react-query";

import { saveConfigParams, type ConfigParamsValues } from "@/data/actions/admin/params";
import { CONFIG_PARAMS_QUERY_KEY } from "@/data/queries/admin/useQueryConfigParams";
import { useMutation } from "@/lib/tanstack/useMutation";

type SaveConfigParamsVariables = { id: number | null; values: ConfigParamsValues };

export default function useMutationSaveConfigParams() {
  const queryClient = useQueryClient();

  const mutationFn = useMutation(
    ({ id, values }: SaveConfigParamsVariables) => saveConfigParams(id, values),
    { successMessage: "Parametri salvati" },
  );

  return useTanstackMutation({
    mutationFn,
    onSuccess: (saved) => {
      if (saved) queryClient.setQueryData(CONFIG_PARAMS_QUERY_KEY, { params: saved });
    },
  });
}
