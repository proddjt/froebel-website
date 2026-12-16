import { Box, Paper, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { LucideIcon } from "lucide-react";

type MissingInfoProps = {
  title: string;
  description?: string;
  Icon: LucideIcon;
};

export default function EmptyListContent({ title, description, Icon }: MissingInfoProps) {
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
          <Icon size={30} aria-hidden />
        </ThemeIcon>
        <Title order={3} ta="center" c="var(--mantine-primary-color-9)">
          {title}
        </Title>
        <Box w={48} h={4} bdrs="xl" bg="var(--mantine-primary-color-filled)" />
        <Text ta="center" c="dimmed" lh={1.6} maw={420}>
          {description}
        </Text>
      </Stack>
    </Paper>
  );
}
