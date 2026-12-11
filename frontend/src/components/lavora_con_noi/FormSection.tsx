"use client";
import { useTranslations } from "@/i18n/client";
import {
  Button,
  Checkbox,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { Send } from "lucide-react";
import FileDropzone from "./FileDropzone";

export default function FormSection() {
  const t = useTranslations();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      surname: "",
      email: "",
      file: null as File | null,
      notes: "",
      termsOfService: false,
    },

    validate: {
      name: (value) => (!value ? t("components.form_section.validation.invalid_name") : null),
      surname: (value) => (!value ? t("components.form_section.validation.invalid_surname") : null),
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : t("components.form_section.validation.invalid_email"),
      file: (value) => (!value ? t("components.form_section.validation.invalid_file") : null),
      termsOfService: (value) =>
        !value ? t("components.form_section.validation.invalid_termsOfService") : null,
    },
  });
  return (
    <Paper withBorder shadow="sm" radius="lg" p={{ base: "lg", md: "xl" }}>
      <Stack gap={4} mb="md">
        <Title order={3} c="var(--mantine-primary-color-9)">
          {t("components.form_section.title")}
        </Title>
        <Text fz="sm" c="dimmed">
          {t("components.form_section.subtitle")}
        </Text>
      </Stack>

      <form onSubmit={form.onSubmit((values) => console.log(values))}>
        <Stack gap="sm">
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm">
            <TextInput
              withAsterisk
              label={t("components.form_section.user_info.name_label")}
              placeholder={t("components.form_section.user_info.name_placeholder")}
              key={form.key("name")}
              {...form.getInputProps("name")}
            />
            <TextInput
              withAsterisk
              label={t("components.form_section.user_info.surname_label")}
              placeholder={t("components.form_section.user_info.surname_placeholder")}
              key={form.key("surname")}
              {...form.getInputProps("surname")}
            />
          </SimpleGrid>
          <TextInput
            withAsterisk
            label={t("components.form_section.email.email_label")}
            placeholder={t("components.form_section.email.email_placeholder")}
            key={form.key("email")}
            {...form.getInputProps("email")}
          />

          {/* 11) Colleghiamo FileDropzone al form con key + getInputProps("file")
                  e usiamo onReject per mostrare l'errore se l'utente carica un file non PDF o > 5 MB */}
          <FileDropzone
            withAsterisk
            label={t("components.form_section.file.file_label")}
            description={t("components.form_section.file.file_description")}
            key={form.key("file")}
            {...form.getInputProps("file")}
            onReject={() =>
              form.setFieldError("file", t("components.form_section.validation.invalid_file_type"))
            }
          />
          <Textarea
            rows={5}
            label={t("components.form_section.textarea.textarea_label")}
            placeholder={t("components.form_section.textarea.textarea_placeholder")}
            key={form.key("notes")}
            {...form.getInputProps("notes")}
          />

          <Checkbox
            mt="xs"
            label={t("components.form_section.privacy_check")}
            key={form.key("termsOfService")}
            {...form.getInputProps("termsOfService", { type: "checkbox" })}
          />

          <Group justify="flex-end" mt="sm">
            <Button type="submit" radius="md" rightSection={<Send size={16} aria-hidden />}>
              {t("components.form_section.submit_button")}
            </Button>
          </Group>
        </Stack>
      </form>
    </Paper>
  );
}
