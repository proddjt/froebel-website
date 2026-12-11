"use client";
import { useTranslations } from "@/i18n/client";
import { Box, Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { Bus } from "lucide-react";

export default function NoTrips() {
  const t = useTranslations();

  return (
    <Paper
      withBorder
      shadow="xs"
      radius="xl"
      p={{ base: "xl", md: 48 }}
      bg="var(--mantine-color-body)"
    >
      <Stack align="center" gap="sm">
        <ThemeIcon variant="light" size={64} radius="xl">
          <Bus size={30} aria-hidden />
        </ThemeIcon>
        <Title order={3} ta="center" c="var(--mantine-primary-color-9)">
          {t("pages.extra.gite.no_trips.title")}
        </Title>
        <Box w={48} h={4} bdrs="xl" bg="var(--mantine-primary-color-filled)" />
        <Text ta="center" c="dimmed" lh={1.6} maw={420}>
          {t("pages.extra.gite.no_trips.description")}
        </Text>
      </Stack>
    </Paper>
  );
}
