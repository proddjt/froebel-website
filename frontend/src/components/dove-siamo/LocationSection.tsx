"use client";
import { APIProvider, Map, Marker } from "@vis.gl/react-google-maps";

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

export default function LocationSection() {
  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        defaultCenter={{ lat: 40.94959797306296, lng: 14.291799488262972 }}
        defaultZoom={16}
        gestureHandling="greedy"
        disableDefaultUI
      >
        <Marker position={{ lat: 40.94959797306296, lng: 14.291799488262972 }} />
      </Map>
    </APIProvider>
  );
}
