import { Box, Flex, Image, Stack, Text, Title } from "@mantine/core";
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
      bdrs="lg"
      p={8}
      bg="var(--mantine-color-default-hover)"
    >
      <Flex justify="space-between" align="center" gap={10}>
        <Flex align="center" gap={10} miw={0}>
          <Image
            alt={t("components.image.preview_of", { name: document.document ?? "" })}
            src={PREVIEW_PLACEHOLDER}
            w={56}
            h={72}
            fit="cover"
            radius="sm"
            bd="1px solid var(--mantine-color-default-border)"
            style={{ flexShrink: 0 }}
          />
          <Stack gap={0} miw={0}>
            <Title order={4} fw="bold" fz={{ base: 15, md: 18 }} lineClamp={1}>
              {document.document}
            </Title>
            <Flex gap={3}>
              <IconDocument type={document.documentType ?? ""} />

              <Text fz="xs" c="dimmed">
                {document.documentType} - {document.size}
              </Text>
            </Flex>
          </Stack>
        </Flex>
        <Flex align="center" gap={10}>
          <ShowDownloadButtons />
        </Flex>
      </Flex>
    </Box>
  );
}
