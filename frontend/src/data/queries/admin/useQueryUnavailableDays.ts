import { getUnavailableDays, type UnavailableDay } from "@/data/actions/admin/unavailability";
import { useQuery } from "@/lib/tanstack/useQuery";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

const UNAVAILABLE_DAYS_QUERY_KEY = ["unavailable-days"];

/** Blocked days from today on (past ones aren't editable from the dashboard). */
function useQueryUnavailableDays() {
  const from = dayjs().format("YYYY-MM-DD");

  const queryFn = useQuery<UnavailableDay[]>(() => getUnavailableDays(from));

  return tanstackUseQuery({ queryKey: [...UNAVAILABLE_DAYS_QUERY_KEY, from], queryFn });
}

export { UNAVAILABLE_DAYS_QUERY_KEY, useQueryUnavailableDays };
