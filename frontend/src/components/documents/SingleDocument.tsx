import { Box, Center, Flex, Image, Stack, Text, Tooltip } from "@mantine/core";
import IconDocument from "./IconDocument";
import ShowDownloadButtons from "./ShowDownloadButtons";
import { useTranslations } from "@/i18n/client";

type DocumentFile = {
  document?: string;
  documentType?: string;
  size: string;
};

type SingleDocumentProps = {
  document: DocumentFile;
};

const PREVIEW_PLACEHOLDER =
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Documento_Espa%C3%B1ol.jpg/250px-Documento_Espa%C3%B1ol.jpg?utm_source=it.wikipedia.org&utm_campaign=index&utm_content=thumbnail";

export default function SingleDocument({ document }: SingleDocumentProps) {
  const t = useTranslations();
  return (
    <Box
      bd="1px solid var(--mantine-color-default-border)"
      bdrs="md"
      p={8}
      bg="var(--mantine-color-default-hover)"
      h="100%"
    >
      <Stack gap={8} h="100%">
        <Center
          h={140}
          p={6}
          bdrs="sm"
          bg="var(--mantine-color-body)"
          bd="1px solid var(--mantine-color-default-border)"
        >
          <Image
            alt={t("components.image.preview_of", { name: document.document ?? "" })}
            src={PREVIEW_PLACEHOLDER}
            h="100%"
            w="100%"
            fit="contain"
          />
        </Center>

        <Tooltip label={document.document} multiline maw={240} withArrow openDelay={400}>
          <Text fw={700} fz="sm" lh={1.3} lineClamp={2} mih="2.6em">
            {document.document}
          </Text>
        </Tooltip>

        <Flex justify="space-between" align="center" gap={6} mt="auto">
          <Flex align="center" gap={4} miw={0}>
            <IconDocument type={document.documentType ?? ""} />
            <Text fz="xs" c="dimmed" truncate>
              {document.documentType} · {document.size}
            </Text>
          </Flex>
          <Flex gap={4} flex="none">
            <ShowDownloadButtons />
          </Flex>
        </Flex>
      </Stack>
    </Box>
  );
}
