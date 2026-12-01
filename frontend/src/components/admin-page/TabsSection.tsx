"use client";

import { PAYLOAD_ADMIN_PATH } from "@/lib/staff-routes";
import { Alert, Stack, Tabs } from "@mantine/core";
import { CalendarCog, LayoutDashboard } from "lucide-react";

export default function TabsSection({ hasCMS }: { hasCMS: boolean }) {
  return (
    <Stack h="100%" flex={1}>
      <Tabs
        keepMounted={false}
        flex={1}
        variant="pills"
        orientation="vertical"
        defaultValue="appointments"
        w="100%"
      >
        <Tabs.List w="100%">
          <Tabs.Tab value="appointments" leftSection={<CalendarCog size={22} aria-hidden />}>
            Gestione appuntamenti
          </Tabs.Tab>
          <Tabs.Tab
            value="messages"
            leftSection={<LayoutDashboard size={22} aria-hidden />}
            renderRoot={(props) => <a href={PAYLOAD_ADMIN_PATH} {...props} />}
            disabled={!hasCMS}
          >
            Gestione contenuti
          </Tabs.Tab>
        </Tabs.List>
      </Tabs>
      {!hasCMS && (
        <Alert color="orange" variant="light" role="alert">
          Il tuo account non ha accesso alla gestione contenuti. Chiedi a un amministratore di
          abilitarlo.
        </Alert>
      )}
    </Stack>
  );
}
