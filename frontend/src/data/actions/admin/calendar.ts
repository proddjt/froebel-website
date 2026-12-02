"use server";

import { createServerClient } from "@/lib/supabase/server";

export const getConfirmedAppointments = async (date: string | null) => {
  if (!date) return { data: [], error: null };

  const supabase = await createServerClient();

  const { data, error } = await supabase
    .schema("froebel_booking")
    .from("appointments")
    .select("*")
    .eq("date", date)
    .eq("status", "CONFIRMED")
    .order("time", { ascending: true });

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data, error: null };
};

export const getConfirmedAppointmentDates = async (from: string, to: string) => {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .schema("froebel_booking")
    .from("appointments")
    .select("date")
    .eq("status", "CONFIRMED")
    .gte("date", from)
    .lte("date", to);

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data: [...new Set(data.map((row) => row.date))], error: null };
};

/**
 * Date and time of every confirmed appointment from `from` (YYYY-MM-DD) on, up to
 * `to` (inclusive) if given.
 */
export const getConfirmedAppointmentSlots = async (from: string, to?: string) => {
  const supabase = await createServerClient();

  let query = supabase
    .schema("froebel_booking")
    .from("appointments")
    .select("date, time")
    .eq("status", "CONFIRMED")
    .gte("date", from);
  if (to) query = query.lte("date", to);

  const { data, error } = await query;

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data, error: null };
};
