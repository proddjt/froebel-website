import AppCarousel from "@/components/layout/AppCarousel";
import AppDescription from "@/components/layout/AppDescription";
import DidatticaExtras from "../DidatticaExtras";
import AppHeader from "@/components/layout/AppHeader";
import { Container } from "@mantine/core";
import primary1 from "../../../../public/assets/primary_photos/primary1.jpg";
import primary2 from "../../../../public/assets/primary_photos/primary2.jpg";
import primary3 from "../../../../public/assets/primary_photos/primary3.jpg";
import { getGeneralInfo } from "@/data/general-info";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getTranslations } from "@/i18n/server";

export default async function PrimarySection() {
  const t = await getTranslations();
  const { data: info } = await getGeneralInfo(DEFAULT_LOCALE);

  return (
    <>
      <AppHeader title={t("pages.didattica.primaria.title")} />
      <Container size="xl" py={{ base: "md", md: "xl" }}>
        <AppCarousel
          images={[
            { src: primary3, alt: "" },
            { src: primary2, alt: "" },
            { src: primary1, alt: "" },
          ]}
        />
        <AppDescription description={t("pages.didattica.primaria.description")} color="grape" />
        <DidatticaExtras
          ageRange={t("pages.didattica.primaria.age")}
          color="grape"
          hours={info?.openingHours ?? ""}
        />
      </Container>
    </>
  );
}
