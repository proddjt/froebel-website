"use client";

import {
  Anchor,
  Badge,
  Button,
  Card,
  Center,
  Divider,
  Group,
  HoverCard,
  VisuallyHidden,
  Loader,
  Stack,
  Text,
} from "@mantine/core";
import { modals } from "@mantine/modals";
import { Baby, CalendarDays, Check, Clock, Mail, Phone, X } from "lucide-react";
import dayjs from "dayjs";
import { useState } from "react";

import useMutationSetAppointmentStatus from "@/data/mutations/admin/useMutationSetAppointmentStatus";
import { useQueryPendingAppointments } from "@/data/queries/admin/useQueryPendingAppointments";
import type { Appointment } from "@/types/supabase/database.generated";
import AppointmentNotes from "../AppointmentNotes";
import ConfirmedOnDate from "../requests/ConfirmedOnDate";
import FilterBox, { type DateOrder } from "../requests/Filterbox";

/** Lowercase, without accents: "Nicolò" matches "nicolo". */
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** The ways a date may be typed in the search box: 2026-12-03, 03/12/2026, 3/12, 3 dicembre, mer 3 dic… */
const dateTexts = (date: string) => {
  const d = dayjs(date).locale("it");
  return [
    date,
    d.format("DD/MM/YYYY"),
    d.format("D/M/YYYY"),
    d.format("dddd D MMMM YYYY"),
    d.format("ddd D MMM YYYY"),
  ].map(normalize);
};

/**
 * Every word of the search must match the request: a word matches the first
 * or last name (substring), the child's age (exact number) or the date.
 */
const matchesSearch = (request: Appointment, search: string) => {
  const words = normalize(search).split(/\s+/).filter(Boolean);
  if (!words.length) return true;

  const names = [request.parent_firstname, request.parent_lastname].map(normalize);
  const dates = dateTexts(request.date);
  const age = String(request.age);

  return words.every(
    (word) =>
      word === age || names.some((n) => n.includes(word)) || dates.some((d) => d.includes(word)),
  );
};

const compareByDate = (a: Appointment, b: Appointment) =>
  a.date.localeCompare(b.date) || (a.time ?? "").localeCompare(b.time ?? "");

export default function Requests() {
  const { data: requests, isLoading } = useQueryPendingAppointments();
  const setStatus = useMutationSetAppointmentStatus();
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState<DateOrder>("asc");

  if (isLoading) {
    return (
      <Center py="md">
        <Loader size="sm" aria-label="Caricamento richieste" />
      </Center>
    );
  }

  if (!requests?.length) {
    return (
      <Text size="sm" c="dimmed" fs="italic">
        Nessuna richiesta in attesa.
      </Text>
    );
  }

  const confirmDeny = (request: Appointment) =>
    modals.openConfirmModal({
      title: "Rifiutare la richiesta?",
      children: (
        <Text size="sm">
          La richiesta di {request.parent_firstname} {request.parent_lastname} verrà rifiutata e
          l&apos;orario tornerà prenotabile.
        </Text>
      ),
      labels: { confirm: "Rifiuta", cancel: "Annulla" },
      confirmProps: { color: "red" },
      centered: true,
      onConfirm: () => setStatus.mutate({ id: request.id, status: "DENIED" }),
    });

  const confirmAccept = (request: Appointment) =>
    modals.openConfirmModal({
      title: "Accettare la richiesta?",
      children: (
        <Stack gap="sm">
          <Text size="sm">
            L&apos;appuntamento di {request.parent_firstname} {request.parent_lastname} del{" "}
            {dayjs(request.date).locale("it").format("dddd D MMMM YYYY")}
            {request.time ? ` alle ${request.time}` : " (tutto il giorno)"} sarà confermato.
          </Text>
          <Divider />
          <ConfirmedOnDate date={request.date} time={request.time} />
        </Stack>
      ),
      labels: { confirm: "Accetta", cancel: "Annulla" },
      confirmProps: { color: "green" },
      centered: true,
      onConfirm: () => setStatus.mutate({ id: request.id, status: "CONFIRMED" }),
    });

  const visible = requests
    .filter((r) => matchesSearch(r, search))
    .sort((a, b) => (order === "asc" ? compareByDate(a, b) : compareByDate(b, a)));

  const total = requests.length === 1 ? "1 richiesta" : `${requests.length} richieste`;

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="end" gap="xs">
        <Text size="sm" c="dimmed" aria-live="polite">
          {search.trim() ? `${visible.length} di ${total}` : total} in attesa di risposta.
        </Text>
        <FilterBox
          search={search}
          onSearchChange={setSearch}
          order={order}
          onOrderChange={setOrder}
        />
      </Group>
      {!visible.length && (
        <Text size="sm" c="dimmed" fs="italic">
          Nessuna richiesta corrisponde alla ricerca.
        </Text>
      )}
      {visible.map((r) => {
        const busy = setStatus.isPending && setStatus.variables?.id === r.id;
        return (
          <RequestCard
            key={r.id}
            request={r}
            accepting={busy && setStatus.variables?.status === "CONFIRMED"}
            denying={busy && setStatus.variables?.status === "DENIED"}
            onAccept={() => confirmAccept(r)}
            onDeny={() => confirmDeny(r)}
          />
        );
      })}
    </Stack>
  );
}

type RequestCardProps = {
  request: Appointment;
  accepting: boolean;
  denying: boolean;
  onAccept: () => void;
  onDeny: () => void;
};

function RequestCard({ request, accepting, denying, onAccept, onDeny }: RequestCardProps) {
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
                {/* A button, so the card also opens on keyboard focus and on tap. */}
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
              {/* The dropdown mounts only while open, so the query runs on hover. */}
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
            {isPast && (
              <Badge variant="outline" color="orange.9" size="sm">
                Data passata
              </Badge>
            )}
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

        {/* Full width under the details on narrow screens. */}
        <Group gap="xs" wrap="nowrap" grow w={{ base: "100%", xs: "auto" }}>
          {/* Shade 9: the default red/green text is below AA contrast. */}
          <Button
            color="red.9"
            variant="outline"
            leftSection={<X size={16} aria-hidden />}
            onClick={onDeny}
            loading={denying}
            disabled={accepting}
            aria-label={`Rifiuta la richiesta di ${name}`}
          >
            Rifiuta
          </Button>
          <Button
            // Filled: autoContrast puts dark text on it (light green on green fails AA).
            color="green"
            variant="filled"
            leftSection={<Check size={16} aria-hidden />}
            onClick={onAccept}
            loading={accepting}
            disabled={denying}
            aria-label={`Accetta la richiesta di ${name}`}
          >
            Accetta
          </Button>
        </Group>
      </Group>
    </Card>
  );
}
