import { Box, Container, Flex, SimpleGrid } from "@mantine/core";
import HeroVisual from "./HeroVisual";
import HeroInfoSection from "./HeroInfoSection";
export default function HeroSection() {
  return (
    <>
      <Box
        bg={
          "linear-gradient(105deg, var(--mantine-color-orange-0) 0%, var(--mantine-color-body) 48%, var(--mantine-color-cyan-0) 100%)"
        }
      >
        <Container size={"xl"} py={{ base: "xl", md: 0 }}>
          <SimpleGrid
            cols={{ base: 1, md: 2 }}
            spacing={{ base: "xl", md: "xl" }}
            mih={{ base: "auto", md: "80vh" }}
          >
            <Flex justify={"center"} align={"center"}>
              <HeroInfoSection />
            </Flex>
            <Flex justify="center" align="center">
              <HeroVisual />
            </Flex>
          </SimpleGrid>
        </Container>
      </Box>
    </>
  );
}
