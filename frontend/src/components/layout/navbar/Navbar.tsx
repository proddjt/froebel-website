"use client";
import { Box, Container, SimpleGrid } from "@mantine/core";
import LinkSection from "./LinkSection";
import EmptySlot from "./EmtpySlot";
import SchoolSection from "./SchoolSection";
// import BottomNavigation from "./BottomNavigation";

export default function Navbar({ name }: { name?: string }) {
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
        bg="linear-gradient(90deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))"
      />
      <Container size="xl" py={{ base: "sm", md: "md" }}>
        <SimpleGrid cols={3} style={{ alignItems: "center" }}>
          {/* School brand / logo */}
          <SchoolSection name={name} />
          {/* Center slot (desktop) */}
          <LinkSection />
          {/* Left slot (empty) */}
          <EmptySlot visibleFrom="md" />
        </SimpleGrid>
      </Container>
    </Box>
    // <BottomNavigation />
  );
}
