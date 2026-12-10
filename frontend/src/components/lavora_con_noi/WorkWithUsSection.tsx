import { Container, SimpleGrid } from "@mantine/core";
import AppHeader from "../layout/AppHeader";
import { getTranslations } from "@/i18n/server";
import FormSection from "./FormSection";
import WorkWithUsInfo from "./WorkWithUsInfo";

export default async function WorkWithUsSection() {
  const t = await getTranslations();
  return (
    <>
      <AppHeader title={t("pages.lavora_con_noi.title")} />
      <Container size="xl" py={{ base: "xl", md: 48 }}>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: "xl", md: 48 }} verticalSpacing="xl">
          <WorkWithUsInfo />
          <FormSection />
        </SimpleGrid>
      </Container>
    </>
  );
}
