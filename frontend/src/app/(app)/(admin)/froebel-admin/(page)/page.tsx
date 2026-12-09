import { Container, Divider, Flex, Loader, Stack, Title } from "@mantine/core";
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
    <Container
      component="main"
      size="xl"
      w="100%"
      py="md"
      px={{ base: "xs", sm: "md" }}
      flex={1}
      mih={0}
      display="flex"
      style={{ flexDirection: "column" }}
    >
      <Suspense fallback={<Loader aria-label="Caricamento" />}>
        <Dashboard searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

async function Dashboard({ searchParams }: Pick<PageProps<"/froebel-admin">, "searchParams">) {
  const claims = await getUser();

  const email = claims?.email;
  if (!email) redirect(STAFF_LOGIN_PATH);

  const { cms } = await searchParams;

  return (
    // Only the content column scrolls: every flex ancestor gets min-height 0 so
    // the page stays within the viewport instead of growing with its content.
    // Mobile: navigation on top, content below; from md: side by side.
    <Stack flex={1} mih={0} gap="xs">
      <Title order={1} fz={{ base: 28, md: 40 }}>
        Area staff
      </Title>

      <Divider />

      <Flex
        flex={1}
        mih={0}
        gap={{ base: "xs", md: "md" }}
        direction={{ base: "column", md: "row" }}
        align="stretch"
      >
        <TabsSection hasCMS={cms !== "no-access"} />
        <Divider orientation="vertical" visibleFrom="md" />
        <Stack
          flex={6}
          mih={0}
          pr={{ base: 0, sm: "xs" }}
          style={{ overflowY: "auto", scrollbarGutter: "stable" }}
        >
          <Calendar />
          <AppointmentsConfig />
        </Stack>
      </Flex>
    </Stack>
  );
}
