import { Anchor, Badge, Card, Group, Stack, Text } from "@mantine/core";
import { Baby, CircleCheck, Clock, Mail, Phone } from "lucide-react";

import type { Appointment } from "@/types/supabase/database.generated";
import AppointmentNotes from "./AppointmentNotes";

type Props = {
  appointment: Appointment;
  done?: boolean;
};

export default function AppointmentCard({ appointment, done = false }: Props) {
  const { time, parent_firstname, parent_lastname, parent_email, parent_phone, age, notes } =
    appointment;
  const name = `${parent_firstname} ${parent_lastname}`;

  return (
    // Done = grey background + "Concluso" badge. No opacity: it would push the
    // text below AA contrast.
    <Card withBorder padding="sm" radius="md" bg={done ? "gray.0" : undefined}>
      <Group justify="space-between" wrap="nowrap" align="flex-start" gap="sm">
        <Stack gap={4} miw={0} flex={1}>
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
        </Stack>

        <Stack gap={4} align="flex-end" style={{ flexShrink: 0 }}>
          <Badge
            size="lg"
            variant="light"
            color={done ? "gray" : undefined}
            leftSection={<Clock size={14} aria-hidden />}
          >
            {time ?? "Tutto il giorno"}
          </Badge>
          {done && (
            <Badge
              size="sm"
              variant="outline"
              color="gray.7"
              leftSection={<CircleCheck size={12} aria-hidden />}
            >
              Concluso
            </Badge>
          )}
        </Stack>
      </Group>
    </Card>
  );
}
