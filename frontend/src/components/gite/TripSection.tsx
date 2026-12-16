"use client";
import { Box, Modal, Paper, SimpleGrid, Stack } from "@mantine/core";
import { useState } from "react";
import AppCarousel from "../layout/AppCarousel";
import { type Trip, trips } from "./mock";
// import EmptyListContent from "../layout/EmptyListContent";
import TripInfo from "./TripInfo";
import AppHeader from "../layout/AppHeader";
import { Bus, ImageOff } from "lucide-react";
import { useTranslations } from "@/i18n/client";

type SelectedTrip = {
  trip: Trip;
  slideIndex: number;
};

export default function TripSection() {
  const [selected, setSelected] = useState<SelectedTrip | null>(null);
  const t = useTranslations();
  // if (!trips?.length)
  //   return (
  //     <EmptyListContent
  //       title={t("pages.extra.gite.no_trips.title")}
  //       description={t("pages.extra.gite.no_trips.description")}
  //       Icon={Bus}
  //     />
  //   );

  return (
    <>
      <Stack gap="xl">
        {trips.map((trip, i) => (
          <Paper
            key={i}
            p={{ base: "lg", md: "xl" }}
            radius="xl"
            withBorder
            shadow="xs"
            bg="var(--mantine-color-body)"
          >
            <SimpleGrid
              cols={{ base: 1, md: 2 }}
              spacing={{ base: "lg", md: "xl" }}
              style={{ alignItems: "center" }}
            >
              <TripInfo trip={trip} />
              {trip.images.length && (
                <AppCarousel
                  height={260}
                  images={trip.images}
                  onSlideClick={(slideIndex) => setSelected({ trip, slideIndex })}
                />
              )}
              {/* :
               (
                 <EmptyListContent
                  title={t("pages.extra.gite.no_images.title")}
                  description={t("pages.extra.gite.no_images.description")}
                  Icon={ImageOff}
                />
              )} */}
            </SimpleGrid>
          </Paper>
        ))}
      </Stack>

      <Modal.Root opened={!!selected} onClose={() => setSelected(null)} size="xl" centered>
        <Modal.Overlay />
        <Modal.Content radius="lg" style={{ overflow: "hidden" }}>
          {selected && (
            <>
              <Box pos="relative">
                <AppHeader title={selected.trip.title} />
                <Modal.CloseButton pos="absolute" top={12} right={12} style={{ zIndex: 2 }} />
              </Box>
              <Modal.Body p="sm">
                <AppCarousel
                  fit="cover"
                  images={selected.trip.images}
                  initialSlide={selected.slideIndex}
                />
              </Modal.Body>
            </>
          )}
        </Modal.Content>
      </Modal.Root>
    </>
  );
}
