import { Box } from "@mantine/core";
import { getTranslations } from "@/i18n/server";
import PageShell from "../layout/PageShell";
import PtofPdfViewer from "./PtofPdfViewer";

export default async function PtofSection() {
  const t = await getTranslations();

  return (
    <PageShell title={t("pages.ptof.title").toLocaleUpperCase()}>
      <Box maw={800} mx="auto">
        <PtofPdfViewer file="/assets/ptof/ptofMock.pdf" />
      </Box>
    </PageShell>
  );
}
