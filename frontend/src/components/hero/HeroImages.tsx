import { Box, Image } from "@mantine/core";

const images = {
  mainImageSrc: "/assets/placeholder-hero-section.jpg",
  mainImageAlt: "Studenti e insegnante in classe all'Istituto Froebel",
  secondaryImageSrc: "/assets/placeholder2-hero-section.jpg",
  secondaryImageAlt: "Bambini all'aperto all'Istituto Froebel",
};

export default function HeroImages() {
  return (
    <>
      <Box
        pos="relative"
        w="100%"
        style={{
          zIndex: 1,
          aspectRatio: "4 / 3.3",
          borderRadius: 28,
          border: "8px solid #ffffff",
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(15, 23, 42, 0.12)",
          backgroundColor: "#ffffff",
        }}
      >
        <Image src={images.mainImageSrc} alt={images.mainImageAlt} w="100%" h="100%" fit="cover" />
      </Box>

      {/* Secondary overlapping photo card (bottom-left, slightly tilted) */}
      <Box
        pos="absolute"
        w="38%"
        style={{
          zIndex: 2,
          bottom: "-7%",
          left: "-6%",
          aspectRatio: "1 / 0.96",
          borderRadius: 22,
          border: "6px solid #ffffff",
          overflow: "hidden",
          transform: "rotate(-5deg)",
          boxShadow: "0 16px 36px rgba(15, 23, 42, 0.16)",
          backgroundColor: "#ffffff",
        }}
      >
        <Image
          src={images.secondaryImageSrc}
          alt={images.secondaryImageAlt}
          w="100%"
          h="100%"
          fit="cover"
        />
      </Box>
    </>
  );
}
