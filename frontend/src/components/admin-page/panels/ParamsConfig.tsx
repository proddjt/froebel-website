"use client";

import {
  Alert,
  Button,
  Center,
  Chip,
  Group,
  Input,
  Loader,
  NumberInput,
  SimpleGrid,
  Stack,
  Switch,
  Title,
} from "@mantine/core";
import { TimeInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { Clock, Info } from "lucide-react";

import type { ConfigParamsValues } from "@/data/actions/admin/params";
import useMutationSaveConfigParams from "@/data/mutations/admin/useMutationSaveConfigParams";
import { useQueryConfigParams } from "@/data/queries/admin/useQueryConfigParams";
import { useQueryUpcomingConfirmedAppointmentSlots } from "@/data/queries/admin/useQueryConfirmedAppointmentSlots";
import { isOutsideConfig } from "@/lib/booking/slots";
import type { ConfigParams } from "@/types/supabase/database.generated";
import ConfirmedAppointmentsAlert from "../unavailability/ConfirmedAppointmentsAlert";

const WORK_DAYS = [
  { value: "monday", label: "Lunedì" },
  { value: "tuesday", label: "Martedì" },
  { value: "wednesday", label: "Mercoledì" },
  { value: "thursday", label: "Giovedì" },
  { value: "friday", label: "Venerdì" },
  { value: "saturday", label: "Sabato" },
  { value: "sunday", label: "Domenica" },
];

const DEFAULT_VALUES: ConfigParamsValues = {
  day_start_time: "09:00",
  day_end_time: "17:00",
  lunch_start_time: "13:00",
  lunch_end_time: "14:00",
  available_work_days: ["monday", "tuesday", "wednesday", "thursday", "friday"],
  appointment_minutes_duration: 30,
};

type FormValues = {
  day_start_time: string;
  day_end_time: string;
  has_lunch_break: boolean;
  lunch_start_time: string;
  lunch_end_time: string;
  available_work_days: string[];
  appointment_minutes_duration: number | string;
};

const toMinutes = (time: string) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
const requiredTime = (value: string) => (TIME_PATTERN.test(value) ? null : "Inserisci un orario");

const toFormValues = (params: ConfigParamsValues): FormValues => ({
  day_start_time: params.day_start_time,
  day_end_time: params.day_end_time,
  has_lunch_break: params.lunch_start_time !== null,
  lunch_start_time: params.lunch_start_time ?? DEFAULT_VALUES.lunch_start_time!,
  lunch_end_time: params.lunch_end_time ?? DEFAULT_VALUES.lunch_end_time!,
  available_work_days: params.available_work_days,
  appointment_minutes_duration: params.appointment_minutes_duration,
});

const toParams = (values: FormValues): ConfigParamsValues => ({
  day_start_time: values.day_start_time,
  day_end_time: values.day_end_time,
  lunch_start_time: values.has_lunch_break ? values.lunch_start_time : null,
  lunch_end_time: values.has_lunch_break ? values.lunch_end_time : null,
  available_work_days: WORK_DAYS.map((d) => d.value).filter((d) =>
    values.available_work_days.includes(d),
  ),
  appointment_minutes_duration: Number(values.appointment_minutes_duration),
});

export default function ParamsConfig() {
  const { data, isLoading } = useQueryConfigParams();

  if (isLoading) {
    return (
      <Center py="md">
        <Loader size="sm" aria-label="Caricamento parametri" />
      </Center>
    );
  }

  if (!data) {
    return (
      <Alert color="red" variant="light" role="alert">
        Impossibile caricare i parametri. Ricarica la pagina e riprova.
      </Alert>
    );
  }

  return <ParamsForm key={data.params?.id ?? "new"} params={data.params} />;
}

function ParamsForm({ params }: { params: ConfigParams | null }) {
  const save = useMutationSaveConfigParams();

  const form = useForm<FormValues>({
    mode: "controlled",
    initialValues: toFormValues(params ?? DEFAULT_VALUES),

    validate: {
      day_start_time: requiredTime,
      day_end_time: (value, values) =>
        requiredTime(value) ??
        (toMinutes(value) > toMinutes(values.day_start_time)
          ? null
          : "Deve essere dopo l'inizio della giornata"),
      lunch_start_time: (value, values) => {
        if (!values.has_lunch_break) return null;
        return (
          requiredTime(value) ??
          (toMinutes(value) > toMinutes(values.day_start_time) &&
          toMinutes(value) < toMinutes(values.day_end_time)
            ? null
            : "Deve essere compreso nella giornata lavorativa")
        );
      },
      lunch_end_time: (value, values) => {
        if (!values.has_lunch_break) return null;
        return (
          requiredTime(value) ??
          (toMinutes(value) <= toMinutes(values.lunch_start_time)
            ? "Deve essere dopo l'inizio della pausa"
            : toMinutes(value) >= toMinutes(values.day_end_time)
              ? "Deve essere prima della fine della giornata"
              : null)
        );
      },
      available_work_days: (value) => (value.length ? null : "Seleziona almeno un giorno"),
      appointment_minutes_duration: (value, values) => {
        const minutes = Number(value);
        if (!Number.isInteger(minutes) || minutes <= 0) return "Inserisci una durata valida";
        const dayLength = toMinutes(values.day_end_time) - toMinutes(values.day_start_time);
        return dayLength > 0 && minutes > dayLength
          ? "Non può superare la durata della giornata"
          : null;
      },
    },
  });

  // Upcoming confirmed appointments the edited configuration would exclude and
  // the saved one doesn't (appointments already outside it aren't counted again).
  const { data: appointments } = useQueryUpcomingConfirmedAppointmentSlots();
  const edited = toParams(form.values);
  const excluded = (appointments ?? []).filter(
    (a) => isOutsideConfig(a, edited) && !(params && isOutsideConfig(a, params)),
  ).length;

  const handleSubmit = (values: FormValues) => {
    save.mutate(
      { id: params?.id ?? null, values: toParams(values) },
      { onSuccess: () => form.resetDirty() },
    );
  };

  const clockIcon = <Clock size={16} aria-hidden />;

  return (
    <form noValidate onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="lg">
        {!params && (
          <Alert color="blue" variant="light" icon={<Info size={18} aria-hidden />}>
            Nessuna configurazione salvata: questi sono valori predefiniti. Salvali per attivare le
            prenotazioni.
          </Alert>
        )}

        <Stack gap="xs">
          <Title order={3} fz="md">
            Giornata lavorativa
          </Title>
          <SimpleGrid cols={{ base: 1, sm: 2 }}>
            <TimeInput
              required
              label="Inizio"
              description="Primo orario prenotabile"
              leftSection={clockIcon}
              key={form.key("day_start_time")}
              {...form.getInputProps("day_start_time")}
            />
            <TimeInput
              required
              label="Fine"
              description="Fine della giornata lavorativa"
              leftSection={clockIcon}
              key={form.key("day_end_time")}
              {...form.getInputProps("day_end_time")}
            />
          </SimpleGrid>
        </Stack>

        <Stack gap="xs">
          <Switch
            label="Pausa pranzo"
            description="Nessun appuntamento durante la pausa"
            key={form.key("has_lunch_break")}
            {...form.getInputProps("has_lunch_break", { type: "checkbox" })}
          />
          {form.values.has_lunch_break && (
            <SimpleGrid cols={{ base: 1, sm: 2 }}>
              <TimeInput
                required
                label="Inizio pausa"
                leftSection={clockIcon}
                key={form.key("lunch_start_time")}
                {...form.getInputProps("lunch_start_time")}
              />
              <TimeInput
                required
                label="Fine pausa"
                leftSection={clockIcon}
                key={form.key("lunch_end_time")}
                {...form.getInputProps("lunch_end_time")}
              />
            </SimpleGrid>
          )}
        </Stack>

        <Input.Wrapper
          id="work-days"
          labelElement="div"
          withAsterisk
          label="Giorni prenotabili"
          error={form.errors.available_work_days}
        >
          <Chip.Group
            multiple
            value={form.values.available_work_days}
            onChange={(value) => form.setFieldValue("available_work_days", value)}
          >
            <Group
              gap="xs"
              mt={6}
              role="group"
              aria-labelledby="work-days-label"
              aria-describedby={form.errors.available_work_days ? "work-days-error" : undefined}
            >
              {WORK_DAYS.map((day) => (
                <Chip key={day.value} value={day.value}>
                  {day.label}
                </Chip>
              ))}
            </Group>
          </Chip.Group>
        </Input.Wrapper>

        <NumberInput
          required
          label="Durata appuntamento"
          description="In minuti"
          min={1}
          step={5}
          allowDecimal={false}
          allowNegative={false}
          suffix=" min"
          maw={240}
          key={form.key("appointment_minutes_duration")}
          {...form.getInputProps("appointment_minutes_duration")}
        />

        <ConfirmedAppointmentsAlert count={excluded}>
          {excluded === 1
            ? "La nuova configurazione esclude 1 appuntamento già confermato."
            : `La nuova configurazione esclude ${excluded} appuntamenti già confermati.`}
        </ConfirmedAppointmentsAlert>

        <Group justify="flex-end">
          <Button
            variant="default"
            onClick={() => form.reset()}
            disabled={!form.isDirty() || save.isPending}
          >
            Annulla modifiche
          </Button>
          <Button type="submit" loading={save.isPending} disabled={!!params && !form.isDirty()}>
            Salva
          </Button>
        </Group>
      </Stack>
    </form>
  );
}
