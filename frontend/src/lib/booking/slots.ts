import dayjs from "dayjs";

import type { ConfigParams } from "@/types/supabase/database.generated";

/** "HH:MM" → minutes since midnight. */
export const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

/** Minutes since midnight → "HH:MM". */
export const fromMinutes = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

type SlotParams = Pick<
  ConfigParams,
  | "day_start_time"
  | "day_end_time"
  | "lunch_start_time"
  | "lunch_end_time"
  | "appointment_minutes_duration"
>;

/**
 * Start times ("HH:MM") of the appointments that fit in one working day:
 * every `appointment_minutes_duration` from the start of the day, skipping
 * slots that overlap the lunch break or run past the end of the day.
 */
export const buildDaySlots = (params: SlotParams) => {
  const duration = params.appointment_minutes_duration;
  if (duration <= 0) return [];

  const dayEnd = toMinutes(params.day_end_time);
  const lunch =
    params.lunch_start_time && params.lunch_end_time
      ? [toMinutes(params.lunch_start_time), toMinutes(params.lunch_end_time)]
      : null;

  const slots: string[] = [];
  for (let start = toMinutes(params.day_start_time); start + duration <= dayEnd;) {
    const end = start + duration;
    if (lunch && start < lunch[1] && end > lunch[0]) {
      start = lunch[1];
      continue;
    }
    slots.push(fromMinutes(start));
    start = end;
  }
  return slots;
};

const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
const TIME_OF_DAY = /^([01]\d|2[0-3]):[0-5]\d$/;

type BookableParams = Pick<
  ConfigParams,
  "available_work_days" | "day_start_time" | "day_end_time" | "lunch_start_time" | "lunch_end_time"
>;

/**
 * Whether an appointment (`date` YYYY-MM-DD, start `time` or null for whole
 * day) falls outside `params`: on a day of the week that isn't bookable, or
 * starting before the day starts, at or after it ends, or during lunch. Only
 * the start time is checked, so a change of appointment length excludes
 * nothing. Times that aren't valid "HH:MM" (half-typed in a form) are ignored.
 */
export const isOutsideConfig = (
  { date, time }: { date: string; time: string | null },
  params: BookableParams,
) => {
  if (!params.available_work_days.includes(WEEKDAYS[dayjs(date).day()])) return true;
  if (time === null || !TIME_OF_DAY.test(time)) return false;

  const start = toMinutes(time);
  const valid = (t: string | null): t is string => t !== null && TIME_OF_DAY.test(t);

  if (valid(params.day_start_time) && start < toMinutes(params.day_start_time)) return true;
  if (valid(params.day_end_time) && start >= toMinutes(params.day_end_time)) return true;
  return (
    valid(params.lunch_start_time) &&
    valid(params.lunch_end_time) &&
    start >= toMinutes(params.lunch_start_time) &&
    start < toMinutes(params.lunch_end_time)
  );
};
