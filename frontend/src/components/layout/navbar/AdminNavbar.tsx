"use client";

import { Box, Container, SimpleGrid } from "@mantine/core";
import SchoolSection from "./SchoolSection";
import UserSection from "./UserSection";
import EmptySlot from "./EmtpySlot";

export default function AdminNavbar({ email }: { email?: string }) {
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
      <Container size="xl" py={{ base: "xs", md: "sm" }}>
        <SimpleGrid cols={{ base: 2, md: 3 }} spacing="0">
          <SchoolSection />

          <EmptySlot visibleFrom="md" />

          <UserSection email={email} />
        </SimpleGrid>
      </Container>
    </Box>
  );
}
