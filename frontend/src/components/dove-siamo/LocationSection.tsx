"use client";
import { useTranslations } from "@/i18n/client";
import { Box, Button } from "@mantine/core";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";
import { Navigation } from "lucide-react";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";
const CENTER = { lat: 40.94959797306296, lng: 14.291799488262972 };
const MARKER_POSITION = { lat: 40.94966656521701, lng: 14.291877443841749 };

type LocationSectionProps = {
  directionsUrl?: string;
};

export default function LocationSection({ directionsUrl }: LocationSectionProps) {
  const t = useTranslations();
  const fallbackUrl = `https://www.google.com/maps/dir/?api=1&destination=${MARKER_POSITION.lat},${MARKER_POSITION.lng}`;

  return (
    <Box pos="relative" w="100%" h="100%" style={{ flex: 1, minHeight: "inherit" }}>
      <APIProvider apiKey={API_KEY}>
        <Map
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          defaultCenter={CENTER}
          defaultZoom={18}
          gestureHandling="greedy"
          disableDefaultUI
        >
          <Marker position={MARKER_POSITION} />
        </Map>
      </APIProvider>

      <Button
        component="a"
        href={directionsUrl ?? fallbackUrl}
        target="_blank"
        rel="noopener noreferrer"
        pos="absolute"
        bottom={16}
        right={16}
        radius="xl"
        size="sm"
        leftSection={<Navigation size={15} aria-hidden />}
        style={{ zIndex: 1, boxShadow: "var(--mantine-shadow-md)" }}
      >
        {t("pages.dove_siamo.directions_button")}
      </Button>
    </Box>
  );
}
