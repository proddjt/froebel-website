"use client";
// Questo è un Client Component (usa useTranslations), quindi NON può importare
// getGeneralInfo: quella funzione legge Payload e funziona solo sul server.
// I dati arrivano già pronti dall'esterno, tramite props.
import { useTranslations } from "@/i18n/client";
import { Flex, Paper, SimpleGrid, Stack, Text, ThemeIcon } from "@mantine/core";
import { CalendarHeart, Clock, Globe } from "lucide-react";

type DidatticaExtrasProps = {
  ageRange: string;
  color: "orange" | "red" | "grape";
  // Orari di apertura, letti dal global Payload `general-info` dalla Section (server)
  hours: string;
};

export default function DidatticaExtras({ ageRange, color, hours }: DidatticaExtrasProps) {
  const t = useTranslations();

  const items = [
    {
      label: t("pages.didattica.common.age_label"),
      value: ageRange,
      Icon: CalendarHeart,
    },
    {
      label: t("pages.didattica.common.bilingual_label"),
      value: t("pages.didattica.common.bilingual_value"),
      Icon: Globe,
    },
    {
      label: t("pages.didattica.common.hours_label"),
      value: hours,
      Icon: Clock,
    },
    // Se gli orari non sono disponibili (es. CMS irraggiungibile) nascondiamo la card
    // invece di mostrarne una vuota
  ].filter((item) => item.value !== "");

  return (
    <Stack gap="lg" maw={860} mx="auto" mt="lg">
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {items.map(({ label, value, Icon }) => (
          <Paper key={label} p="md" radius="lg" withBorder shadow="xs">
            <Flex align="center" gap="sm">
              <ThemeIcon variant="light" color={color} radius="xl" size="lg">
                <Icon size={18} aria-hidden />
              </ThemeIcon>
              <Stack gap={2}>
                <Text fz="xs" fw={700} tt="uppercase" c="dimmed" lh={1.2}>
                  {label}
                </Text>
                <Text fz="sm" fw={700} c="var(--mantine-color-dark-7)" lh={1.3}>
                  {value}
                </Text>
              </Stack>
            </Flex>
          </Paper>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
