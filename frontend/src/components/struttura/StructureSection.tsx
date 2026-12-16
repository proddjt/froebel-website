"use client";
import { useTranslations } from "@/i18n/client";
import AppCarousel from "../layout/AppCarousel";
import school from "../../../public/assets/school.jpg";
import school2 from "../../../public/assets/school2.jpg";
import AppDescription from "../layout/AppDescription";
import PageShell from "../layout/PageShell";

export default function StructureSection() {
  const t = useTranslations();
  return (
    <>
      <PageShell title={t("pages.struttura.title")}>
        <AppCarousel
          images={[
            { src: school, alt: "" },
            { src: school2, alt: "" },
          ]}
        />
        <AppDescription description={t("pages.struttura.description")} />
      </PageShell>
    </>
  );
}
