"use client";

import { PAYLOAD_ADMIN_PATH, STAFF_DASHBOARD_PATH } from "@/lib/staff-routes";
import { Alert, Box, Flex, NavLink, Stack, VisuallyHidden } from "@mantine/core";
import { CalendarCog, LayoutDashboard } from "lucide-react";

import classes from "./TabsSection.module.css";

const navLinkClasses = { root: classes.root, label: classes.label, section: classes.section };

/** Short label on mobile, full label from md (the hidden one is display: none, so never read twice). */
const responsiveLabel = (short: string, full: string) => (
  <>
    <Box component="span" hiddenFrom="md">
      {short}
    </Box>
    <Box component="span" visibleFrom="md">
      {full}
    </Box>
  </>
);

const icon = (Icon: typeof CalendarCog) => <Icon size={18} aria-hidden />;

/**
 * Staff-area navigation. These are links between pages, not tabs (there are no
 * tab panels), so they're a <nav> of links. One compact row on mobile, a
 * column from md.
 */
export default function TabsSection({ hasCMS }: { hasCMS: boolean }) {
  return (
    <Stack flex={{ base: "none", md: 1 }} gap="xs" miw={{ md: 220 }}>
      <Flex
        component="nav"
        aria-label="Area staff"
        direction={{ base: "row", md: "column" }}
        wrap="nowrap"
        gap={4}
      >
        <NavLink
          href={STAFF_DASHBOARD_PATH}
          active
          aria-current="page"
          variant="filled"
          label={responsiveLabel("Appuntamenti", "Gestione appuntamenti")}
          leftSection={icon(CalendarCog)}
          classNames={navLinkClasses}
        />
        {hasCMS ? (
          // Plain <a>: /admin is another root layout (docs/frontend.md § 4).
          <NavLink
            href={PAYLOAD_ADMIN_PATH}
            label={responsiveLabel("Contenuti", "Gestione contenuti")}
            leftSection={icon(LayoutDashboard)}
            classNames={navLinkClasses}
          />
        ) : (
          // Not a link: a disabled <a> would still be focusable and announced as a link.
          <NavLink
            component="button"
            disabled
            label={
              <>
                {responsiveLabel("Contenuti", "Gestione contenuti")}
                {/* The "Non disponibile" description and the alert are hidden on mobile. */}
                <VisuallyHidden component="span" hiddenFrom="md">
                  {" "}
                  (non disponibile)
                </VisuallyHidden>
              </>
            }
            description={
              <Box component="span" visibleFrom="md">
                Non disponibile
              </Box>
            }
            leftSection={icon(LayoutDashboard)}
            classNames={navLinkClasses}
          />
        )}
      </Flex>
      {!hasCMS && (
        <Alert color="orange" variant="light" p="xs" visibleFrom="md">
          Il tuo account non ha accesso alla gestione contenuti. Chiedi a un amministratore di
          abilitarlo.
        </Alert>
      )}
    </Stack>
  );
}
