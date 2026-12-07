"use client";
import { useTranslations } from "@/i18n/client";
import { Box, Button, Checkbox, FileInput, Group, Stack, Textarea, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

export default function FormSection() {
  const t = useTranslations();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      name: "",
      surname: "",
      email: "",
      file: null,
      termsOfService: false,
    },

    validate: {
      name: (value) => (!value ? t("components.form_section.validation.invalid_name") : null),
      surname: (value) => (!value ? t("components.form_section.validation.invalid_surname") : null),
      email: (value) =>
        /^\S+@\S+$/.test(value) ? null : t("components.form_section.validation.invalid_email"),
      termsOfService: (value) =>
        !value ? t("components.form_section.validation.invalid_termsOfService") : null,
    },
  });
  return (
    <Box bd="1px solid var(--mantine-color-default-border)" p={15} bdrs="md">
      <form onSubmit={form.onSubmit((values) => console.log(values))}>
        <Stack gap={5}>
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
          <TextInput
            withAsterisk
            label={t("components.form_section.email.email_label")}
            placeholder={t("components.form_section.email.email_placeholder")}
            key={form.key("email")}
            {...form.getInputProps("email")}
          />

          <FileInput
            withAsterisk
            label={t("components.form_section.file.file_label")}
            description={t("components.form_section.file.file_description")}
          />

          <Textarea
            withAsterisk
            rows={5}
            label={t("components.form_section.textarea.textarea_label")}
            placeholder={t("components.form_section.textarea.textarea_placeholder")}
          />

          <Checkbox
            mt="md"
            label={t("components.form_section.privacy_check")}
            key={form.key("termsOfService")}
            {...form.getInputProps("termsOfService", { type: "checkbox" })}
          />

          <Group justify="flex-end" mt="md">
            <Button type="submit">{t("components.form_section.submit_button")}</Button>
          </Group>
        </Stack>
      </form>
    </Box>
  );
}
