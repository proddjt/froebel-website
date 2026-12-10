import { Flex, Paper, Stack, Text, Title } from "@mantine/core";
import { Clock } from "lucide-react";
import { Event } from "./mock";
export default function LeftSection({ event }: { event: Event }) {
  return (
    <Paper p="md" radius="lg" withBorder shadow="xs" bg="var(--mantine-color-body)">
      <Flex align="center" gap="md">
        <Stack
          w={58}
          h={58}
          justify="center"
          align="center"
          gap={2}
          bg="var(--mantine-primary-color-filled)"
          bdrs="md"
          style={{ flexShrink: 0 }}
        >
          <Text c="white" fz="xl" fw={800} lh={1}>
            {event.day}
          </Text>
          <Text c="white" fz={11} fw={700} tt="uppercase" lts={0.8} lh={1} opacity={0.9}>
            {event.month}
          </Text>
        </Stack>

        <Stack gap={4}>
          <Title order={4} fw={700} lh={1.25} c="var(--mantine-color-dark-8)">
            {event.title}
          </Title>
          <Flex align="center" gap={6} c="dimmed">
            <Clock size={14} aria-hidden />
            <Text fz="sm" c="dimmed" lh={1.2}>
              {event.day} {event.month} {event.year} - {event.time}
            </Text>
          </Flex>
        </Stack>
      </Flex>
    </Paper>
  );
}
