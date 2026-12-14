import { useTranslations } from "@/i18n/client";
import { ActionIcon, Tooltip } from "@mantine/core";
import { Download, Eye } from "lucide-react";

export default function ShowDownloadButtons() {
  const t = useTranslations();
  const showLabel = t("components.download_button.show");
  const downloadLabel = t("components.download_button.download");

  return (
    <>
      <Tooltip label={showLabel} withArrow>
        <ActionIcon variant="light" radius="xl" size="md" aria-label={showLabel}>
          <Eye size={15} />
        </ActionIcon>
      </Tooltip>
      <Tooltip label={downloadLabel} withArrow>
        <ActionIcon radius="xl" size="md" aria-label={downloadLabel}>
          <Download size={15} />
        </ActionIcon>
      </Tooltip>
    </>
  );
}
