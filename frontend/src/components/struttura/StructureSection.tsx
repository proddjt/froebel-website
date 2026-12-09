"use client";
import { useTranslations } from "@/i18n/client";
import AppHeader from "../layout/AppHeader";
import StructureCarousel from "./StructureCarousel";

export default function StructureSection() {
  const t = useTranslations();
  return (
    <>
      <AppHeader title={t("pages.struttura.title")} />
      <StructureCarousel />
    </>
  );
}
