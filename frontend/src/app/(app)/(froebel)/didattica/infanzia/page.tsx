import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();
  return <>{t("pages.didattica.infanzia.title")}</>;
}
