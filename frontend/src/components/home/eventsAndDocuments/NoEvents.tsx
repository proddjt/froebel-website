import { getTranslations } from "@/i18n/server";
import { Text } from "@mantine/core";

export default async function NoEvents() {
  const t = await getTranslations();
  return (
    <Text c="dimmed" ta="start">
      {t("pages.home.events.empty")}
    </Text>
  );
}
