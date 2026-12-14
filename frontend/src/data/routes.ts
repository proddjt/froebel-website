import {
  Award,
  Baby,
  Backpack,
  BookOpen,
  Building2,
  Bus,
  GraduationCap,
  LucideIcon,
  MapPin,
  MessagesSquare,
  School,
  Target,
} from "lucide-react";

export type Route = {
  label: string;
  href?: string;
  children?: Route[];
  Icon?: LucideIcon;
};

export const routes: Route[] = [
  {
    label: "HOME",
    href: "/home",
  },
  {
    label: "DIDATTICA",
    children: [
      {
        label: "NIDO",
        Icon: Baby,
        href: "/didattica/nido",
      },
      {
        label: "INFANZIA",
        Icon: Backpack,
        href: "/didattica/infanzia",
      },
      {
        label: "PRIMARIA",
        Icon: School,
        href: "/didattica/primaria",
      },
    ],
  },
  {
    label: "ATTIVITÀ EXTRA",
    children: [
      { label: "PN", Icon: GraduationCap, href: "/extra/pn" },
      { label: "PON", Icon: Award, href: "/extra/pon" },
      { label: "PNRR", Icon: Target, href: "/extra/pnrr" },
      { label: "GITE", Icon: Bus, href: "/extra/gite" },
    ],
  },
  {
    label: "CHI SIAMO",
    children: [
      { label: "CONTATTI", Icon: MessagesSquare, href: "/contatti" },
      { label: "DOVE SIAMO", Icon: MapPin, href: "/dove-siamo" },
      { label: "STRUTTURA", Icon: Building2, href: "/struttura" },
      { label: "PTOF", Icon: BookOpen, href: "/ptof" },
    ],
  },
  {
    label: "LAVORA CON NOI",
    href: "/lavora-con-noi",
  },
];
