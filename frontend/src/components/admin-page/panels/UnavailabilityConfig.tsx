"use client";

import {
  ActionIcon,
  Badge,
  Button,
  Card,
  Center,
  Group,
  Loader,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { CalendarX, Clock, Pencil, Trash2 } from "lucide-react";
import dayjs from "dayjs";
import { useState } from "react";

import type { UnavailableDay } from "@/data/actions/admin/unavailability";
import useMutationDeleteUnavailableDays from "@/data/mutations/admin/useMutationDeleteUnavailableDays";
import { useQueryUnavailableDays } from "@/data/queries/admin/useQueryUnavailableDays";
import ClosureModal, { type Closure } from "../unavailability/ClosureModal";
import TimeBlockModal, { type TimeBlock } from "../unavailability/TimeBlockModal";

type Editing = { kind: "closure"; closure?: Closure } | { kind: "times"; block?: TimeBlock } | null;

const formatDay = (date: string, format = "ddd D MMM YYYY") =>
  dayjs(date).locale("it").format(format);

function groupDays(days: UnavailableDay[]) {
  const closures: Closure[] = [];
  const blocks: TimeBlock[] = [];

  for (const day of days) {
    const times = day.unavailable_appointment_times;
    if (times.length) {
      blocks.push({
        id: day.id,
        date: day.date,
        times: times.map((t) => t.time),
        reason: times.find((t) => t.reason)?.reason ?? null,
      });
      continue;
    }

    const last = closures.at(-1);
    if (last && dayjs(day.date).diff(last.to, "day") <= 1) {
      last.ids.push(day.id);
      last.to = day.date;
    } else {
      closures.push({ ids: [day.id], from: day.date, to: day.date });
    }
  }

  return { closures, blocks };
}

export default function UnavailabilityConfig() {
  const { data: days, isLoading } = useQueryUnavailableDays();
  const remove = useMutationDeleteUnavailableDays();
  const [editing, setEditing] = useState<Editing>(null);

  const { closures, blocks } = groupDays(days ?? []);

  const confirmDelete = (ids: number[], what: string) =>
    modals.openConfirmModal({
      title: "Conferma eliminazione",
      children: (
        <Text size="sm">Eliminare {what}? I giorni e gli orari torneranno prenotabili.</Text>
      ),
      labels: { confirm: "Elimina", cancel: "Annulla" },
      confirmProps: { color: "red" },
      centered: true,
      onConfirm: () => remove.mutate(ids),
    });

  const closureLabel = (c: Closure) =>
    c.from === c.to
      ? formatDay(c.from, "dddd D MMMM YYYY")
      : `dal ${formatDay(c.from)} al ${formatDay(c.to)}`;

  return (
    <Stack gap="lg">
      <Group gap="xs">
        <Button
          variant="light"
          leftSection={<CalendarX size={16} aria-hidden />}
          onClick={() => setEditing({ kind: "closure" })}
        >
          Aggiungi chiusura
        </Button>
        <Button
          variant="light"
          leftSection={<Clock size={16} aria-hidden />}
          onClick={() => setEditing({ kind: "times" })}
        >
          Blocca orari
        </Button>
      </Group>

      {isLoading ? (
        <Center py="md">
          <Loader size="sm" aria-label="Caricamento giorni non disponibili" />
        </Center>
      ) : (
        <>
          <Stack gap="xs">
            <Title order={3} fz="md">
              Chiusure
            </Title>
            <Text size="sm" c="dimmed">
              Ferie e giorni di chiusura: nessun appuntamento per tutto il giorno.
            </Text>
            {closures.length ? (
              closures.map((c) => {
                const length = dayjs(c.to).diff(c.from, "day") + 1;
                return (
                  <Card key={c.ids.join()} withBorder padding="sm" radius="md">
                    <Group justify="space-between" wrap="nowrap">
                      <Group gap="xs" miw={0} flex={1}>
                        <CalendarX size={18} aria-hidden color="var(--mantine-color-red-7)" />
                        <Text fw={600}>{closureLabel(c)}</Text>
                        <Badge variant="light" color="gray">
                          {length === 1 ? "1 giorno" : `${length} giorni`}
                        </Badge>
                      </Group>
                      <RowActions
                        label={closureLabel(c)}
                        onEdit={() => setEditing({ kind: "closure", closure: c })}
                        onDelete={() => confirmDelete(c.ids, "questa chiusura")}
                        disabled={remove.isPending}
                      />
                    </Group>
                  </Card>
                );
              })
            ) : (
              <EmptyRow>Nessuna chiusura in programma.</EmptyRow>
            )}
          </Stack>

          <Stack gap="xs">
            <Title order={3} fz="md">
              Orari non disponibili
            </Title>
            <Text size="sm" c="dimmed">
              Giorni in cui solo alcuni orari non sono prenotabili.
            </Text>
            {blocks.length ? (
              blocks.map((b) => (
                <Card key={b.id} withBorder padding="sm" radius="md">
                  <Group justify="space-between" wrap="nowrap" align="flex-start">
                    <Stack gap={6} miw={0} flex={1}>
                      <Text fw={600} tt="capitalize">
                        {formatDay(b.date, "dddd D MMMM YYYY")}
                      </Text>
                      <Group gap={6}>
                        {b.times.map((t) => (
                          <Badge
                            key={t}
                            variant="light"
                            color="orange"
                            leftSection={<Clock size={12} aria-hidden />}
                          >
                            {t}
                          </Badge>
                        ))}
                      </Group>
                      {b.reason && (
                        <Text size="sm" c="dimmed">
                          {b.reason}
                        </Text>
                      )}
                    </Stack>
                    <RowActions
                      label={formatDay(b.date, "dddd D MMMM YYYY")}
                      onEdit={() => setEditing({ kind: "times", block: b })}
                      onDelete={() => confirmDelete([b.id], "gli orari bloccati di questo giorno")}
                      disabled={remove.isPending}
                    />
                  </Group>
                </Card>
              ))
            ) : (
              <EmptyRow>Nessun orario bloccato.</EmptyRow>
            )}
          </Stack>
        </>
      )}

      <ClosureModal
        opened={editing?.kind === "closure"}
        closure={editing?.kind === "closure" ? editing.closure : undefined}
        onClose={() => setEditing(null)}
      />
      <TimeBlockModal
        opened={editing?.kind === "times"}
        block={editing?.kind === "times" ? editing.block : undefined}
        onClose={() => setEditing(null)}
      />
    </Stack>
  );
}

function RowActions({
  label,
  onEdit,
  onDelete,
  disabled,
}: {
  label: string;
  onEdit: () => void;
  onDelete: () => void;
  disabled: boolean;
}) {
  return (
    <Group gap={4} wrap="nowrap" style={{ flexShrink: 0 }}>
      <ActionIcon variant="subtle" size="lg" aria-label={`Modifica: ${label}`} onClick={onEdit}>
        <Pencil size={16} aria-hidden />
      </ActionIcon>
      <ActionIcon
        variant="subtle"
        size="lg"
        color="red"
        aria-label={`Elimina: ${label}`}
        onClick={onDelete}
        disabled={disabled}
      >
        <Trash2 size={16} aria-hidden />
      </ActionIcon>
    </Group>
  );
}

function EmptyRow({ children }: { children: React.ReactNode }) {
  return (
    <Text size="sm" c="dimmed" fs="italic">
      {children}
    </Text>
  );
}
