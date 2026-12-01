"use client";

import { Burger, Button, Group, Text } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { CircleUserRound, LogOut } from "lucide-react";

export default function UserSection({ email }: { email?: string }) {
  const [opened, { toggle }] = useDisclosure();
  return (
    <>
      <Group visibleFrom="md" justify="end" gap="xs">
        <Group gap="xs">
          <CircleUserRound color="var(--mantine-primary-color-filled)" />
          <Text fw="bold">{email || "Utente sconosciuto"}</Text>
        </Group>
        <Button
          justify="center"
          leftSection={<LogOut size={12} aria-hidden />}
          size="compact-sm"
          styles={{ section: { marginInlineEnd: 4, marginInlineStart: 4 } }}
        >
          Esci
        </Button>
      </Group>

      <Group hiddenFrom="md" justify="end">
        <Burger opened={opened} onClick={toggle} aria-label="Navigazione toggle" size="sm" />
      </Group>
    </>
  );
}
