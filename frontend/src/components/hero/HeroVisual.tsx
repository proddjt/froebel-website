import { Box } from "@mantine/core";
import HeroImages from "./HeroImages";
import HeroBlobs from "./HeroBlobs";

export default function HeroVisual() {
  return (
    <Box
      pos="relative"
      w="100%"
      maw={650}
      mx="auto"
      px={{ base: "md", sm: "xl" }}
      py={{ base: "lg", sm: "xl" }}
    >
      <Box pos="relative" w="100%">
        {/* Decorative organic blobs behind the photos */}
        <HeroBlobs />

        {/* Main photo card */}
        <HeroImages />
      </Box>
    </Box>
  );
}
