import { getConfirmedAppointments } from "@/data/actions/admin/calendar";
import { useQuery } from "@/lib/tanstack/useQuery";
import type { Appointment } from "@/types/supabase/database.generated";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";

function useQueryConfirmedAppointments(date: string | null) {
  const queryFn = useQuery<Appointment[]>(() => getConfirmedAppointments(date));

  const query = tanstackUseQuery({ queryKey: ["confirmed-appointments", date], queryFn });
  return query;
}

export { useQueryConfirmedAppointments };
