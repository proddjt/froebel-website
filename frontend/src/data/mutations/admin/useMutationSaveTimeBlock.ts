import { useMutation as useTanstackMutation, useQueryClient } from "@tanstack/react-query";

import { saveTimeBlock } from "@/data/actions/admin/unavailability";
import { UNAVAILABLE_DAYS_QUERY_KEY } from "@/data/queries/admin/useQueryUnavailableDays";
import { useMutation } from "@/lib/tanstack/useMutation";

type SaveTimeBlockVariables = Parameters<typeof saveTimeBlock>[0];

export default function useMutationSaveTimeBlock() {
  const queryClient = useQueryClient();

  const mutationFn = useMutation((variables: SaveTimeBlockVariables) => saveTimeBlock(variables), {
    successMessage: "Orari non disponibili salvati",
  });

  return useTanstackMutation({
    mutationFn,
    // Also on error: a failed save may have applied part of its changes.
    onSettled: () => queryClient.invalidateQueries({ queryKey: UNAVAILABLE_DAYS_QUERY_KEY }),
  });
}
