"use client";

import { Badge, Center, Group, Loader, Stack, Text } from "@mantine/core";
import { TriangleAlert } from "lucide-react";

import { useQueryConfirmedAppointments } from "@/data/queries/admin/useQueryConfirmedAppointments";

type Props = {
  date: string;
  /** The request's time: confirmed appointments at the same time are flagged. */
  time: string | null;
};

/**
 * Confirmed appointments on `date`. Shares the staff calendar's query, so the
 * data is loaded once per day and only when this is shown.
 */
export default function ConfirmedOnDate({ date, time }: Props) {
  const { data: appointments, isLoading } = useQueryConfirmedAppointments(date);

  if (isLoading) {
    return (
      <Center py="xs">
        <Loader size="xs" aria-label="Caricamento appuntamenti confermati" />
      </Center>
    );
  }

  if (!appointments?.length) {
    return (
      <Text size="sm" c="dimmed">
        Nessun appuntamento confermato in questa data.
      </Text>
    );
  }

  return (
    <Stack gap={6}>
      <Text size="sm" fw={700}>
        {appointments.length === 1
          ? "1 appuntamento confermato"
          : `${appointments.length} appuntamenti confermati`}
      </Text>
      {appointments.map((a) => {
        // A whole-day request or appointment overlaps everything that day.
        const clash = time === null || a.time === null || a.time === time;
        return (
          <Group key={a.id} gap="xs" wrap="nowrap">
            <Badge
              variant={clash ? "filled" : "light"}
              color={clash ? "red.9" : "gray"}
              miw={64}
              tt="none"
            >
              {a.time ?? "Giornata"}
            </Badge>
            <Text size="sm" truncate>
              {a.parent_firstname} {a.parent_lastname}
            </Text>
            {clash && (
              <Group gap={4} wrap="nowrap" c="red.9">
                <TriangleAlert size={14} aria-hidden />
                <Text size="xs" fw={600}>
                  Stesso orario
                </Text>
              </Group>
            )}
          </Group>
        );
      })}
    </Stack>
  );
}
