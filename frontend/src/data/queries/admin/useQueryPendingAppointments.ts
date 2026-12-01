import { getPendingAppointments } from "@/data/actions/admin/requests";
import { useQuery } from "@/lib/tanstack/useQuery";
import type { Appointment } from "@/types/supabase/database.generated";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";

const PENDING_APPOINTMENTS_QUERY_KEY = ["pending-appointments"];

function useQueryPendingAppointments() {
  const queryFn = useQuery<Appointment[]>(() => getPendingAppointments());

  return tanstackUseQuery({ queryKey: PENDING_APPOINTMENTS_QUERY_KEY, queryFn });
}

export { PENDING_APPOINTMENTS_QUERY_KEY, useQueryPendingAppointments };
