import { Divider, Group, Loader, Stack, Title } from "@mantine/core";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { STAFF_LOGIN_PATH } from "@/lib/staff-routes";
import TabsSection from "@/components/admin-page/TabsSection";
import AppointmentsConfig from "@/components/admin-page/AppointmentsConfig";
import { getUser } from "@/data/actions/admin/auth";
import Calendar from "@/components/admin-page/Calendar";

export const metadata: Metadata = {
  title: "Area staff",
  robots: { index: false, follow: false },
};

export default function Page({ searchParams }: PageProps<"/froebel-admin">) {
  return (
    <Stack px="xl" py="md" flex={1}>
      <Suspense fallback={<Loader aria-label="Caricamento" />}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </Stack>
  );
}

async function Dashboard({ searchParams }: Pick<PageProps<"/froebel-admin">, "searchParams">) {
  const claims = await getUser();

  const email = claims?.email;
  if (!email) redirect(STAFF_LOGIN_PATH);

  const { cms } = await searchParams;

  return (
    <Stack flex={1} gap="10">
      <Title order={1}>Area staff</Title>

      <Divider />

      <Group flex={1}>
        <TabsSection hasCMS={cms !== "no-access"} />
        <Divider orientation="vertical" />
        <Stack flex={6} h="100%">
          <Calendar />
          <AppointmentsConfig />
        </Stack>
      </Group>
    </Stack>
  );
}
