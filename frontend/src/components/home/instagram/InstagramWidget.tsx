import { getTranslations } from "@/i18n/server";

export default async function InstagramWidget() {
  const t = await getTranslations();
  return <>{t("pages.home.social.title")}</>;
}
