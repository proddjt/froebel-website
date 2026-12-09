"use client";
import AppCarousel from "@/components/layout/AppCarousel";
import AppHeader from "@/components/layout/AppHeader";
import { useTranslations } from "@/i18n/client";
import nursery1 from "../../../../public/assets/nursery_photos/nursery1.jpg";
import nursery2 from "../../../../public/assets/nursery_photos/nursery2.jpg";
import nursery3 from "../../../../public/assets/nursery_photos/nursery3.jpg";
import { Container } from "@mantine/core";
import AppDescription from "@/components/layout/AppDescription";
import DidatticaExtras from "../DidatticaExtras";

export default function NurserySection() {
  const t = useTranslations();
  return (
    <>
      <AppHeader title={t("pages.didattica.nido.title")} />
      <Container size="xl" py={{ base: "md", md: "xl" }}>
        <AppCarousel
          images={[
            { src: nursery2, alt: "" },
            { src: nursery3, alt: "" },
            { src: nursery1, alt: "" },
          ]}
        />
        <AppDescription description={t("pages.didattica.nido.description")} color="orange" />
        <DidatticaExtras ageRange={t("pages.didattica.nido.age")} color="orange" />
      </Container>
    </>
  );
}
