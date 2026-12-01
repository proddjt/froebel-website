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
  Modal,
  Stack,
  Text,
  Textarea,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { CalendarDays, Info } from "lucide-react";
import dayjs from "dayjs";

import useMutationSaveTimeBlock from "@/data/mutations/admin/useMutationSaveTimeBlock";
import { useQueryConfigParams } from "@/data/queries/admin/useQueryConfigParams";
import { buildDaySlots } from "@/lib/booking/slots";

/** One day on which only some times are blocked. */
export type TimeBlock = { id: number; date: string; times: string[]; reason: string | null };

type Props = {
  opened: boolean;
  /** The block being edited; undefined to create a new one. */
  block?: TimeBlock;
  onClose: () => void;
};

type FormValues = { date: string | null; times: string[]; reason: string };

export default function TimeBlockModal({ opened, block, onClose }: Props) {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={block ? "Modifica orari bloccati" : "Blocca orari"}
      centered
      size="lg"
    >
      {/* Mounted only while open, so the form starts from `block` every time. */}
      {opened && <TimeBlockForm key={block?.id ?? "new"} block={block} onDone={onClose} />}
    </Modal>
  );
}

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
