import { getTranslations } from "@/i18n/server";
import {
  Badge,
  Box,
  Flex,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { Globe, GraduationCap, HeartHandshake } from "lucide-react";

export default async function WorkWithUsInfo() {
  const t = await getTranslations();

  const highlights = [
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

  const steps = [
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
    <Stack gap="lg">
      <Stack gap="xs" align="flex-start">
        <Badge variant="light" color="cyan" radius="md" size="md">
          {t("pages.lavora_con_noi.badge")}
        </Badge>
        <Title order={2} c="var(--mantine-color-cyan-9)">
          {t("pages.lavora_con_noi.heading")}
        </Title>
        <Text c="dimmed" lh={1.6}>
          {t("pages.lavora_con_noi.intro")}
        </Text>
      </Stack>

      <Stack gap="sm">
        {highlights.map(({ Icon, color, title, description }) => (
          <Paper key={title} withBorder radius="md" p="md">
            <Group wrap="nowrap" align="flex-start" gap="md">
              <ThemeIcon variant="light" color={color} size="xl" radius="md">
                <Icon size={20} aria-hidden />
              </ThemeIcon>
              <Box>
                <Text fw={700} fz="sm" c="var(--mantine-color-cyan-9)">
                  {title}
                </Text>
                <Text fz="sm" c="dimmed" mt={2}>
                  {description}
                </Text>
              </Box>
            </Group>
          </Paper>
        ))}
      </Stack>

      <Paper
        radius="md"
        p="md"
        bg="var(--mantine-color-cyan-0)"
        style={{ border: "1px solid var(--mantine-color-cyan-2)" }}
      >
        <Text fw={700} fz="sm" c="var(--mantine-color-cyan-9)" mb="sm">
          {t("pages.lavora_con_noi.process.title")}
        </Text>
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="sm">
          {steps.map(({ number, title, description }) => (
            <Group key={number} wrap="nowrap" align="flex-start" gap="xs">
              <ThemeIcon size="sm" radius="xl" color="cyan" variant="filled">
                <Text fz="xs" fw={700}>
                  {number}
                </Text>
              </ThemeIcon>
              <Box>
                <Text fw={700} fz="xs" c="var(--mantine-color-cyan-9)">
                  {title}
                </Text>
                <Text fz="xs" c="dimmed">
                  {description}
                </Text>
              </Box>
            </Group>
          ))}
        </SimpleGrid>
      </Paper>
    </Stack>
  );
}
