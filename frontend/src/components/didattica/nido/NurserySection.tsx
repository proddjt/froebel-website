import AppCarousel from "@/components/layout/AppCarousel";
import AppHeader from "@/components/layout/AppHeader";
import AppDescription from "@/components/layout/AppDescription";
import DidatticaExtras from "../DidatticaExtras";
import nursery1 from "../../../../public/assets/nursery_photos/nursery1.jpg";
import nursery2 from "../../../../public/assets/nursery_photos/nursery2.jpg";
import nursery3 from "../../../../public/assets/nursery_photos/nursery3.jpg";
import { Container } from "@mantine/core";
import { getGeneralInfo } from "@/data/general-info";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getTranslations } from "@/i18n/server";

export default async function NurserySection() {
  const t = await getTranslations();
  const { data: info } = await getGeneralInfo(DEFAULT_LOCALE);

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
        <DidatticaExtras
          ageRange={t("pages.didattica.nido.age")}
          color="orange"
          hours={info?.openingHours ?? ""}
        />
      </Container>
    </>
  );
}
