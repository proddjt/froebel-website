import { Anchor, Badge, Card, Group, Stack, Text } from "@mantine/core";
import { Baby, CircleCheck, Clock, Mail, Phone } from "lucide-react";

import type { Appointment } from "@/types/supabase/appointments";

type Props = {
  appointment: Appointment;
  done?: boolean;
};

export default function AppointmentCard({ appointment, done = false }: Props) {
  const { time, parent_firstname, parent_lastname, parent_email, parent_phone, age } = appointment;

  return (
    <Card
      withBorder
      padding="sm"
      radius="md"
      bg={done ? "gray.0" : undefined}
      opacity={done ? 0.65 : 1}
      aria-label={done ? "Appuntamento concluso" : undefined}
    >
      <Group justify="space-between" wrap="nowrap" align="flex-start" gap="sm">
        <Stack gap={4} miw={0}>
          <Text fw={700} truncate>
            {parent_firstname} {parent_lastname}
          </Text>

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

        <Stack gap={4} align="flex-end">
          <Badge
            size="lg"
            variant="light"
            color={done ? "gray" : undefined}
            leftSection={<Clock size={14} aria-hidden />}
          >
            {time}
          </Badge>
          {done && (
            <Badge
              size="sm"
              variant="outline"
              color="gray"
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
