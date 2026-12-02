"use client";
import { Anchor, Box, Container, Flex, Image, Title } from "@mantine/core";
import NextLink from "next/link";
import logo from "@/../public/assets/logo-clean.png";
import { site } from "@/config/site";
import MenuDropdown from "./MenuDropdown";
import { Award, Baby, Backpack, Bus, GraduationCap, Rocket, School } from "lucide-react";

export default function Navbar() {
  return (
    <Box
      component="header"
      pos="sticky"
      top={0}
      style={{
        zIndex: 100,
        backdropFilter: "blur(8px)",
        background: "color-mix(in srgb, var(--mantine-color-body) 85%, transparent)",
        borderBottom: "1px solid var(--mantine-color-default-border)",
      }}
    >
      <Box
        h={4}
        style={{
          background:
            "linear-gradient(90deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))",
        }}
      />
      <Container size="xl" py={{ base: "sm", md: "md" }}>
        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            gap: "var(--mantine-spacing-md)",
          }}
        >
          {/* School brand / logo */}
          <Anchor
            component={NextLink}
            href="/home"
            underline="never"
            c="inherit"
            aria-label={`${site.name}: vai alla home`}
            w="fit-content"
          >
            <Image src={logo.src} alt="" h={{ base: 52, md: 72 }} w="auto" fit="contain" />
          </Anchor>

          {/* Center slot (desktop) */}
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
                  },
                  {
                    itemLabel: "INFANZIA",
                    IconItem: Backpack,
                  },
                  {
                    itemLabel: "PRIMARIA",
                    IconItem: School,
                  },
                ]}
              />
              <MenuDropdown
                dropdownTitle="ATTIVITÀ EXTRA"
                dropdownItems={[
                  { itemLabel: "PN", IconItem: GraduationCap },
                  { itemLabel: "PON", IconItem: Award },
                  { itemLabel: "PNRR", IconItem: Rocket },
                  { itemLabel: "GITE", IconItem: Bus },
                ]}
              />
              <Anchor component={NextLink} href="/home" style={{ whiteSpace: "nowrap" }}>
                <Title order={5} fw="bold" fz={17} style={{ whiteSpace: "nowrap" }}>
                  DOVE SIAMO
                </Title>
              </Anchor>
              <Anchor component={NextLink} href="/home" style={{ whiteSpace: "nowrap" }}>
                <Title order={5} fw="bold" fz={17} style={{ whiteSpace: "nowrap" }}>
                  LAVORA CON NOI
                </Title>
              </Anchor>
            </Flex>
          </Box>

          {/* Right slot */}
          <Box />
        </Box>
      </Container>
    </Box>
  );
}
