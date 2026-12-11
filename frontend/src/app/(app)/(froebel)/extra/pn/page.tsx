import AppHeader from "@/components/layout/AppHeader";
import PnSection from "@/components/pn/PnSection";
import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();
  return (
    <>
      <AppHeader title={t("pages.extra.pn.title")} />
      <PnSection />
    </>
  );
}
