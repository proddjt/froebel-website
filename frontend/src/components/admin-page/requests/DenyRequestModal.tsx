"use client";

import { Button, Group, Stack, Text, Textarea } from "@mantine/core";
import { useForm } from "@mantine/form";
import { modals } from "@mantine/modals";

import type { Appointment } from "@/types/supabase/database.generated";

type FormValues = { reason: string };

type DenyRequestFormProps = {
  request: Appointment;
  onConfirm: (reason: string) => void;
  onCancel: () => void;
};

function DenyRequestForm({ request, onConfirm, onCancel }: DenyRequestFormProps) {
  const form = useForm<FormValues>({
    mode: "controlled",
    initialValues: { reason: "" },
    validate: {
      reason: (value) => (value.trim() ? null : "Indica il motivo del rifiuto"),
    },
  });

  return (
    <form noValidate onSubmit={form.onSubmit(({ reason }) => onConfirm(reason.trim()))}>
      <Stack>
        <Text size="sm">
          La richiesta di {request.parent_firstname} {request.parent_lastname} verrà rifiutata e
          l&apos;orario tornerà prenotabile.
        </Text>

        <Textarea
          withAsterisk
          data-autofocus
          label="Motivo del rifiuto"
          autosize
          minRows={2}
          maxRows={5}
          {...form.getInputProps("reason")}
        />

        <Group justify="flex-end">
          <Button variant="default" onClick={onCancel}>
            Annulla
          </Button>
          <Button type="submit" color="red">
            Rifiuta
          </Button>
        </Group>
      </Stack>
    </form>
  );
}

type OpenDenyRequestModalProps = {
  request: Appointment;
  /** Receives the trimmed, non-empty reason. */
  onConfirm: (reason: string) => void;
};

export default function openDenyRequestModal({ request, onConfirm }: OpenDenyRequestModalProps) {
  const modalId = modals.open({
    title: "Rifiutare la richiesta?",
    centered: true,
    children: (
      <DenyRequestForm
        request={request}
        onConfirm={(reason) => {
          modals.close(modalId);
          onConfirm(reason);
        }}
        onCancel={() => modals.close(modalId)}
      />
    ),
  });
}
