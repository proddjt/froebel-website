"use client";

import { Burger, Button, Group, Menu, Text, VisuallyHidden } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { CircleUserRound, LogOut } from "lucide-react";

import { STAFF_LOGOUT_PATH } from "@/lib/staff-routes";

/**
 * Logged-in user and logout. The logout URL is a plain <a>, never next/link:
 * it must not be prefetched (docs/frontend.md § 4).
 */
export default function UserSection({ email }: { email?: string }) {
  const [opened, { toggle, close }] = useDisclosure();

  // Logged out (login page, or while the session loads): nothing to show or do.
  if (!email) return null;

  return (
    <>
      <Group visibleFrom="md" justify="end" gap="xs" wrap="nowrap" miw={0}>
        <Group gap="xs" wrap="nowrap" miw={0}>
          <CircleUserRound color="var(--mantine-primary-color-filled)" aria-hidden />
          <Text fw="bold" truncate>
            <VisuallyHidden component="span">Utente: </VisuallyHidden>
            {email}
          </Text>
        </Group>
        <Button
          component="a"
          href={STAFF_LOGOUT_PATH}
          leftSection={<LogOut size={14} aria-hidden />}
          size="compact-sm"
        >
          Esci
        </Button>
      </Group>

      <Group hiddenFrom="md" justify="end">
        <Menu opened={opened} onClose={close} position="bottom-end" width={260} shadow="md">
          <Menu.Target>
            <Burger
              opened={opened}
              onClick={toggle}
              aria-label={opened ? "Chiudi menu utente" : "Apri menu utente"}
              size="sm"
            />
          </Menu.Target>
          <Menu.Dropdown>
            <Menu.Label>
              <Group gap={6} wrap="nowrap">
                <CircleUserRound size={14} aria-hidden />
                <Text size="sm" truncate>
                  {email}
                </Text>
              </Group>
            </Menu.Label>
            <Menu.Item
              component="a"
              href={STAFF_LOGOUT_PATH}
              leftSection={<LogOut size={16} aria-hidden />}
            >
              Esci
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </Group>
    </>
  );
}
