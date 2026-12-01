import { getConfirmedAppointmentDates } from "@/data/actions/admin/calendar";
import { useQuery } from "@/lib/tanstack/useQuery";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

function useQueryConfirmedAppointmentDates(month: string) {
  const from = dayjs(month).startOf("month").subtract(7, "day").format("YYYY-MM-DD");
  const to = dayjs(month).endOf("month").add(7, "day").format("YYYY-MM-DD");

  const queryFn = useQuery<string[]>(() => getConfirmedAppointmentDates(from, to));

  return tanstackUseQuery({
    queryKey: ["confirmed-appointment-dates", from, to],
    queryFn,
    select: (dates) => new Set(dates ?? []),
  });
}

export { useQueryConfirmedAppointmentDates };
