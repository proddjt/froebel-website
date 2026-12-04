import { Box, Flex } from "@mantine/core";
import MenuDropdown from "./MenuDropdown";
import NavLink from "./NavLink";
import { routes } from "@/data/routes";

export default function LinkSection() {
  return (
    <Box visibleFrom="md">
      <Flex gap="lg" align="center" justify="center" wrap="nowrap">
        {routes.map((route) => {
          if (route.children) {
            return (
              <MenuDropdown
                key={route.label}
                dropdownTitle={route.label}
                dropdownItems={route.children.map((child) => ({
                  itemLabel: child.label,
                  IconItem: child.Icon!,
                  href: child.href!,
                }))}
              />
            );
          } else {
            return <NavLink key={route.label} label={route.label} link={route.href!} />;
          }
        })}
        {/* <NavLink label="HOME" link="/home" />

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
        <NavLink label="LAVORA CON NOI" link="/lavora-con-noi" /> */}
      </Flex>
    </Box>
  );
}
