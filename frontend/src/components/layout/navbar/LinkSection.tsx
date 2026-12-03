import { Anchor, Box, Flex, Title } from "@mantine/core";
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
import NextLink from "next/link";

export default function LinkSection() {
  return (
    <Box visibleFrom="md">
      <Flex gap="lg" align="center" justify="center" wrap="nowrap">
        <Anchor
          component={NextLink}
          href="/home"
          style={{ whiteSpace: "nowrap" }}
          aria-label="home"
        >
          <Title order={5} fw="bold" fz={17} style={{ whiteSpace: "nowrap" }}>
            HOME
          </Title>
        </Anchor>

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

        <Anchor component={NextLink} href="/home" style={{ whiteSpace: "nowrap" }}>
          <Title order={5} fw="bold" fz={17} style={{ whiteSpace: "nowrap" }}>
            LAVORA CON NOI
          </Title>
        </Anchor>
      </Flex>
    </Box>
  );
}
