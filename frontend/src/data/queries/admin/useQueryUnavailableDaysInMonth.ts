import { getUnavailableDays, type UnavailableDay } from "@/data/actions/admin/unavailability";
import { UNAVAILABLE_DAYS_QUERY_KEY } from "@/data/queries/admin/useQueryUnavailableDays";
import { useQuery } from "@/lib/tanstack/useQuery";
import { useQuery as tanstackUseQuery } from "@tanstack/react-query";
import dayjs from "dayjs";

/** What staff blocked on one day: the whole day, or only some times. */
export type DayUnavailability =
  { closed: true } | { closed: false; times: string[]; reasons: string[] };

/** One entry per date; dates aren't unique in the table, so rows of the same day are merged. */
const byDate = (days: UnavailableDay[] | null | undefined) => {
  const map = new Map<string, DayUnavailability>();

  for (const day of days ?? []) {
    const prev = map.get(day.date);
    const times = day.unavailable_appointment_times;
    if (prev?.closed) continue;
    if (!times.length) {
      map.set(day.date, { closed: true });
      continue;
    }
    map.set(day.date, {
      closed: false,
      times: [...new Set([...(prev?.times ?? []), ...times.map((t) => t.time)])].sort(),
      reasons: [
        ...new Set([
          ...(prev?.reasons ?? []),
          ...times.flatMap((t) => (t.reason ? [t.reason] : [])),
        ]),
      ],
    });
  }

  return map;
};

/**
 * Blocked days shown in the staff calendar for `month`, including the days of
 * the neighbouring months it displays. Shares UNAVAILABLE_DAYS_QUERY_KEY, so
 * editing blocked days refreshes the calendar too.
 */
function useQueryUnavailableDaysInMonth(month: string) {
  const from = dayjs(month).startOf("month").subtract(7, "day").format("YYYY-MM-DD");
  const to = dayjs(month).endOf("month").add(7, "day").format("YYYY-MM-DD");

  const queryFn = useQuery<UnavailableDay[]>(() => getUnavailableDays(from, to));

  return tanstackUseQuery({
    queryKey: [...UNAVAILABLE_DAYS_QUERY_KEY, "range", from, to],
    queryFn,
    select: byDate,
  });
}

export { useQueryUnavailableDaysInMonth };
