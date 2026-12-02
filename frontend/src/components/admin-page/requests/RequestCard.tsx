import { Anchor, Badge, Card, Group, HoverCard, Stack, Text, VisuallyHidden } from "@mantine/core";
import { Baby, CalendarDays, Clock, Mail, Phone } from "lucide-react";
import dayjs from "dayjs";
import type { ReactNode } from "react";

import type { Appointment } from "@/types/supabase/database.generated";
import AppointmentNotes from "../AppointmentNotes";
import ConfirmedOnDate from "./ConfirmedOnDate";

type Props = {
  request: Appointment;
  /** Buttons shown on the right (bottom on narrow screens). Omit for a read-only card. */
  actions?: ReactNode;
  /** Shown next to the date and time badges, e.g. the request's status. */
  statusBadge?: ReactNode;
};

export default function RequestCard({ request, actions, statusBadge }: Props) {
  const {
    date,
    time,
    created_at,
    parent_firstname,
    parent_lastname,
    parent_email,
    parent_phone,
    age,
    notes,
  } = request;
  const name = `${parent_firstname} ${parent_lastname}`;
  const isPast = dayjs(date).endOf("day").isBefore(dayjs());

  return (
    <Card
      withBorder
      padding="sm"
      radius="md"
      component="article"
      aria-label={`Richiesta di ${name}`}
    >
      <Group justify="space-between" align="flex-end" gap="sm">
        <Stack gap={4} miw={0} flex={1} style={{ flexBasis: 260 }}>
          <Group gap="xs">
            <HoverCard
              width="min(320px, calc(100vw - 32px))"
              shadow="md"
              openDelay={150}
              position="bottom-start"
              withArrow
            >
              <HoverCard.Target>
                <Badge
                  component="button"
                  type="button"
                  className="mantine-focus-auto"
                  variant="light"
                  size="lg"
                  color={isPast ? "gray" : undefined}
                  leftSection={<CalendarDays size={14} aria-hidden />}
                  tt="none"
                  style={{ cursor: "help" }}
                >
                  {dayjs(date).locale("it").format("ddd D MMM YYYY")}
                  <VisuallyHidden component="span">
                    , mostra gli appuntamenti confermati
                  </VisuallyHidden>
                </Badge>
              </HoverCard.Target>
              <HoverCard.Dropdown>
                <ConfirmedOnDate date={date} time={time} />
              </HoverCard.Dropdown>
            </HoverCard>
            <Badge
              variant="light"
              size="lg"
              color={isPast ? "gray" : undefined}
              leftSection={<Clock size={14} aria-hidden />}
            >
              {time ?? "Tutto il giorno"}
            </Badge>
            {/* Only a warning when the request can still be acted on. */}
            {isPast && actions && (
              <Badge variant="outline" color="orange.9" size="sm">
                Data passata
              </Badge>
            )}
            {statusBadge}
          </Group>

          <Group gap={4} wrap="nowrap" miw={0}>
            <Text fw={700} truncate>
              {name}
            </Text>
            <AppointmentNotes notes={notes} name={name} />
          </Group>

          <Group gap={6} wrap="nowrap" c="dimmed">
            <Baby size={16} aria-hidden />
            <Text size="sm">
              Bambino/a di {age} {age === 1 ? "anno" : "anni"}
            </Text>
          </Group>

          <Group gap="md">
            <Group gap={6} wrap="nowrap" miw={0}>
              <Mail size={16} aria-hidden color="var(--mantine-color-dimmed)" />
              <Anchor href={`mailto:${parent_email}`} size="sm" truncate>
                {parent_email}
              </Anchor>
            </Group>
            <Group gap={6} wrap="nowrap">
              <Phone size={16} aria-hidden color="var(--mantine-color-dimmed)" />
              <Anchor href={`tel:${parent_phone.replace(/\s+/g, "")}`} size="sm">
                {parent_phone}
              </Anchor>
            </Group>
          </Group>

          <Text size="xs" c="dimmed">
            Richiesta ricevuta il {dayjs(created_at).locale("it").format("D MMM YYYY [alle] HH:mm")}
          </Text>
        </Stack>

        {actions}
      </Group>
    </Card>
  );
}
