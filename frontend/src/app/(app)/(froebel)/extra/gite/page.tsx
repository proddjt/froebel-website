import TripSection from "@/components/gite/TripSection";
import PageShell from "@/components/layout/PageShell";
import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();
  return (
    <PageShell title={t("pages.extra.gite.title")}>
      <TripSection />
    </PageShell>
  );
}
