import { useTranslations } from "@/i18n/client";
import { Box, Flex, Text } from "@mantine/core";

export default function StructureDescription() {
  const t = useTranslations();
  return (
    <Flex justify="center" align="center">
      <Box p={10}>
        <Text ta="center" maw={760} fz={{ base: "md", md: "lg" }} lh={1.8} c="dimmed">
          {t("pages.struttura.description")}
        </Text>
      </Box>
    </Flex>
  );
}
