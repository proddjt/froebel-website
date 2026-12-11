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
  fit?: "cover" | "contain";
  initialSlide?: number;
  onSlideClick?: (index: number) => void;
};

export default function AppCarousel({
  images,
  height = "clamp(240px, 52vw, 560px)",
  fit = "cover",
  initialSlide = 0,
  onSlideClick,
}: AppCarouselProps) {
  return (
    <Carousel
      w="100%"
      withIndicators
      initialSlide={initialSlide}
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
        <Carousel.Slide
          key={i}
          style={{ cursor: onSlideClick ? "pointer" : undefined }}
          onClick={() => onSlideClick?.(i)}
        >
          <Box pos="relative" h="100%" w="100%">
            <Image
              style={{
                userSelect: "none",
                WebkitUserSelect: "none",
                WebkitTouchCallout: "none",
              }}
              draggable={false}
              onContextMenu={(e) => e.preventDefault()}
              fill
              component={NextImage}
              src={image.src}
              alt={image.alt}
              sizes="(max-width: 768px) 100vw, 85vw"
              w="100%"
              h="100%"
              fit={fit}
              bdrs="xl"
            />
          </Box>
        </Carousel.Slide>
      ))}
    </Carousel>
  );
}
