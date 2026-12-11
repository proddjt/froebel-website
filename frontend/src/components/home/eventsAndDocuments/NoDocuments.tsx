import { getTranslations } from "@/i18n/server";
import { Text } from "@mantine/core";

export default async function NoDocuments() {
  const t = await getTranslations();
  return (
    <Text c="dimmed" ta="start">
      {t("pages.home.documents.empty")}
    </Text>
  );
}
