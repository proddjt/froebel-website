import AppCarousel from "@/components/layout/AppCarousel";
import AppDescription from "@/components/layout/AppDescription";
import DidatticaExtras from "../DidatticaExtras";
import kindergarten1 from "../../../../public/assets/kindergarten_photos/kindergarten1.jpg";
import kindergarten2 from "../../../../public/assets/kindergarten_photos/kindergarten2.jpg";
import kindergarten3 from "../../../../public/assets/kindergarten_photos/kindergarten3.jpg";
import { getGeneralInfo } from "@/data/general-info";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getTranslations } from "@/i18n/server";
import PageShell from "@/components/layout/PageShell";

export default async function KindergartenSection() {
  const t = await getTranslations();

  const { data: info } = await getGeneralInfo(DEFAULT_LOCALE);

  return (
    <>
      <PageShell title={t("pages.didattica.infanzia.title")}>
        <AppCarousel
          images={[
            { src: kindergarten3, alt: "" },
            { src: kindergarten2, alt: "" },
            { src: kindergarten1, alt: "" },
          ]}
        />
        <AppDescription description={t("pages.didattica.infanzia.description")} color="red" />
        <DidatticaExtras
          ageRange={t("pages.didattica.infanzia.age")}
          color="red"
          hours={info?.openingHours ?? ""}
        />
      </PageShell>
    </>
  );
}
