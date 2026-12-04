import { Stack, Text, Title } from "@mantine/core";
import { Suspense } from "react";

import ContactUs from "@/components/contatti/ContactUs";
import { getContatti } from "@/data/actions/contatti";
import { getTranslations } from "@/i18n/server";

export default async function Page() {
  const t = await getTranslations();

  return (
    <Stack>
      <Title order={1}>{t("pages.contatti.title")}</Title>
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
