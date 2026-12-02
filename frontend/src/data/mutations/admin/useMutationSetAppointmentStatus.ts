import { useMutation as useTanstackMutation, useQueryClient } from "@tanstack/react-query";

import { setAppointmentStatus } from "@/data/actions/admin/requests";
import { DENIED_APPOINTMENTS_QUERY_KEY } from "@/data/queries/admin/useQueryDeniedAppointments";
import { PENDING_APPOINTMENTS_QUERY_KEY } from "@/data/queries/admin/useQueryPendingAppointments";
import { showConfirm } from "@/lib/mantine/notifications";
import { useMutation } from "@/lib/tanstack/useMutation";

type SetAppointmentStatusVariables = {
  id: number;
  status: Parameters<typeof setAppointmentStatus>[1];
};

export default function useMutationSetAppointmentStatus() {
  const queryClient = useQueryClient();

  const mutationFn = useMutation(({ id, status }: SetAppointmentStatusVariables) =>
    setAppointmentStatus(id, status),
  );

  return useTanstackMutation({
    mutationFn,
    // The message depends on the action, so it isn't the helper's fixed successMessage.
    onSuccess: (_, { status }) =>
      showConfirm({
        message: status === "CONFIRMED" ? "Appuntamento confermato" : "Richiesta rifiutata",
      }),
    // Also on error: "already handled" means the list is out of date.
    onSettled: (_, __, { status }) => {
      queryClient.invalidateQueries({ queryKey: PENDING_APPOINTMENTS_QUERY_KEY });
      // A confirmed request now shows in the staff calendar.
      if (status === "CONFIRMED") {
        queryClient.invalidateQueries({ queryKey: ["confirmed-appointments"] });
        queryClient.invalidateQueries({ queryKey: ["confirmed-appointment-dates"] });
      } else {
        queryClient.invalidateQueries({ queryKey: DENIED_APPOINTMENTS_QUERY_KEY });
      }
    },
  });
}
