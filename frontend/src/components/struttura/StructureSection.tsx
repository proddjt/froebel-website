"use client";
import { useTranslations } from "@/i18n/client";
import AppHeader from "../layout/AppHeader";
import StructureCarousel from "./StructureCarousel";
import StructureDescription from "./StructureDescription";
import { Container } from "@mantine/core";

export default function StructureSection() {
  const t = useTranslations();
  return (
    <>
      <AppHeader title={t("pages.struttura.title")} />
      <Container size="xl" py={{ base: "md", md: "xl" }}>
        <StructureCarousel />
        <StructureDescription />
      </Container>
    </>
  );
}
