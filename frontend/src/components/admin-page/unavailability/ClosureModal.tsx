"use client";

import { Button, Group, Modal, Stack, Text } from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { CalendarRange } from "lucide-react";
import dayjs from "dayjs";

import useMutationSaveClosure from "@/data/mutations/admin/useMutationSaveClosure";

/** Consecutive whole-day closed days, shown and edited as one closure. */
export type Closure = { ids: number[]; from: string; to: string };

type Props = {
  opened: boolean;
  /** The closure being edited; undefined to create a new one. */
  closure?: Closure;
  onClose: () => void;
};

type FormValues = { range: [string | null, string | null] };

export default function ClosureModal({ opened, closure, onClose }: Props) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={closure ? "Modifica chiusura" : "Nuova chiusura"}
      centered
    >
      {/* Mounted only while open, so the form starts from `closure` every time. */}
      {opened && (
        <ClosureForm key={closure?.ids.join() ?? "new"} closure={closure} onDone={onClose} />
      )}
    </Modal>
  );
}

function ClosureForm({ closure, onDone }: { closure?: Closure; onDone: () => void }) {
  const save = useMutationSaveClosure();

  const form = useForm<FormValues>({
    mode: "controlled",
    initialValues: { range: closure ? [closure.from, closure.to] : [null, null] },
    validate: {
      range: ([from, to]) => (from && to ? null : "Seleziona il primo e l'ultimo giorno"),
    },
  });

  const [from, to] = form.values.range;
  const days = from && to ? dayjs(to).diff(from, "day") + 1 : 0;

  const handleSubmit = ({ range: [from, to] }: FormValues) => {
    if (!from || !to) return;
    save.mutate({ replaceIds: closure?.ids ?? [], from, to }, { onSuccess: onDone });
  };

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <Text size="sm" c="dimmed">
          Nei giorni selezionati non si potranno prenotare appuntamenti. Gli orari bloccati già
          presenti in questi giorni saranno sostituiti dalla chiusura.
        </Text>

        <DatePickerInput
          type="range"
          allowSingleDateInRange
          withAsterisk
          label="Giorni di chiusura"
          placeholder="Dal… al…"
          valueFormat="ddd D MMM YYYY"
          minDate={dayjs().format("YYYY-MM-DD")}
          leftSection={<CalendarRange size={16} aria-hidden />}
          {...form.getInputProps("range")}
        />

        {days > 0 && (
          <Text size="sm">{days === 1 ? "1 giorno" : `${days} giorni`} di chiusura</Text>
        )}

        <Group justify="flex-end">
          <Button variant="default" onClick={onDone} disabled={save.isPending}>
            Annulla
          </Button>
          <Button type="submit" loading={save.isPending}>
            Salva
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
