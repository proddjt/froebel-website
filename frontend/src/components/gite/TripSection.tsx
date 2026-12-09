"use client";
import { Box, Flex, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from "@mantine/core";
import { Bus, Calendar } from "lucide-react";
import AppCarousel from "../layout/AppCarousel";
import { trips } from "./mock";

export default function TripSection() {
  return (
    <Stack gap="xl">
      {trips.map((trip, i) => (
        <Paper
          key={i}
          p={{ base: "lg", md: "xl" }}
          radius="xl"
          withBorder
          shadow="xs"
          bg="var(--mantine-color-body)"
        >
          <SimpleGrid
            cols={{ base: 1, md: 2 }}
            spacing={{ base: "lg", md: "xl" }}
            style={{ alignItems: "center" }}
          >
            <Flex align="flex-start" gap="md">
              <ThemeIcon
                variant="light"
                color="cyan"
                radius="xl"
                size={52}
                style={{ flexShrink: 0 }}
              >
                <Bus size={24} aria-hidden />
              </ThemeIcon>

              <Stack gap="xs">
                <Title order={3} c="var(--mantine-color-cyan-9)">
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

            <AppCarousel height={260} images={trip.images} />
          </SimpleGrid>
        </Paper>
      ))}
    </Stack>
  );
}
