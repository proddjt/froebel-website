"use client";

import {
  Alert,
  Anchor,
  Button,
  Center,
  Chip,
  Group,
  Input,
  Loader,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";
import { CalendarDays, Info } from "lucide-react";
import dayjs from "dayjs";

import useMutationSaveTimeBlock from "@/data/mutations/admin/useMutationSaveTimeBlock";
import { useQueryConfigParams } from "@/data/queries/admin/useQueryConfigParams";
import { useQueryConfirmedAppointmentSlots } from "@/data/queries/admin/useQueryConfirmedAppointmentSlots";
import { buildDaySlots } from "@/lib/booking/slots";
import ConfirmedAppointmentsAlert from "./ConfirmedAppointmentsAlert";

export type TimeBlock = { id: number; date: string; times: string[]; reason: string | null };

type FormValues = { date: string | null; times: string[]; reason: string };

function TimeBlockForm({ block, onDone }: { block?: TimeBlock; onDone: () => void }) {
  const save = useMutationSaveTimeBlock();
  const { data: config, isLoading } = useQueryConfigParams();

  const form = useForm<FormValues>({
    mode: "controlled",
    initialValues: {
      date: block?.date ?? null,
      times: block?.times ?? [],
      reason: block?.reason ?? "",
    },
    validate: {
      date: (value) => (value ? null : "Seleziona un giorno"),
      times: (value) => (value.length ? null : "Seleziona almeno un orario"),
    },
  });

  // Bookable slots from the parameters, plus any saved time no longer on that
  // grid (e.g. after the appointment length changed), so it can be unticked.
  const slots = config?.params ? buildDaySlots(config.params) : [];
  const options = [...new Set([...slots, ...(block?.times ?? [])])].sort();

  // Confirmed appointments at a blocked time; one without a time takes the whole day.
  const { date, times } = form.values;
  const { data: appointments } = useQueryConfirmedAppointmentSlots(date, date);
  const clashes = times.length
    ? (appointments ?? []).filter((a) => a.time === null || times.includes(a.time)).length
    : 0;

  const handleSubmit = ({ date, times, reason }: FormValues) => {
    if (!date) return;
    save.mutate({ id: block?.id ?? null, date, times, reason }, { onSuccess: onDone });
  };

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <DatePickerInput
          withAsterisk
          label="Giorno"
          placeholder="Seleziona un giorno"
          valueFormat="dddd D MMMM YYYY"
          minDate={dayjs().format("YYYY-MM-DD")}
          leftSection={<CalendarDays size={16} aria-hidden />}
          {...form.getInputProps("date")}
        />

        <Input.Wrapper
          id="blocked-times"
          labelElement="div"
          withAsterisk
          label="Orari non disponibili"
          description="Gli altri orari del giorno restano prenotabili"
          error={form.errors.times}
        >
          {isLoading ? (
            <Center py="sm">
              <Loader size="sm" aria-label="Caricamento orari" />
            </Center>
          ) : options.length ? (
            <>
              <Group gap="xs" mt={6}>
                <Anchor
                  component="button"
                  type="button"
                  size="sm"
                  onClick={() => form.setFieldValue("times", options)}
                >
                  Seleziona tutti
                </Anchor>
                <Text size="sm" c="dimmed" aria-hidden>
                  ·
                </Text>
                <Anchor
                  component="button"
                  type="button"
                  size="sm"
                  onClick={() => form.setFieldValue("times", [])}
                >
                  Nessuno
                </Anchor>
              </Group>
              <Chip.Group
                multiple
                value={form.values.times}
                onChange={(value) => form.setFieldValue("times", value)}
              >
                <Group
                  gap="xs"
                  mt="xs"
                  role="group"
                  aria-labelledby="blocked-times-label"
                  aria-describedby={
                    form.errors.times
                      ? "blocked-times-description blocked-times-error"
                      : "blocked-times-description"
                  }
                >
                  {options.map((time) => (
                    <Chip key={time} value={time} size="sm">
                      {time}
                    </Chip>
                  ))}
                </Group>
              </Chip.Group>
            </>
          ) : (
            <Alert mt={6} color="orange" variant="light" icon={<Info size={18} aria-hidden />}>
              Nessun orario disponibile: imposta prima gli orari della giornata in
              &quot;Configurazione parametri&quot;.
            </Alert>
          )}
        </Input.Wrapper>

        <ConfirmedAppointmentsAlert count={clashes} />

        <Textarea
          label="Motivo"
          description="Nota interna, non visibile alle famiglie"
          autosize
          minRows={2}
          maxRows={4}
          {...form.getInputProps("reason")}
        />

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

interface OpenTimeBlockModalProps {
  block?: TimeBlock;
}

export default function openTimeBlockModal(props: OpenTimeBlockModalProps) {
  modals.open({
    title: props.block ? "Modifica orari bloccati" : "Blocca orari",
    centered: true,
    size: "lg",
    children: <TimeBlockForm block={props.block} onDone={() => modals.closeAll()} />,
  });
}
