import { useTranslations } from "@/i18n/client";
import { ActionIcon, Button, Flex } from "@mantine/core";
import { Download, Eye } from "lucide-react";

export default function ShowDownloadButtons() {
  const t = useTranslations();
  return (
    <>
      <ActionIcon hiddenFrom="md" radius="xl" size="lg" variant="outline">
        <Eye size={15} />
      </ActionIcon>
      <Button variant="outline" visibleFrom="md">
        <Flex gap={3} justify="center" align="center">
          <Eye size={15} />
          {t("components.download_button.show")}
        </Flex>
      </Button>
      <ActionIcon hiddenFrom="md" radius="xl" size="lg">
        <Download size={15} />
      </ActionIcon>
      <Button visibleFrom="md">
        <Flex gap={3} justify="center" align="center">
          <Download size={15} />
          {t("components.download_button.download")}
        </Flex>
      </Button>
    </>
  );
}
