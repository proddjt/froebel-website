import { Suspense } from "react";

import { SchoolJsonLd } from "@/components/seo/SchoolJsonLd";
import { I18nProvider } from "@/i18n/client";
import { getLocale, getMessages } from "@/i18n/server";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SchoolJsonLd />
      {/* The locale comes from the request (cookie / Accept-Language), so it must be read
          inside <Suspense> for the route shell to be prerendered (cacheComponents). */}
      <Suspense fallback={null}>
        <LocalizedContent>{children}</LocalizedContent>
      </Suspense>
    </>
  );
}

async function LocalizedContent({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const messages = await getMessages(locale);

  // i18n-use-comment t("common.languages.it")
  // i18n-use-comment t("common.languages.es")
  // i18n-use-comment t("common.languages.en")

  return (
    <I18nProvider locale={locale} messages={messages}>
      {children}
    </I18nProvider>
  );
}
