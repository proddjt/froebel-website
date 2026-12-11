import { Box, Group, Paper, Text, ThemeIcon } from "@mantine/core";
import { LucideIcon } from "lucide-react";

export type Highlight = {
  Icon: LucideIcon;
  color: string;
  title: string;
  description: string;
};

type WorkWithUsHighlightsProps = {
  highlight: Highlight;
};

export default function WorkWithUsHighlights({ highlight }: WorkWithUsHighlightsProps) {
  return (
    <>
      <Paper key={highlight.title} withBorder radius="md" p="md">
        <Group wrap="nowrap" align="flex-start" gap="md">
          <ThemeIcon variant="light" color={highlight.color} size="xl" radius="md">
            <highlight.Icon size={20} aria-hidden />
          </ThemeIcon>
          <Box>
            <Text fw={700} fz="sm" c="var(--mantine-primary-color-filled)">
              {highlight.title}
            </Text>
            <Text fz="sm" c="dimmed" mt={2}>
              {highlight.description}
            </Text>
          </Box>
        </Group>
      </Paper>
    </>
  );
}
