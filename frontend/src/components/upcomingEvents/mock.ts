export type Event = {
  day: number;
  month: string;
  year: number;
  title: string;
  time: string;
};
export type SchoolDocument = {
  title: string;
  format: string;
  size: string;
  updatedAt: string;
};
export const events: Event[] = [
  {
    day: 4,
    month: "Dec",
    year: 2026,
    title: "Parent-teacher meetings",
    time: "16:00-19:00",
  },
  {
    day: 15,
    month: "Dec",
    year: 2026,
    title: "Recita di Natale a teatro",
    time: "14:00-16:00",
  },
  {
    day: 17,
    month: "Dec",
    year: 2026,
    title: "Laboratori natalizi",
    time: "09:00-11:00",
  },
  {
    day: 18,
    month: "Dec",
    year: 2026,
    title: "Laboratorio natalizio",
    time: "09:00-12:00",
  },
  {
    day: 16,
    month: "Gen",
    year: 2027,
    title: "Open Day",
    time: "10:00-12:00",
  },
  {
    day: 7,
    month: "Feb",
    year: 2027,
    title: "Open Day",
    time: "10:00-12:00",
  },
];

export const documents: SchoolDocument[] = [
  {
    title: "Modulo di iscrizione 2027/28",
    format: "PDF",
    size: "420 KB",
    updatedAt: "Nov 2026",
  },
  {
    title: "Calendario scolastico 2026/27",
    format: "PDF",
    size: "280 KB",
    updatedAt: "Set 2026",
  },
  {
    title: "Menù mensa scolastica",
    format: "PDF",
    size: "350 KB",
    updatedAt: "Ott 2026",
  },
  {
    title: "Regolamento d'Istituto",
    format: "PDF",
    size: "610 KB",
    updatedAt: "Set 2026",
  },
  {
    title: "Piano Triennale Offerta Formativa (PTOF)",
    format: "PDF",
    size: "1.4 MB",
    updatedAt: "Set 2026",
  },
  {
    title: "Modulo delega ritiro alunni",
    format: "PDF",
    size: "190 KB",
    updatedAt: "Set 2026",
  },
];
