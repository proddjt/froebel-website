import PnSection from "@/components/pn/PnSection";
import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();
  return (
    <>
      {t("pages.extra.pn.title")}
      <PnSection />
    </>
  );
}
