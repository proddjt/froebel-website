"use client";
import { useTranslations } from "@/i18n/client";
import { Center, Paper, Stack, Text, ThemeIcon } from "@mantine/core";
import { ImageOff } from "lucide-react";

export default function NoImages() {
  const t = useTranslations();

  return (
    <Paper
      h={260}
      radius="lg"
      p="lg"
      bg="var(--mantine-primary-color-0)"
      style={{ border: "1px dashed var(--mantine-primary-color-2)" }}
    >
      <Center h="100%">
        <Stack align="center" gap="xs">
          <ThemeIcon variant="light" size={52} radius="xl">
            <ImageOff size={24} aria-hidden />
          </ThemeIcon>
          <Text fw={700} fz="sm" ta="center" c="var(--mantine-primary-color-9)">
            {t("pages.extra.gite.no_images.title")}
          </Text>
          <Text fz="xs" ta="center" c="dimmed" maw={260}>
            {t("pages.extra.gite.no_images.description")}
          </Text>
        </Stack>
      </Center>
    </Paper>
  );
}
