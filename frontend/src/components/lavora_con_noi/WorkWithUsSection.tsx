import { SimpleGrid } from "@mantine/core";
import { getTranslations } from "@/i18n/server";
import FormSection from "./FormSection";
import WorkWithUsInfo from "./WorkWithUsInfo";
import PageShell from "../layout/PageShell";

export default async function WorkWithUsSection() {
  const t = await getTranslations();
  return (
    <>
      <PageShell title={t("pages.lavora_con_noi.title")}>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: "xl", md: 48 }} verticalSpacing="xl">
          <WorkWithUsInfo />
          <FormSection />
        </SimpleGrid>
      </PageShell>
    </>
  );
}
