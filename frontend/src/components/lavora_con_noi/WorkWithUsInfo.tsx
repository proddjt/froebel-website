import { getTranslations } from "@/i18n/server";
import { Badge, Paper, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { Globe, GraduationCap, HeartHandshake } from "lucide-react";
import WorkWithUsHighlights, { Highlight } from "./WorkWithUsHighlights";
import WorkWithUsStep, { Step } from "./WorkWithUsStep";

export default async function WorkWithUsInfo() {
  const t = await getTranslations();

  const highlights: Highlight[] = [
    {
      Icon: Globe,
      color: "cyan",
      title: t("pages.lavora_con_noi.highlights.multilingual.title"),
      description: t("pages.lavora_con_noi.highlights.multilingual.description"),
    },
    {
      Icon: HeartHandshake,
      color: "pink",
      title: t("pages.lavora_con_noi.highlights.team.title"),
      description: t("pages.lavora_con_noi.highlights.team.description"),
    },
    {
      Icon: GraduationCap,
      color: "orange",
      title: t("pages.lavora_con_noi.highlights.growth.title"),
      description: t("pages.lavora_con_noi.highlights.growth.description"),
    },
  ];

  const steps: Step[] = [
    {
      number: "1",
      title: t("pages.lavora_con_noi.process.step_1_title"),
      description: t("pages.lavora_con_noi.process.step_1_desc"),
    },
    {
      number: "2",
      title: t("pages.lavora_con_noi.process.step_2_title"),
      description: t("pages.lavora_con_noi.process.step_2_desc"),
    },
    {
      number: "3",
      title: t("pages.lavora_con_noi.process.step_3_title"),
      description: t("pages.lavora_con_noi.process.step_3_desc"),
    },
  ];

  return (
    <Stack gap="lg" h="100%" justify="space-between">
      <Stack gap="xs" align="flex-start">
        <Badge variant="light" color="cyan" radius="md" size="md">
          {t("pages.lavora_con_noi.badge")}
        </Badge>
        <Title order={2} c="var(--mantine-primary-color-9)">
          {t("pages.lavora_con_noi.heading")}
        </Title>
        <Text c="dimmed" lh={1.6}>
          {t("pages.lavora_con_noi.intro")}
        </Text>
      </Stack>

      <Stack gap="sm">
        {highlights.map((highlight, i) => (
          <WorkWithUsHighlights highlight={highlight} key={i} />
        ))}
      </Stack>

      <Paper radius="md" p="md" bg="var(--mantine-primary-color-0)">
        <Text fw={700} fz="sm" c="var(--mantine-primary-color-9)" mb="sm">
          {t("pages.lavora_con_noi.process.title")}
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
          {steps.map((step, i) => (
            <WorkWithUsStep step={step} key={i} />
          ))}
        </SimpleGrid>
      </Paper>
    </Stack>
  );
}
