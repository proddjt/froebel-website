"use client";
import { Modal, Paper, SimpleGrid, Stack } from "@mantine/core";
import { useState } from "react";
import AppCarousel from "../layout/AppCarousel";
import { type Trip, trips } from "./mock";
import NoImages from "./NoImages";
import NoTrips from "./NoTrips";
import TripInfo from "./TripInfo";

type SelectedTrip = {
  trip: Trip;
  slideIndex: number;
};

export default function TripSection() {
  const [selected, setSelected] = useState<SelectedTrip | null>(null);

  if (!trips?.length) return <NoTrips />;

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
              {trip.images.length ? (
                <AppCarousel
                  height={260}
                  images={trip.images}
                  onSlideClick={(slideIndex) => setSelected({ trip, slideIndex })}
                />
              ) : (
                <NoImages />
              )}
            </SimpleGrid>
          </Paper>
        ))}
      </Stack>

      <Modal
        opened={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.trip.title}
        size="xl"
        centered
      >
        {selected && (
          <AppCarousel
            height="clamp(280px, 60vh, 560px)"
            images={selected.trip.images}
            initialSlide={selected.slideIndex}
          />
        )}
      </Modal>
    </>
  );
}
