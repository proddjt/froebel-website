"use client";
import { Box, Container, Stack, Title } from "@mantine/core";

export default function AppHeader({ title }: { title: string }) {
  return (
    <Box
      pos="relative"
      bg="linear-gradient(105deg, var(--mantine-color-orange-0) 0%, var(--mantine-color-body) 48%, var(--mantine-color-cyan-0) 100%)"
      style={{
        flexShrink: 0,
        overflow: "hidden",
        borderBottom: "1px solid var(--mantine-color-gray-2)",
      }}
    >
      <Container size="xl" py={{ base: "xl", md: 30 }} pos="relative" style={{ zIndex: 1 }}>
        <Stack gap="sm" align="center">
          <Title fz={{ base: "h4", md: "h2" }} ta="center" c="var(--mantine-color-cyan-9)">
            {title.toLocaleUpperCase()}
          </Title>
          <Box
            w={88}
            h={5}
            bdrs="xl"
            style={{
              background:
                "linear-gradient(90deg, var(--mantine-primary-color-filled), var(--mantine-color-yellow-5), var(--mantine-color-pink-5))",
            }}
          />
        </Stack>
      </Container>
    </Box>
  );
}
