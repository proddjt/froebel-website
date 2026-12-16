import { Container, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import ExpandableList from "./ExpandableList";
import { documents, events } from "./mock";
import { getTranslations } from "@/i18n/server";
import EventCard from "./EventCard";
import SchoolDocumentCard from "./SchoolDocumentCard";
import EmptyListContent from "@/components/layout/EmptyListContent";
import { CalendarX2, FileX } from "lucide-react";

export default async function EventsAndDocumentsSection() {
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
              {t("pages.home.events.subtitle")}
            </Text>
            <Title order={2} ta="start" c="var(--mantine-primary-color-9)">
              {t("pages.home.events.title")}
            </Title>
          </Stack>
          <ExpandableList>
            {!events.length ? (
              <EmptyListContent title={t("pages.home.events.empty")} Icon={CalendarX2} />
            ) : (
              events.map((event, i) => <EventCard event={event} key={i} />)
            )}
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
            <Title order={2} ta="start" c="var(--mantine-primary-color-9)">
              {t("pages.home.documents.title")}
            </Title>
          </Stack>
          <ExpandableList>
            {!documents.length ? (
              <EmptyListContent title={t("pages.home.documents.empty")} Icon={FileX} />
            ) : (
              documents.map((document, i) => <SchoolDocumentCard document={document} key={i} />)
            )}
          </ExpandableList>
        </Stack>
      </SimpleGrid>
    </Container>
  );
}
