"use client";

import { useQueryConfirmedAppointmentDates } from "@/data/queries/admin/useQueryConfirmedAppointmentDates";
import { useQueryConfirmedAppointments } from "@/data/queries/admin/useQueryConfirmedAppointments";
import {
  type DayUnavailability,
  useQueryUnavailableDaysInMonth,
} from "@/data/queries/admin/useQueryUnavailableDaysInMonth";
import {
  Alert,
  Badge,
  Box,
  Center,
  Divider,
  Flex,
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
import { CalendarX, Clock } from "lucide-react";
import { useState } from "react";

import AppointmentCard from "./AppointmentCard";
import classes from "./Calendar.module.css";

/** Day cell colours: whole day closed → red, some times blocked → orange. */
const unavailableDayStyle = (u: DayUnavailability | undefined) =>
  !u
    ? undefined
    : u.closed
      ? {
          backgroundColor: "var(--mantine-color-red-0)",
          color: "var(--mantine-color-red-9)",
          textDecoration: "line-through",
        }
      : {
          backgroundColor: "var(--mantine-color-orange-0)",
          color: "var(--mantine-color-orange-9)",
        };

/** e.g. "mercoledì 3 dicembre 2026, chiuso, con appuntamenti". */
const dayAriaLabel = (
  date: string,
  unavailability: DayUnavailability | undefined,
  hasAppointments: boolean,
) =>
  [
    dayjs(date).locale("it").format("dddd D MMMM YYYY"),
    unavailability && (unavailability.closed ? "chiuso" : "con orari bloccati"),
    hasAppointments && "con appuntamenti",
  ]
    .filter(Boolean)
    .join(", ");

const today = () => dayjs().format("YYYY-MM-DD");

/** Appointments last one hour: one is done once its start time + 1h has passed. */
const APPOINTMENT_DURATION_MINUTES = 60;

// time NULL = whole-day appointment: done once the day is over.
const isDone = (date: string, time: string | null, now: dayjs.Dayjs) =>
  time === null
    ? !dayjs(date).endOf("day").isAfter(now)
    : !dayjs(`${date}T${time}`).add(APPOINTMENT_DURATION_MINUTES, "minute").isAfter(now);

export default function Calendar() {
  const [value, setValue] = useState<string | null>(today);
  const [month, setMonth] = useState<string>(() => dayjs().startOf("month").format("YYYY-MM-DD"));

  // Ricaricato ogni minuto per aggiornare lo stato degli appuntamenti (conclusi o meno)
  const [now, setNow] = useState(() => dayjs());
  useInterval(() => setNow(dayjs()), 60_000, { autoInvoke: true });

  const { data: appointments, isLoading } = useQueryConfirmedAppointments(value);
  const { data: busyDates } = useQueryConfirmedAppointmentDates(month);
  const { data: unavailable } = useQueryUnavailableDaysInMonth(month);
  const selectedUnavailability = value ? unavailable?.get(value) : undefined;

  const handleChange = (date: string | null) => {
    setValue(date);
    if (date) setMonth(dayjs(date).startOf("month").format("YYYY-MM-DD"));
  };

  return (
    <Paper withBorder p={{ base: "sm", sm: "md" }} component="section" aria-label="Calendario">
      <Flex direction={{ base: "column", sm: "row" }} align="stretch" gap="md">
        <Stack gap="sm" align="center">
          <DatePicker
            value={value}
            onChange={handleChange}
            date={month}
            onDateChange={setMonth}
            allowDeselect={false}
            classNames={{ day: classes.day }}
            // The selected day keeps Mantine's own colours.
            getDayProps={(date) =>
              date === value ? {} : { style: unavailableDayStyle(unavailable?.get(date)) }
            }
            // Colours and dots aren't announced: say the same in the day's label.
            getDayAriaLabel={(date) =>
              dayAriaLabel(date, unavailable?.get(date), !!busyDates?.has(date))
            }
            renderDay={(date) => (
              <Indicator
                size={6}
                offset={-4}
                position="bottom-center"
                color={date === value ? "white" : "teal.8"}
                disabled={!busyDates?.has(date)}
              >
                <div>{dayjs(date).date()}</div>
              </Indicator>
            )}
          />
          <CalendarLegend />
        </Stack>

        <Divider orientation="vertical" visibleFrom="sm" />
        <Divider hiddenFrom="sm" />

        <Stack flex={1} gap="xs" miw={0}>
          <Group justify="space-between">
            <Title order={2} fz="h4" tt="capitalize" aria-live="polite">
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

          {selectedUnavailability && (
            <UnavailabilityNotice unavailability={selectedUnavailability} />
          )}

          <Box className={classes.listWrapper}>
            <ScrollArea className={classes.list} offsetScrollbars>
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
      </Flex>
    </Paper>
  );
}

function UnavailabilityNotice({ unavailability }: { unavailability: DayUnavailability }) {
  if (unavailability.closed) {
    return (
      <Alert
        color="red"
        variant="light"
        p="xs"
        icon={<CalendarX size={18} aria-hidden />}
        title="Giorno chiuso"
      >
        Nessun appuntamento prenotabile in questa data.
      </Alert>
    );
  }

  return (
    <Alert
      color="orange"
      variant="light"
      p="xs"
      icon={<Clock size={18} aria-hidden />}
      title="Orari non disponibili"
    >
      <Stack gap={6}>
        <Group gap={6}>
          {unavailability.times.map((t) => (
            // orange.9: the default orange text on white is below AA contrast.
            <Badge key={t} variant="white" color="orange.9">
              {t}
            </Badge>
          ))}
        </Group>
        {unavailability.reasons.map((r) => (
          <Text key={r} size="sm">
            {r}
          </Text>
        ))}
      </Stack>
    </Alert>
  );
}

function CalendarLegend() {
  const items = [
    {
      label: "Appuntamenti",
      swatch: { backgroundColor: "var(--mantine-color-teal-8)", borderRadius: "50%" },
    },
    {
      label: "Chiuso",
      swatch: {
        backgroundColor: "var(--mantine-color-red-0)",
        border: "1px solid var(--mantine-color-red-4)",
      },
    },
    {
      label: "Orari bloccati",
      swatch: {
        backgroundColor: "var(--mantine-color-orange-0)",
        border: "1px solid var(--mantine-color-orange-4)",
      },
    },
  ];

  return (
    // Visual aid only: day labels already say the same (getDayAriaLabel).
    <Group gap="md" justify="center" aria-hidden>
      {items.map((item) => (
        <Group key={item.label} gap={6} wrap="nowrap">
          <Box w={10} h={10} style={{ borderRadius: 3, ...item.swatch }} aria-hidden />
          <Text size="xs" c="dimmed">
            {item.label}
          </Text>
        </Group>
      ))}
    </Group>
  );
}
