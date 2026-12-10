"use client";
import { Carousel } from "@mantine/carousel";
import { Image } from "@mantine/core";
import NextImage, { StaticImageData } from "next/image";

type CarouselImage = {
  src: StaticImageData | string;
  alt: string;
};

type AppCarouselProps = {
  images: CarouselImage[];
};
export default function AppCarousel({ images }: AppCarouselProps) {
  return (
    <>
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
        {images.map((image, i) => (
          <Carousel.Slide key={i}>
            <Image
              component={NextImage}
              src={image.src}
              alt={image.alt}
              sizes="(max-width: 768px) 100vw, 85vw"
              w="100%"
              h="100%"
              fit="cover"
              bdrs="xl"
            />
          </Carousel.Slide>
        ))}
      </Carousel>
    </>
  );
}
