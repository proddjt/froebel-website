import { Stack, Text } from "@mantine/core";
import { Suspense } from "react";

import ContactUs from "@/components/contatti/ContactUs";
import { getContatti } from "@/data/actions/contatti";
import { getTranslations } from "@/i18n/server";
import AppHeader from "@/components/layout/AppHeader";

export default async function Page() {
  const t = await getTranslations();

  return (
    <Stack>
      <AppHeader title={t("pages.contatti.title")} />
      <Suspense fallback={null}>
        <Contacts />
      </Suspense>
    </Stack>
  );
}

async function Contacts() {
  const [t, { data: contacts, error }] = await Promise.all([getTranslations(), getContatti()]);

  if (error || !contacts) return <Text c="red">{t("pages.contatti.error")}</Text>;

  return <ContactUs contacts={contacts} />;
}
