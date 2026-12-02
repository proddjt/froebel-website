"use client";

import { Badge, Center, Group, Loader, Stack, Text } from "@mantine/core";
import { useState } from "react";

import { useQueryDeniedAppointments } from "@/data/queries/admin/useQueryDeniedAppointments";
import FilterBox, { type DateOrder } from "../requests/Filterbox";
import RequestCard from "../requests/RequestCard";
import { compareByDate, matchesSearch } from "../requests/search";

/** Read-only list of the requests staff turned down. */
export default function DeniedRequests() {
  const { data: requests, isLoading } = useQueryDeniedAppointments();
  const [search, setSearch] = useState("");
  // Most recent first: older refusals matter less.
  const [order, setOrder] = useState<DateOrder>("desc");

  if (isLoading) {
    return (
      <Center py="md">
        <Loader size="sm" aria-label="Caricamento richieste rifiutate" />
      </Center>
    );
  }

  if (!requests?.length) {
    return (
      <Text size="sm" c="dimmed" fs="italic">
        Nessuna richiesta rifiutata.
      </Text>
    );
  }

  const visible = requests
    .filter((r) => matchesSearch(r, search))
    .sort((a, b) => (order === "asc" ? compareByDate(a, b) : compareByDate(b, a)));

  const total =
    requests.length === 1 ? "1 richiesta rifiutata" : `${requests.length} richieste rifiutate`;

  return (
    <Stack gap="xs">
      <Group justify="space-between" align="end" gap="xs">
        <Text size="sm" c="dimmed" aria-live="polite">
          {search.trim() ? `${visible.length} di ${total}` : total}.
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
      {visible.map((r) => (
        <RequestCard
          key={r.id}
          request={r}
          statusBadge={
            <Badge variant="light" color="red" size="sm">
              Rifiutata
            </Badge>
          }
        />
      ))}
    </Stack>
  );
}
