import { Box, Flex, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { Bus, Calendar } from "lucide-react";
import { Trip } from "./mock";

export default function TripInfo({ trip }: { trip: Trip }) {
  return (
    <Flex align="flex-start" gap="md">
      <ThemeIcon variant="light" color="cyan" radius="xl" size={52} style={{ flexShrink: 0 }}>
        <Bus size={24} aria-hidden />
      </ThemeIcon>

      <Stack gap="xs">
        <Title order={3} c="var(--mantine-primary-color-9)">
          {trip.title}
        </Title>
        <Box w={48} h={4} bdrs="xl" bg="var(--mantine-primary-color-filled)" />
        <Text c="dimmed" lh={1.6}>
          {trip.subtitle}
        </Text>
        <Flex align="center" gap={6} mt={4} c="var(--mantine-primary-color-filled)">
          <Calendar size={14} aria-hidden />
          <Text fz="sm" fw={600}>
            {trip.date}
          </Text>
        </Flex>
      </Stack>
    </Flex>
  );
}
