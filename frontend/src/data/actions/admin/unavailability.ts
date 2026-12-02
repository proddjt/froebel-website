"use server";

import dayjs from "dayjs";

import { createServerClient } from "@/lib/supabase/server";
import {
  FormatPatterns,
  type UnavailableAppointmentDay,
  type UnavailableAppointmentTime,
} from "@/types/supabase/database.generated";

export type UnavailableDay = UnavailableAppointmentDay & {
  unavailable_appointment_times: Pick<UnavailableAppointmentTime, "id" | "time" | "reason">[];
};

/** Longest closure that can be saved at once, in days. */
const MAX_CLOSURE_DAYS = 366;

const dbError = (message: string) => ({ data: null, error: `Errore dal database: ${message}` });

/**
 * Blocked days from `from` (YYYY-MM-DD) on, up to `to` if given, each with its
 * blocked times (none = whole day).
 */
export const getUnavailableDays = async (from: string, to?: string) => {
  const supabase = await createServerClient();

  let query = supabase
    .schema("froebel_booking")
    .from("unavailable_appointment_days")
    .select("*, unavailable_appointment_times(id, time, reason)")
    .gte("date", from);
  if (to) query = query.lte("date", to);

  const { data, error } = await query
    .order("date", { ascending: true })
    .order("time", { referencedTable: "unavailable_appointment_times", ascending: true });

  if (error) return dbError(error.message);

  return { data: data satisfies UnavailableDay[], error: null };
};

/**
 * Saves a closure: every day from `from` to `to` (inclusive) closed all day.
 * `replaceIds` are the day rows of the closure being edited (empty for a new one).
 * Days in the range that only had some times blocked become whole-day closures.
 */
export const saveClosure = async ({
  replaceIds,
  from,
  to,
}: {
  replaceIds: number[];
  from: string;
  to: string;
}) => {
  const start = dayjs(from);
  const end = dayjs(to);
  if (!FormatPatterns.IsoDate.test(from) || !FormatPatterns.IsoDate.test(to) || end < start) {
    return { data: null, error: "Intervallo di date non valido" };
  }
  const length = end.diff(start, "day") + 1;
  if (length > MAX_CLOSURE_DAYS) {
    return { data: null, error: `Una chiusura può durare al massimo ${MAX_CLOSURE_DAYS} giorni` };
  }
  const dates = Array.from({ length }, (_, i) => start.add(i, "day").format("YYYY-MM-DD"));

  const supabase = await createServerClient();
  const days = supabase.schema("froebel_booking").from("unavailable_appointment_days");

  if (replaceIds.length) {
    const { error } = await days.delete().in("id", replaceIds);
    if (error) return dbError(error.message);
  }

  const { data: existing, error: existingError } = await days
    .select("id, date, unavailable_appointment_times(id)")
    .in("date", dates);
  if (existingError) return dbError(existingError.message);

  // Days with blocked times become whole-day: drop them (their times go with
  // them, ON DELETE CASCADE) and insert them again below.
  const partial = existing.filter((d) => d.unavailable_appointment_times.length);
  if (partial.length) {
    const { error } = await days.delete().in(
      "id",
      partial.map((d) => d.id),
    );
    if (error) return dbError(error.message);
  }

  const alreadyClosed = new Set(
    existing.filter((d) => !d.unavailable_appointment_times.length).map((d) => d.date),
  );
  const toInsert = dates.filter((date) => !alreadyClosed.has(date)).map((date) => ({ date }));
  if (toInsert.length) {
    const { error } = await days.insert(toInsert);
    if (error) return dbError(error.message);
  }

  return { data: true, error: null };
};

/**
 * Saves the blocked times of one day. `id` is the day row being edited, or null
 * for a new one. The day's previous times are replaced by `times`.
 */
export const saveTimeBlock = async ({
  id,
  date,
  times,
  reason,
}: {
  id: number | null;
  date: string;
  times: string[];
  reason: string | null;
}) => {
  const uniqueTimes = [...new Set(times)].sort();
  if (!FormatPatterns.IsoDate.test(date)) return { data: null, error: "Data non valida" };
  if (!uniqueTimes.length) return { data: null, error: "Seleziona almeno un orario" };
  if (!uniqueTimes.every((t) => FormatPatterns.TimeOfDay.test(t))) {
    return { data: null, error: "Orario non valido" };
  }

  const supabase = await createServerClient();
  const days = supabase.schema("froebel_booking").from("unavailable_appointment_days");
  const timesTable = supabase.schema("froebel_booking").from("unavailable_appointment_times");

  let others = days.select("id, unavailable_appointment_times(id)").eq("date", date);
  if (id !== null) others = others.neq("id", id);
  const { data: clashes, error: clashError } = await others;
  if (clashError) return dbError(clashError.message);

  if (clashes.some((d) => !d.unavailable_appointment_times.length)) {
    return { data: null, error: "Questo giorno è già chiuso tutto il giorno" };
  }
  if (clashes.length) {
    return {
      data: null,
      error: "Questo giorno ha già degli orari bloccati: modifica quelli esistenti",
    };
  }

  let dayId = id;
  if (dayId === null) {
    const { data, error } = await days.insert({ date }).select("id").single();
    if (error) return dbError(error.message);
    dayId = data.id;
  } else {
    const { error } = await days.update({ date }).eq("id", dayId);
    if (error) return dbError(error.message);

    const { error: deleteError } = await timesTable.delete().eq("date_id", dayId);
    if (deleteError) return dbError(deleteError.message);
  }

  const cleanReason = reason?.trim() || null;
  const { error } = await timesTable.insert(
    uniqueTimes.map((time) => ({ date_id: dayId, time, reason: cleanReason })),
  );
  if (error) return dbError(error.message);

  return { data: true, error: null };
};

/** Deletes blocked days and, by cascade, their blocked times. */
export const deleteUnavailableDays = async (ids: number[]) => {
  if (!ids.length) return { data: true, error: null };

  const supabase = await createServerClient();

  const { error } = await supabase
    .schema("froebel_booking")
    .from("unavailable_appointment_days")
    .delete()
    .in("id", ids);

  if (error) return dbError(error.message);

  return { data: true, error: null };
};
