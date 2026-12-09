import { Container, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import ExpandableList from "./ExpandableList";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import { documents, events } from "./mock";
import { getTranslations } from "@/i18n/server";

export default async function UpcomingEvents() {
  const t = await getTranslations();
  return (
    <Container size="xl" w="100%" py={{ base: "xl", md: 48 }}>
      <SimpleGrid
        cols={{ base: 1, md: 2 }}
        spacing={{ base: "xl", md: 64 }}
        verticalSpacing="xl"
        style={{ alignItems: "start" }}
      >
        <Stack gap="md">
          <Stack gap={2}>
            <Text
              ta="start"
              fz="sm"
              fw={700}
              tt="uppercase"
              c="var(--mantine-primary-color-filled)"
            >
              {t("pages.home.calendar.subtitle")}
            </Text>
            <Title order={2} ta="start" c="var(--mantine-color-cyan-9)">
              {t("pages.home.calendar.title")}
            </Title>
          </Stack>
          <ExpandableList>
            {events.map((event, i) => (
              <LeftSection event={event} key={i} />
            ))}
          </ExpandableList>
        </Stack>
        <Stack gap="md">
          <Stack gap={2}>
            <Text
              ta="start"
              fz="sm"
              fw={700}
              tt="uppercase"
              c="var(--mantine-primary-color-filled)"
            >
              {t("pages.home.documents.subtitle")}
            </Text>
            <Title order={2} ta="start" c="var(--mantine-color-cyan-9)">
              {t("pages.home.documents.title")}
            </Title>
          </Stack>
          <ExpandableList>
            {documents.map((document, i) => (
              <RightSection document={document} key={i} />
            ))}
          </ExpandableList>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}
