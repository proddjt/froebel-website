"use client";

import { Alert } from "@mantine/core";
import { TriangleAlert } from "lucide-react";

export default function ConfirmedAppointmentsAlert({ count }: { count: number }) {
  if (!count) return null;

  return (
    <Alert
      color="orange"
      variant="light"
      title="Appuntamenti già confermati"
      icon={<TriangleAlert size={18} aria-hidden />}
    >
      {count === 1
        ? "C'è 1 appuntamento confermato in questo periodo."
        : `Ci sono ${count} appuntamenti confermati in questo periodo.`}
    </Alert>
  );
}
