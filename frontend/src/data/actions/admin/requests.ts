"use server";

import { createServerClient } from "@/lib/supabase/server";
import type { AppointmentStatus } from "@/types/supabase/database.generated";

/** Appointment requests still waiting for staff, oldest appointment first. */
export const getPendingAppointments = async () => {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .schema("froebel_booking")
    .from("appointments")
    .select("*")
    .eq("status", "PENDING")
    .order("date", { ascending: true })
    .order("time", { ascending: true, nullsFirst: true });

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data, error: null };
};

/** Requests staff turned down, most recent appointment first. Read-only list. */
export const getDeniedAppointments = async () => {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .schema("froebel_booking")
    .from("appointments")
    .select("*")
    .eq("status", "DENIED")
    .order("date", { ascending: false })
    .order("time", { ascending: false, nullsFirst: false });

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };

  return { data, error: null };
};

/**
 * Accepts or denies a pending request. Only `PENDING` rows are changed, so a
 * request already handled (e.g. in another tab) isn't overwritten.
 */
export const setAppointmentStatus = async (
  id: number,
  status: Extract<AppointmentStatus, "CONFIRMED" | "DENIED">,
) => {
  const supabase = await createServerClient();

  const { data, error } = await supabase
    .schema("froebel_booking")
    .from("appointments")
    .update({ status })
    .eq("id", id)
    .eq("status", "PENDING")
    .select("id");

  if (error) return { data: null, error: `Errore dal database: ${error.message}` };
  if (!data.length) return { data: null, error: "La richiesta è già stata gestita" };

  return { data: true, error: null };
};
