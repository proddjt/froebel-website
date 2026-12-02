"use client";

import { Button, Center, Divider, Group, Loader, Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { Check, X } from "lucide-react";
import dayjs from "dayjs";
import { useState } from "react";

import useMutationSetAppointmentStatus from "@/data/mutations/admin/useMutationSetAppointmentStatus";
import { useQueryPendingAppointments } from "@/data/queries/admin/useQueryPendingAppointments";
import type { Appointment } from "@/types/supabase/database.generated";
import ConfirmedOnDate from "../requests/ConfirmedOnDate";
import openDenyRequestModal from "../requests/DenyRequestModal";
import FilterBox, { type DateOrder } from "../requests/Filterbox";
import RequestCard from "../requests/RequestCard";
import { compareByDate, matchesSearch } from "../requests/search";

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
    openDenyRequestModal({
      request,
      // TODO: the reason is required but not used yet (placeholder until the
      // feature that consumes it exists); it is neither sent nor saved.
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
            actions={
              <RequestActions
                name={`${r.parent_firstname} ${r.parent_lastname}`}
                accepting={busy && setStatus.variables?.status === "CONFIRMED"}
                denying={busy && setStatus.variables?.status === "DENIED"}
                onAccept={() => confirmAccept(r)}
                onDeny={() => confirmDeny(r)}
              />
            }
          />
        );
      })}
    </Stack>
  );
}

type RequestActionsProps = {
  name: string;
  accepting: boolean;
  denying: boolean;
  onAccept: () => void;
  onDeny: () => void;
};

function RequestActions({ name, accepting, denying, onAccept, onDeny }: RequestActionsProps) {
  return (
    <Group gap="xs" wrap="nowrap" grow preventGrowOverflow={false} w={{ base: "100%", xs: "auto" }}>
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
  );
}
