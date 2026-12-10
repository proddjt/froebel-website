"use client";
import { Carousel } from "@mantine/carousel";
import { Box, Image } from "@mantine/core";
import NextImage, { StaticImageData } from "next/image";

export type CarouselImage = {
  src: StaticImageData | string;
  alt: string;
};

type AppCarouselProps = {
  images: CarouselImage[];
  height?: string | number;
};
export default function AppCarousel({
  images,
  height = "clamp(240px, 52vw, 560px)",
}: AppCarouselProps) {
  return (
    <>
      <Carousel
        w="100%"
        withIndicators
        slideSize="100%"
        slideGap={{ base: "sm", md: "lg" }}
        height={height}
        emblaOptions={{
          loop: true,
          dragFree: false,
          align: "center",
        }}
      >
        {images.map((image, i) => (
          <Carousel.Slide key={i} style={{ cursor: "pointer" }}>
            <Box pos="relative" h="100%" w="100%">
              <Image
                fill
                component={NextImage}
                src={image.src}
                alt={image.alt}
                sizes="(max-width: 768px) 100vw, 85vw"
                w="100%"
                h="100%"
                fit="cover"
                bdrs="xl"
              />
            </Box>
          </Carousel.Slide>
        ))}
      </Carousel>
    </>
  );
}
