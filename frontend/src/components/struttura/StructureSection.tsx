"use client";
import { useTranslations } from "@/i18n/client";
import AppHeader from "../layout/AppHeader";
import { Container } from "@mantine/core";
import AppCarousel from "../layout/AppCarousel";
import school from "../../../public/assets/school.jpg";
import school2 from "../../../public/assets/school2.jpg";
import AppDescription from "../layout/AppDescription";

export default function StructureSection() {
  const t = useTranslations();
  return (
    <>
      <AppHeader title={t("pages.struttura.title")} />
      <Container size="xl" w="100%" py={{ base: "md", md: "xl" }}>
        <AppCarousel
          images={[
            { src: school, alt: "" },
            { src: school2, alt: "" },
          ]}
        />
        <AppDescription description={t("pages.struttura.description")} />
      </Container>
    </>
  );
}
