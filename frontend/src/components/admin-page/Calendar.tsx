"use client";

import { useQueryConfirmedAppointmentDates } from "@/data/queries/admin/useQueryConfirmedAppointmentDates";
import { useQueryConfirmedAppointments } from "@/data/queries/admin/useQueryConfirmedAppointments";
import {
  Box,
  Center,
  Divider,
  Group,
  Indicator,
  Loader,
  Paper,
  ScrollArea,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { DatePicker } from "@mantine/dates";
import { useInterval } from "@mantine/hooks";
import dayjs from "dayjs";
import { useState } from "react";

import AppointmentCard from "./AppointmentCard";

const today = () => dayjs().format("YYYY-MM-DD");

/** Appointments last one hour: one is done once its start time + 1h has passed. */
const APPOINTMENT_DURATION_MINUTES = 60;

const isDone = (date: string, time: string, now: dayjs.Dayjs) =>
  !dayjs(`${date}T${time}`).add(APPOINTMENT_DURATION_MINUTES, "minute").isAfter(now);

export default function Calendar() {
  const [value, setValue] = useState<string | null>(today);
  const [month, setMonth] = useState<string>(() => dayjs().startOf("month").format("YYYY-MM-DD"));

  // Ricaricato ogni minuto per aggiornare lo stato degli appuntamenti (conclusi o meno)
  const [now, setNow] = useState(() => dayjs());
  useInterval(() => setNow(dayjs()), 60_000, { autoInvoke: true });

  const { data: appointments, isLoading } = useQueryConfirmedAppointments(value);
  const { data: busyDates } = useQueryConfirmedAppointmentDates(month);

  const handleChange = (date: string | null) => {
    setValue(date);
    if (date) setMonth(dayjs(date).startOf("month").format("YYYY-MM-DD"));
  };

  return (
    <Paper withBorder p="md">
      <Group wrap="nowrap" align="stretch" gap="md">
        <DatePicker
          value={value}
          onChange={handleChange}
          date={month}
          onDateChange={setMonth}
          allowDeselect={false}
          renderDay={(date) => (
            <Indicator
              size={6}
              offset={-4}
              position="bottom-center"
              color={date === value ? "white" : "teal.6"}
              disabled={!busyDates?.has(date)}
            >
              <div>{dayjs(date).date()}</div>
            </Indicator>
          )}
        />

        <Divider orientation="vertical" />

        <Stack flex={1} gap="xs" miw={0}>
          <Group justify="space-between">
            <Title order={4} tt="capitalize">
              {value
                ? dayjs(value).locale("it").format("dddd D MMMM")
                : "Nessun giorno selezionato"}
            </Title>
            {!!appointments?.length && (
              <Text size="sm" c="dimmed">
                {appointments.length} {appointments.length === 1 ? "appuntamento" : "appuntamenti"}
              </Text>
            )}
          </Group>

          <Box flex={1} pos="relative">
            <ScrollArea pos="absolute" inset={0} offsetScrollbars>
              {isLoading ? (
                <Center py="md">
                  <Loader size="sm" aria-label="Caricamento appuntamenti" />
                </Center>
              ) : appointments?.length ? (
                <Stack gap="xs">
                  {appointments.map((a) => (
                    <AppointmentCard
                      key={a.id}
                      appointment={a}
                      done={isDone(a.date, a.time, now)}
                    />
                  ))}
                </Stack>
              ) : (
                <Text c="dimmed" size="sm">
                  Nessun appuntamento confermato per questa data.
                </Text>
              )}
            </ScrollArea>
          </Box>
        </Stack>
      </Group>
    </Paper>
  );
}
