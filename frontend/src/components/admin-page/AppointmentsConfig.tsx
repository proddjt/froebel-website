"use client";

import { Accordion, Stack, Text } from "@mantine/core";
import { BookBookmark, CalendarOff, CalendarX2, Wrench } from "lucide-react";
import DeniedRequests from "./panels/DeniedRequests";
import ParamsConfig from "./panels/ParamsConfig";
import Requests from "./panels/Requests";
import UnavailabilityConfig from "./panels/UnavailabilityConfig";

const PANELS = [
  {
    icon: <BookBookmark color="var(--mantine-primary-color-filled)" aria-hidden />,
    title: "Richieste appuntamenti",
    panel: <Requests />,
    value: "requests",
  },
  {
    icon: <CalendarX2 color="var(--mantine-primary-color-filled)" aria-hidden />,
    title: "Richieste rifiutate",
    panel: <DeniedRequests />,
    value: "denied_requests",
  },
  {
    icon: <CalendarOff color="var(--mantine-primary-color-filled)" aria-hidden />,
    title: "Giorni e orari non disponibili",
    panel: <UnavailabilityConfig />,
    value: "unavailability",
  },
  {
    icon: <Wrench color="var(--mantine-primary-color-filled)" aria-hidden />,
    title: "Configurazione parametri",
    panel: <ParamsConfig />,
    value: "params_config",
  },
];

export default function AppointmentsConfig() {
  const items = PANELS.map((p) => (
    <Accordion.Item key={p.value} value={p.value}>
      <Accordion.Control icon={p.icon}>
        <Text fw="bolder" span>
          {p.title}
        </Text>
      </Accordion.Control>
      <Accordion.Panel>{p.panel}</Accordion.Panel>
    </Accordion.Item>
  ));

  return (
    <Stack flex={1}>
      <Accordion variant="contained" order={2}>
        {items}
      </Accordion>
    </Stack>
  );
}
