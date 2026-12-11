import AppHeader from "@/components/layout/AppHeader";
import PnrrSection from "@/components/pnrr/PnrrSection";
import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();
  return (
    <>
      <AppHeader title={t("pages.extra.pnrr.title")} />
      <PnrrSection />
    </>
  );
}
