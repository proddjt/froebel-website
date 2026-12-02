import { getConfirmedAppointmentSlots } from "@/data/actions/admin/calendar";
import { useQuery } from "@/lib/tanstack/useQuery";
import type { Appointment } from "@/types/supabase/database.generated";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

export type AppointmentSlot = Pick<Appointment, "date" | "time">;

/**
 * Date and time of the confirmed appointments from `from` to `to` (inclusive).
 * Disabled until both dates are set. Lives under the "confirmed-appointments"
 * key, so accepting or refusing a request refreshes it too.
 */
function useQueryConfirmedAppointmentSlots(from: string | null, to: string | null) {
  const queryFn = useQuery<AppointmentSlot[]>(() =>
    from && to
      ? getConfirmedAppointmentSlots(from, to)
      : Promise.resolve({ data: [], error: null }),
  );

  return tanstackUseQuery({
    queryKey: ["confirmed-appointments", "slots", from, to],
    queryFn,
    enabled: Boolean(from && to),
  });
}

/** Date and time of the confirmed appointments from today on. */
function useQueryUpcomingConfirmedAppointmentSlots() {
  const today = dayjs().format("YYYY-MM-DD");
  const queryFn = useQuery<AppointmentSlot[]>(() => getConfirmedAppointmentSlots(today));

  return tanstackUseQuery({
    queryKey: ["confirmed-appointments", "slots", "upcoming", today],
    queryFn,
  });
}

export { useQueryConfirmedAppointmentSlots, useQueryUpcomingConfirmedAppointmentSlots };
