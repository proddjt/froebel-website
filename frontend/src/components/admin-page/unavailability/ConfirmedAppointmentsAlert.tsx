"use client";

import { Alert } from "@mantine/core";
import { TriangleAlert } from "lucide-react";

/** Warns about `count` confirmed appointments; `children` replaces the default "in questo periodo" text. */
export default function ConfirmedAppointmentsAlert({
  count,
  children,
}: {
  count: number;
  children?: React.ReactNode;
}) {
  if (!count) return null;

  return (
    <Alert
      color="orange"
      variant="light"
      title="Appuntamenti già confermati"
      icon={<TriangleAlert size={18} aria-hidden />}
    >
      {children ??
        (count === 1
          ? "C'è 1 appuntamento confermato in questo periodo."
          : `Ci sono ${count} appuntamenti confermati in questo periodo.`)}
    </Alert>
  );
}
