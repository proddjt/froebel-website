import { Suspense } from "react";
import { Stack } from "@mantine/core";

import Footer from "@/components/layout/footer/Footer";
import Navbar from "@/components/layout/navbar/Navbar";
import { I18nProvider } from "@/i18n/client";
import { getLocale, getMessages } from "@/i18n/server";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    // The locale comes from the request (cookie / Accept-Language), so it must be read
    // inside <Suspense> for the route shell to be prerendered (cacheComponents).
    <Suspense fallback={null}>
      <LocalizedContent>{children}</LocalizedContent>
    </Suspense>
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
      <Stack flex={1} justify="space-between" mih="100vh" gap={0}>
        <Navbar />
        <Stack flex={1} gap={0} mih={{ base: "100vh", md: undefined }}>
          {children}
        </Stack>
        <Footer />
      </Stack>
    </I18nProvider>
  );
}
