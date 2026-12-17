"use client";

import { useTranslations } from "@/i18n/client";
import { ActionIcon, Box, Group, Input, Paper, Stack, Text } from "@mantine/core";
import { Dropzone, PDF_MIME_TYPE, type FileWithPath } from "@mantine/dropzone";
import { FileCheck, FileText, FileX, Upload, X } from "lucide-react";
import { useState, type ReactNode } from "react";

type FileDropzoneProps = {
  label?: string;
  description?: string;
  withAsterisk?: boolean;
  defaultValue?: File | null;
  error?: ReactNode;
  onChange?: (file: File | null) => void;
  onReject?: () => void;
};

export default function FileDropzone({
  label,
  description,
  withAsterisk,
  defaultValue = null,
  error,
  onChange,
  onReject,
}: FileDropzoneProps) {
  const t = useTranslations();

  const [selectedFile, setSelectedFile] = useState<File | null>(defaultValue);

  const handleDrop = (files: FileWithPath[]) => {
    const file = files[0] ?? null;
    setSelectedFile(file);
    onChange?.(file);
  };

  const handleRemove = () => {
    setSelectedFile(null);
    onChange?.(null);
  };

  return (
    <Input.Wrapper label={label} withAsterisk={withAsterisk} error={error}>
      {selectedFile ? (
        <Paper withBorder radius="md" p="sm" mt={4}>
          <Group justify="space-between" wrap="nowrap">
            <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
              <FileCheck
                size={24}
                color="var(--mantine-primary-color-6)"
                style={{ flexShrink: 0 }}
                aria-hidden
              />
              <Stack gap={0} style={{ minWidth: 0 }}>
                <Text size="sm" fw={600} truncate>
                  {selectedFile.name}
                </Text>
                <Text size="xs" c="dimmed">
                  {t("components.form_section.file.dropzone_file_size", {
                    size: (selectedFile.size / 1024).toFixed(0),
                  })}
                </Text>
              </Stack>
            </Group>
            <ActionIcon
              variant="subtle"
              color="red"
              onClick={handleRemove}
              aria-label={t("components.form_section.file.dropzone_remove")}
            >
              <X size={16} aria-hidden />
            </ActionIcon>
          </Group>
        </Paper>
      ) : (
        <Dropzone
          mt={4}
          py="sm"
          accept={PDF_MIME_TYPE}
          multiple={false}
          maxFiles={1}
          maxSize={5 * 1024 ** 2}
          onDrop={handleDrop}
          onReject={() => onReject?.()}
        >
          <Group justify="center" gap="sm" mih={72} style={{ pointerEvents: "none" }}>
            <Dropzone.Accept>
              <Upload
                size={32}
                strokeWidth={1.5}
                color="var(--mantine-primary-color-6)"
                aria-hidden
              />
            </Dropzone.Accept>
            <Dropzone.Reject>
              <FileX size={32} strokeWidth={1.5} color="var(--mantine-color-red-6)" aria-hidden />
            </Dropzone.Reject>
            <Dropzone.Idle>
              <FileText
                size={32}
                strokeWidth={1.5}
                color="var(--mantine-color-dimmed)"
                aria-hidden
              />
            </Dropzone.Idle>

            <Box>
              <Text size="sm" fw={600} inline>
                {t("components.form_section.file.dropzone_title")}
              </Text>
              {description && (
                <Text size="xs" c="dimmed" inline mt={4}>
                  {description}
                </Text>
              )}
            </Box>
          </Group>
        </Dropzone>
      )}
    </Input.Wrapper>
  );
}
