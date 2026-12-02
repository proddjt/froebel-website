import { useMutation as useTanstackMutation, useQueryClient } from "@tanstack/react-query";

import { deleteUnavailableDays } from "@/data/actions/admin/unavailability";
import { UNAVAILABLE_DAYS_QUERY_KEY } from "@/data/queries/admin/useQueryUnavailableDays";
import { useMutation } from "@/lib/tanstack/useMutation";

export default function useMutationDeleteUnavailableDays() {
  const queryClient = useQueryClient();

  const mutationFn = useMutation((ids: number[]) => deleteUnavailableDays(ids), {
    successMessage: "Eliminato",
  });

  return useTanstackMutation({
    mutationFn,
    onSettled: () => queryClient.invalidateQueries({ queryKey: UNAVAILABLE_DAYS_QUERY_KEY }),
  });
}
