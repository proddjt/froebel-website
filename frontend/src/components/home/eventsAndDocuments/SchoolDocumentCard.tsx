import { Flex, Paper, Stack, Text, Title } from "@mantine/core";
import { Download, FileText } from "lucide-react";
import { SchoolDocument } from "./mock";

export default function SchoolDocumentCard({ document }: { document: SchoolDocument }) {
  return (
    <Paper p="md" radius="lg" withBorder shadow="xs" bg="var(--mantine-color-body)">
      <Flex align="center" gap="md">
        <Stack
          w={58}
          h={58}
          justify="center"
          align="center"
          gap={0}
          bg="var(--mantine-primary-color-filled)"
          bdrs="md"
          style={{ flexShrink: 0 }}
        >
          <FileText color="white" size={24} strokeWidth={1.75} aria-hidden />
        </Stack>

        <Stack gap={4} flex={1}>
          <Title order={4} fw={700} lh={1.25} c="var(--mantine-color-dark-8)">
            {document.title}
          </Title>
          <Text fz="sm" c="dimmed" lh={1.2}>
            {document.format} · {document.size} · {document.updatedAt}
          </Text>
        </Stack>

        <Download
          size={18}
          color="var(--mantine-primary-color-filled)"
          style={{ flexShrink: 0 }}
          aria-hidden
        />
      </Flex>
    </Paper>
  );
}
