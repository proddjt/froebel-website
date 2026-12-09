"use client";
import { Carousel } from "@mantine/carousel";
import { Image } from "@mantine/core";
import NextImage from "next/image";
import school from "../../../public/assets/school.jpg";
import school2 from "../../../public/assets/school2.jpg";

export default function StructureCarousel() {
  return (
    <Carousel
      withIndicators
      slideSize="100%"
      slideGap={{ base: "sm", md: "lg" }}
      height="clamp(240px, 52vw, 560px)"
      emblaOptions={{
        loop: true,
        dragFree: false,
        align: "center",
      }}
    >
      <Carousel.Slide>
        <Image
          alt=""
          component={NextImage}
          src={school}
          sizes="(max-width: 768px) 100vw, 85vw"
          w="100%"
          h="100%"
          fit="cover"
          bdrs="xl"
        />
      </Carousel.Slide>
      <Carousel.Slide>
        <Image
          alt=""
          component={NextImage}
          src={school2}
          sizes="(max-width: 768px) 100vw, 85vw"
          w="100%"
          h="100%"
          fit="cover"
          bdrs="xl"
        />
      </Carousel.Slide>
    </Carousel>
  );
}
