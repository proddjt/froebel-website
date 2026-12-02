import { useMutation as useTanstackMutation, useQueryClient } from "@tanstack/react-query";

import { saveClosure } from "@/data/actions/admin/unavailability";
import { UNAVAILABLE_DAYS_QUERY_KEY } from "@/data/queries/admin/useQueryUnavailableDays";
import { useMutation } from "@/lib/tanstack/useMutation";

type SaveClosureVariables = Parameters<typeof saveClosure>[0];

export default function useMutationSaveClosure() {
  const queryClient = useQueryClient();

  const mutationFn = useMutation((variables: SaveClosureVariables) => saveClosure(variables), {
    successMessage: "Chiusura salvata",
  });

  return useTanstackMutation({
    mutationFn,
    // Also on error: a failed save may have applied part of its changes.
    onSettled: () => queryClient.invalidateQueries({ queryKey: UNAVAILABLE_DAYS_QUERY_KEY }),
  });
}
