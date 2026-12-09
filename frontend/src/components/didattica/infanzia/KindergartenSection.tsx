"use client";
import AppCarousel from "@/components/layout/AppCarousel";
import AppDescription from "@/components/layout/AppDescription";
import DidatticaExtras from "../DidatticaExtras";
import AppHeader from "@/components/layout/AppHeader";
import { Container } from "@mantine/core";
import kindergarten1 from "../../../../public/assets/kindergarten_photos/kindergarten1.jpg";
import kindergarten2 from "../../../../public/assets/kindergarten_photos/kindergarten2.jpg";
import kindergarten3 from "../../../../public/assets/kindergarten_photos/kindergarten3.jpg";
import { useTranslations } from "@/i18n/client";

export default function KindergartenSection() {
  const t = useTranslations();
  return (
    <>
      <AppHeader title={t("pages.didattica.infanzia.title")} />
      <Container size="xl" py={{ base: "md", md: "xl" }}>
        <AppCarousel
          images={[
            { src: kindergarten3, alt: "" },
            { src: kindergarten2, alt: "" },
            { src: kindergarten1, alt: "" },
          ]}
        />
        <AppDescription description={t("pages.didattica.infanzia.description")} color="red" />
        <DidatticaExtras ageRange={t("pages.didattica.infanzia.age")} color="red" />
      </Container>
    </>
  );
}
