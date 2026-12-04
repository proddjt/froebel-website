import { Box, Flex } from "@mantine/core";
import MenuDropdown from "./MenuDropdown";
import {
  Award,
  Baby,
  Backpack,
  Building2,
  Bus,
  GraduationCap,
  MapPin,
  MessagesSquare,
  School,
  Target,
} from "lucide-react";
import NavLink from "./NavLink";

export default function LinkSection() {
  return (
    <Box visibleFrom="md">
      <Flex gap="lg" align="center" justify="center" wrap="nowrap">
        <NavLink label="HOME" link="/home" />

        <MenuDropdown
          dropdownTitle="DIDATTICA"
          dropdownItems={[
            {
              itemLabel: "NIDO",
              IconItem: Baby,
              href: "nido",
            },
            {
              itemLabel: "INFANZIA",
              IconItem: Backpack,
              href: "infanzia",
            },
            {
              itemLabel: "PRIMARIA",
              IconItem: School,
              href: "primaria",
            },
          ]}
        />
        <MenuDropdown
          dropdownTitle="ATTIVITÀ EXTRA"
          dropdownItems={[
            { itemLabel: "PN", IconItem: GraduationCap, href: "pn" },
            { itemLabel: "PON", IconItem: Award, href: "pon" },
            { itemLabel: "PNRR", IconItem: Target, href: "pnrr" },
            { itemLabel: "GITE", IconItem: Bus, href: "gite" },
          ]}
        />
        <MenuDropdown
          dropdownTitle="CHI SIAMO"
          dropdownItems={[
            { itemLabel: "CONTATTI", IconItem: MessagesSquare, href: "contatti" },
            { itemLabel: "DOVE SIAMO", IconItem: MapPin, href: "dove-siamo" },
            { itemLabel: "STRUTTURA", IconItem: Building2, href: "struttura" },
          ]}
        />
        <NavLink label="LAVORA CON NOI" link="/lavora-con-noi" />
      </Flex>
    </Box>
  );
}
