import dayjs from "dayjs";

import type { Appointment } from "@/types/supabase/database.generated";

/** Lowercase, without accents: "Nicolò" matches "nicolo". */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** The ways a date may be typed in the search box: 2026-12-03, 03/12/2026, 3/12, 3 dicembre, mer 3 dic… */
const dateTexts = (date: string) => {
  const d = dayjs(date).locale("it");
  return [
    date,
    d.format("DD/MM/YYYY"),
    d.format("D/M/YYYY"),
    d.format("dddd D MMMM YYYY"),
    d.format("ddd D MMM YYYY"),
  ].map(normalize);
};

/**
 * Every word of the search must match the request: a word matches the first
 * or last name (substring), the child's age (exact number) or the date.
 */
export const matchesSearch = (request: Appointment, search: string) => {
  const words = normalize(search).split(/\s+/).filter(Boolean);
  if (!words.length) return true;

  const names = [request.parent_firstname, request.parent_lastname].map(normalize);
  const dates = dateTexts(request.date);
  const age = String(request.age);

  return words.every(
    (word) =>
      word === age || names.some((n) => n.includes(word)) || dates.some((d) => d.includes(word)),
  );
};

export const compareByDate = (a: Appointment, b: Appointment) =>
  a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? "");
