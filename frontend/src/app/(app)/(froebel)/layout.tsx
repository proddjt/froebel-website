import { Suspense } from "react";
import { Stack } from "@mantine/core";

import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";
import { SchoolJsonLd } from "@/components/seo/SchoolJsonLd";
import { I18nProvider } from "@/i18n/client";
import { getLocale, getMessages } from "@/i18n/server";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { getGeneralInfo } from "@/data/general-info";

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

  const { data, error } = await getGeneralInfo(DEFAULT_LOCALE);

  if (error !== null || !data) {
    console.error(error);
    return <>{children}</>;
  }

  // i18n-use-comment t("common.languages.it")
  // i18n-use-comment t("common.languages.es")
  // i18n-use-comment t("common.languages.en")

  return (
    <I18nProvider locale={locale} messages={messages}>
      <Stack flex={1} justify="space-between" mih="100vh" gap={0}>
        <Navbar name={data.identity.legalName} />
        <Stack flex={1} mih={{ base: "100vh", md: undefined }} gap={0}>
          {children}
        </Stack>
        <Footer info={data} />
      </Stack>
    </I18nProvider>
  );
}
