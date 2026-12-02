import { getDeniedAppointments } from "@/data/actions/admin/requests";
import { useQuery } from "@/lib/tanstack/useQuery";
import type { Appointment } from "@/types/supabase/database.generated";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";

const DENIED_APPOINTMENTS_QUERY_KEY = ["denied-appointments"];

function useQueryDeniedAppointments() {
  const queryFn = useQuery<Appointment[]>(() => getDeniedAppointments());

  return tanstackUseQuery({ queryKey: DENIED_APPOINTMENTS_QUERY_KEY, queryFn });
}

export { DENIED_APPOINTMENTS_QUERY_KEY, useQueryDeniedAppointments };
