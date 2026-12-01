"use client";

import { Accordion, Stack, Text } from "@mantine/core";
import { BookBookmark, Wrench } from "lucide-react";
import ParamsConfig from "./panels/ParamsConfig";
import Requests from "./panels/Requests";

const PANELS = [
  {
    icon: <BookBookmark color="var(--mantine-primary-color-filled" />,
    title: "Richieste appuntamenti",
    panel: <Requests />,
    value: "requests",
  },
  {
    icon: <Wrench color="var(--mantine-primary-color-filled" />,
    title: "Configurazione parametri",
    panel: <ParamsConfig />,
    value: "params_config",
  },
];

export default function AppointmentsConfig() {
  const items = PANELS.map((p) => (
    <Accordion.Item key={p.value} value={p.value}>
      <Accordion.Control icon={p.icon}>
        <Text fw="bolder">{p.title}</Text>
      </Accordion.Control>
      <Accordion.Panel>{p.panel}</Accordion.Panel>
    </Accordion.Item>
  ));

  return (
    <Stack flex={1}>
      <Accordion variant="contained" order={3}>
        {items}
      </Accordion>
    </Stack>
  );
}
